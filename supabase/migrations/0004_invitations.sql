-- Kodaexam : invitations. À coller en entier dans Supabase > SQL Editor, après 0003_codes.sql.
-- Un élève invite ses amis avec son code ou son lien. 5 amis inscrits et actifs lui donnent une matière.

begin;

-- 1. Un code par compte -------------------------------------------------------------------
create function public.tirer_code() returns text
language sql volatile set search_path = ''
as $$
  -- 8 signes, sans ceux qui se confondent : 0 et O, 1, I et L.
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + (('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 7))::bit(28)::integer % 31), 1), '')
  from generate_series(1, 8)
$$;
-- La valeur par défaut est tirée pour chaque ligne, y compris les comptes qui existent déjà.
alter table public.profils add column code_invitation text not null unique default public.tirer_code();

-- 2. Qui a invité qui ------------------------------------------------------------------------
-- Une ligne par ami. Si son compte est supprimé, il ne compte plus : on ne gagne rien à refaire le même compte.
create table public.invitations (
  ami uuid primary key references public.profils (id) on delete cascade,
  parrain uuid not null references public.profils (id) on delete cascade,
  cree_le timestamptz not null default now(),
  check (ami <> parrain)
);
create index invitations_parrain on public.invitations (parrain);

-- La matière gagnée est rangée avec les paiements, pour 0 F.
alter table public.paiements drop constraint paiements_operateur_check, drop constraint paiements_numero_check;
alter table public.paiements
  add constraint paiements_operateur_check check (operateur in ('orange', 'moov', 'code', 'invitation')),
  add constraint paiements_numero_check check (numero ~ '^\d{8}$' or operateur in ('code', 'invitation'));

-- 3. L'inscription garde le code d'invitation ----------------------------------------------------
-- Seulement à la création du compte. Un code faux n'empêche jamais de s'inscrire.
create or replace function public.creer_profil() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profils (id, prenom, ecole)
  values (
    new.id,
    coalesce(nullif(left(trim(new.raw_user_meta_data ->> 'prenom'), 40), ''), 'Élève'),
    coalesce(left(trim(new.raw_user_meta_data ->> 'ecole'), 80), '')
  );
  insert into public.invitations (ami, parrain)
  select new.id, p.id from public.profils p
  where p.id <> new.id and p.code_invitation = upper(regexp_replace(coalesce(new.raw_user_meta_data ->> 'invitation', ''), '[^A-Za-z0-9]', '', 'g'));
  return new;
end $$;

-- 4. Fonctions ------------------------------------------------------------------------------------
-- Le prénom de celui qui invite, pour la page du lien. Rien d'autre.
create function public.qui_invite(p_code text) returns text
language sql stable security definer set search_path = ''
as $$ select prenom from public.profils where code_invitation = upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')) $$;

-- Un ami compte quand il a fait 10 exercices : un faux compte vide ne donne rien.
create function public.compter_invitations(p_eleve uuid) returns table (inscrits integer, actifs integer, prises integer)
language sql stable security definer set search_path = ''
as $$
  select
    (select count(*)::integer from public.invitations i where i.parrain = p_eleve),
    (select count(*)::integer from public.invitations i where i.parrain = p_eleve
      and (select count(*) from (select 1 from public.resultats r where r.eleve = i.ami and r.type = 'exercice' limit 10) x) = 10),
    (select count(*)::integer from public.paiements p where p.eleve = p_eleve and p.operateur = 'invitation')
$$;

create function public.mes_invitations() returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object('code', p.code_invitation, 'inscrits', c.inscrits, 'actifs', c.actifs, 'prises', c.prises)
  from public.profils p, public.compter_invitations(p.id) c where p.id = (select auth.uid())
$$;

-- 5 amis actifs : une matière au choix. 10 amis : deux matières, et ainsi de suite.
create function public.prendre_cadeau(p_matiere text) returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  moi uuid := auth.uid();
  c record;
begin
  if moi is null then raise exception 'non_connecte'; end if;
  perform pg_advisory_xact_lock(hashtextextended(moi::text, 0));
  if not exists (select 1 from public.matieres m where m.id = p_matiere) then raise exception 'matiere_inconnue'; end if;
  select * into c from public.compter_invitations(moi);
  if c.actifs / 5 <= c.prises then raise exception 'pas_de_cadeau'; end if;
  if exists (select 1 from public.paiements x where x.eleve = moi and x.statut = 'valide' and p_matiere = any (x.matieres)) then
    raise exception 'cadeau_deja_ouvert';
  end if;
  insert into public.paiements (eleve, matieres, montant, operateur, numero, reference, statut, traite_le)
  values (moi, array[p_matiere], 0, 'invitation', '', 'INVITATION-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)), 'valide', now());
  return jsonb_build_object('matieres', array[p_matiere]);
end $$;

-- 5. Droits ------------------------------------------------------------------------------------------
alter table public.invitations enable row level security;
revoke all on public.invitations from anon, authenticated;
grant select on public.invitations to authenticated;
create policy "voir les invitations" on public.invitations for select to authenticated
  using ((select public.a_le_role(array['admin'])));

revoke execute on function public.tirer_code(), public.qui_invite(text), public.compter_invitations(uuid), public.mes_invitations(), public.prendre_cadeau(text) from public, anon, authenticated;
grant execute on function public.qui_invite(text) to anon, authenticated;
grant execute on function public.mes_invitations(), public.prendre_cadeau(text) to authenticated;

commit;
