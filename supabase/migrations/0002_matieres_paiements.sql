-- Kodaexam : matières payantes. À coller en entier dans Supabase > SQL Editor, après 0001_initial.sql.

begin;

-- 1. Matières et prix ----------------------------------------------------------
-- Le montant dû est calculé ici, jamais par le téléphone. Prix affiché : src/lib/paiement.js.
create table public.matieres (
  id text primary key,
  prix integer not null default 2000 check (prix > 0)
);
insert into public.matieres (id) values ('maths'), ('pc'), ('svt'), ('francais'), ('hg'), ('anglais');

-- 2. Paiements -------------------------------------------------------------------
-- L'élève déclare son paiement, un administrateur le vérifie. Seul le statut « valide » ouvre une matière.
create table public.paiements (
  id uuid primary key default gen_random_uuid(),
  -- La trace du paiement reste si le compte est supprimé, sans lien avec l'élève.
  eleve uuid references public.profils (id) on delete set null,
  matieres text[] not null check (cardinality(matieres) between 1 and 20),
  montant integer not null check (montant > 0),
  operateur text not null check (operateur in ('orange', 'moov')),
  numero text not null check (numero ~ '^\d{8}$'),
  reference text not null check (char_length(reference) between 4 and 40),
  statut text not null default 'en_attente' check (statut in ('en_attente', 'valide', 'refuse')),
  motif text not null default '' check (char_length(motif) <= 200),
  cree_le timestamptz not null default now(),
  traite_le timestamptz,
  traite_par uuid
);
create index paiements_eleve on public.paiements (eleve);
create index paiements_statut on public.paiements (statut, cree_le desc);
-- Une même transaction ne peut pas servir deux fois, sauf si la première déclaration a été refusée.
create unique index paiements_reference on public.paiements (operateur, reference) where statut <> 'refuse';

-- 3. Fonctions ---------------------------------------------------------------------
create function public.declarer_paiement(p_matieres text[], p_operateur text, p_numero text, p_reference text) returns uuid
language plpgsql volatile security definer set search_path = ''
as $$
declare
  moi uuid := auth.uid();
  choix text[];
  total integer;
  ref text := upper(regexp_replace(coalesce(p_reference, ''), '\s', '', 'g'));
  nouveau uuid;
begin
  if moi is null then raise exception 'non_connecte'; end if;
  -- Une seule déclaration à la fois par élève.
  perform pg_advisory_xact_lock(hashtextextended(moi::text, 0));

  select array_agg(m.id order by m.id), sum(m.prix) into choix, total
  from public.matieres m where m.id = any (p_matieres);
  if choix is null or cardinality(choix) <> (select count(distinct x) from unnest(p_matieres) x) then
    raise exception 'matiere_inconnue';
  end if;
  if char_length(ref) not between 4 and 40 then raise exception 'reference_invalide'; end if;
  if exists (select 1 from public.paiements p where p.eleve = moi and p.statut <> 'refuse' and p.matieres && choix) then
    raise exception 'deja_demandee';
  end if;
  if (select count(*) from public.paiements p where p.eleve = moi and p.cree_le > now() - interval '1 day') >= 10 then
    raise exception 'trop_de_demandes';
  end if;

  begin
    insert into public.paiements (eleve, matieres, montant, operateur, numero, reference)
    values (moi, choix, total, p_operateur, p_numero, ref) returning id into nouveau;
  exception when unique_violation then
    raise exception 'reference_deja_utilisee';
  end;
  return nouveau;
end $$;

-- Accepter ou refuser. Un paiement validé par erreur peut encore être refusé.
create function public.traiter_paiement(p_id uuid, p_accepter boolean, p_motif text default '') returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  if not public.a_le_role(array['admin']) then raise exception 'interdit'; end if;
  update public.paiements
  set statut = case when p_accepter then 'valide' else 'refuse' end,
      motif = case when p_accepter then '' else left(trim(coalesce(p_motif, '')), 200) end,
      traite_le = now(), traite_par = auth.uid()
  where id = p_id and (statut = 'en_attente' or (statut = 'valide' and not p_accepter));
  if not found then raise exception 'deja_traite'; end if;
end $$;

-- Un téléphone à la mauvaise date ne doit plus bloquer l'envoi de tous les résultats.
create function public.corriger_date_resultat() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if new.fait_le is null or new.fait_le <= '2026-01-01' or new.fait_le > now() + interval '1 day' then
    new.fait_le := now();
  end if;
  return new;
end $$;
create trigger avant_resultat before insert on public.resultats
  for each row execute function public.corriger_date_resultat();

-- 4. Droits -------------------------------------------------------------------------
alter table public.matieres enable row level security;
alter table public.paiements enable row level security;
revoke all on public.matieres, public.paiements from anon, authenticated;
grant select on public.matieres to anon, authenticated;
grant select on public.paiements to authenticated;

create policy "voir les matières" on public.matieres for select to anon, authenticated using (true);
create policy "voir ses paiements" on public.paiements for select to authenticated
  using (eleve = (select auth.uid()) or (select public.a_le_role(array['admin'])));

revoke execute on function public.declarer_paiement(text[], text, text, text), public.traiter_paiement(uuid, boolean, text), public.corriger_date_resultat() from public, anon, authenticated;
grant execute on function public.declarer_paiement(text[], text, text, text), public.traiter_paiement(uuid, boolean, text) to authenticated;

commit;
