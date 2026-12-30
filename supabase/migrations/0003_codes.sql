-- Kodaexam : codes de déblocage. À coller en entier dans Supabase > SQL Editor, après 0002_matieres_paiements.sql.
-- L'élève écrit sur WhatsApp et fait le dépôt. L'administrateur crée un code, l'élève le tape, ses matières s'ouvrent.

begin;

-- 1. Une matière ouverte par un code est rangée avec les paiements ---------------------
alter table public.paiements drop constraint paiements_operateur_check, drop constraint paiements_numero_check, drop constraint paiements_montant_check;
alter table public.paiements
  add constraint paiements_operateur_check check (operateur in ('orange', 'moov', 'code')),
  add constraint paiements_numero_check check (numero ~ '^\d{8}$' or operateur = 'code'),
  add constraint paiements_montant_check check (montant >= 0);

-- 2. Les codes ---------------------------------------------------------------------------
create table public.codes (
  id uuid primary key default gen_random_uuid(),
  -- 8 signes, sans ceux qui se confondent : 0 et O, 1, I et L.
  code text not null unique check (code ~ '^[A-HJKMNP-Z2-9]{8}$'),
  matieres text[] not null check (cardinality(matieres) between 1 and 20),
  montant integer not null check (montant between 0 and 1000000),
  pour text not null default '' check (char_length(pour) <= 60),
  numero text not null default '' check (numero ~ '^(\d{8})?$'),
  cree_le timestamptz not null default now(),
  cree_par uuid,
  utilise_le timestamptz,
  utilise_par uuid references public.profils (id) on delete set null,
  paiement uuid references public.paiements (id) on delete set null,
  annule_le timestamptz
);
create index codes_date on public.codes (cree_le desc);
create index codes_utilise_par on public.codes (utilise_par);
create index codes_paiement on public.codes (paiement);

-- Les codes faux tapés par un élève, pour arrêter celui qui en essaie beaucoup.
create table public.essais_code (
  eleve uuid not null references public.profils (id) on delete cascade,
  fait_le timestamptz not null default now()
);
create index essais_code_eleve on public.essais_code (eleve, fait_le);

-- 3. Créer un code (administrateur) --------------------------------------------------------
-- Sans montant, c'est le prix des matières choisies.
create function public.creer_code(p_matieres text[], p_pour text default '', p_numero text default '', p_montant integer default null) returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  signes constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  choix text[];
  total integer;
  c text;
  ligne public.codes;
begin
  if not public.a_le_role(array['admin']) then raise exception 'interdit'; end if;
  select array_agg(m.id order by m.id), sum(m.prix) into choix, total
  from public.matieres m where m.id = any (p_matieres);
  if choix is null or cardinality(choix) <> (select count(distinct x) from unnest(p_matieres) x) then
    raise exception 'matiere_inconnue';
  end if;
  for essai in 1..5 loop
    -- Chaque signe est tiré avec un hasard impossible à prévoir.
    select string_agg(substr(signes, 1 + (('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 7))::bit(28)::integer % 31), 1), '')
      into c from generate_series(1, 8);
    begin
      insert into public.codes (code, matieres, montant, pour, numero, cree_par)
      values (c, choix, coalesce(p_montant, total), left(trim(coalesce(p_pour, '')), 60), coalesce(p_numero, ''), auth.uid())
      returning * into ligne;
      return to_jsonb(ligne);
    exception when unique_violation then null; -- déjà pris : on en tire un autre
    end;
  end loop;
  raise exception 'reessayer';
end $$;

-- 4. Utiliser un code (élève) -----------------------------------------------------------------
-- Rend { matieres } ou { erreur }. Une erreur ne fait pas « raise » : le faux essai doit rester compté.
create function public.utiliser_code(p_code text) returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  moi uuid := auth.uid();
  k public.codes;
  p uuid;
begin
  if moi is null then raise exception 'non_connecte'; end if;
  perform pg_advisory_xact_lock(hashtextextended(moi::text, 0));
  if (select count(*) from public.essais_code e where e.eleve = moi and e.fait_le > now() - interval '1 hour') >= 8 then
    return jsonb_build_object('erreur', 'trop_d_essais');
  end if;

  select * into k from public.codes
  where code = upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')) for update;
  if k.id is null or k.annule_le is not null then
    insert into public.essais_code (eleve) values (moi);
    return jsonb_build_object('erreur', 'code_inconnu');
  end if;
  -- Le réseau a coupé après le premier envoi : le même élève peut le retaper.
  if k.utilise_par = moi then return jsonb_build_object('matieres', k.matieres); end if;
  if k.utilise_le is not null then
    insert into public.essais_code (eleve) values (moi);
    return jsonb_build_object('erreur', 'code_deja_utilise');
  end if;
  -- L'élève ne doit pas perdre une matière payée deux fois : le code reste bon, et on lui en refait un autre.
  if exists (select 1 from public.paiements x where x.eleve = moi and x.statut = 'valide' and x.matieres && k.matieres) then
    return jsonb_build_object('erreur', 'matiere_deja_ouverte');
  end if;

  insert into public.paiements (eleve, matieres, montant, operateur, numero, reference, statut, traite_le, traite_par)
  values (moi, k.matieres, k.montant, 'code', k.numero, k.code, 'valide', now(), k.cree_par) returning id into p;
  update public.codes set utilise_le = now(), utilise_par = moi, paiement = p where id = k.id;
  return jsonb_build_object('matieres', k.matieres);
end $$;

-- 5. Annuler un code (administrateur). S'il a déjà servi, les matières se referment ---------------
create function public.annuler_code(p_id uuid) returns void
language plpgsql volatile security definer set search_path = ''
as $$
declare
  p uuid;
begin
  if not public.a_le_role(array['admin']) then raise exception 'interdit'; end if;
  update public.codes set annule_le = now() where id = p_id and annule_le is null returning paiement into p;
  if not found then raise exception 'deja_traite'; end if;
  update public.paiements set statut = 'refuse', motif = 'Code annulé', traite_le = now(), traite_par = auth.uid() where id = p;
end $$;

-- 6. Droits ---------------------------------------------------------------------------------------
-- Seul un administrateur voit les codes. Personne n'écrit dans ces tables sans passer par les fonctions.
alter table public.codes enable row level security;
alter table public.essais_code enable row level security;
revoke all on public.codes, public.essais_code from anon, authenticated;
grant select on public.codes to authenticated;
create policy "voir les codes" on public.codes for select to authenticated
  using ((select public.a_le_role(array['admin'])));

-- Le paiement se fait maintenant par WhatsApp : l'élève ne déclare plus de référence.
revoke execute on function public.declarer_paiement(text[], text, text, text) from authenticated;
revoke execute on function public.creer_code(text[], text, text, integer), public.utiliser_code(text), public.annuler_code(uuid) from public, anon, authenticated;
grant execute on function public.creer_code(text[], text, text, integer), public.utiliser_code(text), public.annuler_code(uuid) to authenticated;

commit;
