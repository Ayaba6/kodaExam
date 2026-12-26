-- Kodaexam : tables, droits et fonctions. À coller en entier dans Supabase > SQL Editor.

-- 1. Profils ---------------------------------------------------------------
create table public.profils (
  id uuid primary key references auth.users (id) on delete cascade,
  prenom text not null check (char_length(prenom) between 1 and 40),
  ecole text not null default '' check (char_length(ecole) <= 80),
  role text not null default 'eleve' check (role in ('eleve', 'professeur', 'admin')),
  code_parent text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)),
  cree_le timestamptz not null default now()
);

-- 2. Résultats ---------------------------------------------------------------
-- L'identifiant est créé par le téléphone : renvoyer un résultat ne le compte pas deux fois.
create table public.resultats (
  id uuid primary key,
  eleve uuid not null default auth.uid() references public.profils (id) on delete cascade,
  chapitre text not null check (char_length(chapitre) between 1 and 40),
  type text not null default 'exercice' check (type in ('exercice', 'examen')),
  reussi boolean not null,
  aides smallint not null default 0 check (aides between 0 and 20),
  fait_le timestamptz not null default now() check (fait_le > '2026-01-01')
);
create index resultats_eleve_date on public.resultats (eleve, fait_le desc);

-- 3. Remarques des professeurs sur les corrigés --------------------------------
create table public.remarques (
  id bigint generated always as identity primary key,
  auteur uuid not null default auth.uid() references public.profils (id) on delete cascade,
  chapitre text not null check (char_length(chapitre) between 1 and 40),
  graine bigint not null,
  texte text not null check (char_length(texte) between 1 and 1000),
  traitee boolean not null default false,
  cree_le timestamptz not null default now()
);
create index remarques_auteur on public.remarques (auteur);

-- 4. Fonctions ---------------------------------------------------------------
create function public.a_le_role(roles text[]) returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.profils p where p.id = (select auth.uid()) and p.role = any (roles)) $$;

-- Crée le profil à l'inscription. Le rôle est toujours « eleve », quoi qu'envoie le téléphone.
create function public.creer_profil() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profils (id, prenom, ecole)
  values (
    new.id,
    coalesce(nullif(left(trim(new.raw_user_meta_data ->> 'prenom'), 40), ''), 'Élève'),
    coalesce(left(trim(new.raw_user_meta_data ->> 'ecole'), 80), '')
  );
  return new;
end $$;
create trigger a_l_inscription after insert on auth.users
  for each row execute function public.creer_profil();

-- Bilan de 7 jours pour un parent qui a le code : prénom et totaux, rien d'autre.
create function public.bilan_parent(code text) returns jsonb
language sql stable security definer set search_path = ''
as $$
  with e as (
    select id, prenom from public.profils
    where code_parent = upper(trim(code)) and role = 'eleve'
  ), r as (
    select x.chapitre, x.reussi, x.fait_le from public.resultats x join e on e.id = x.eleve
    where x.fait_le >= date_trunc('day', now()) - interval '6 days' and x.fait_le <= now() + interval '1 day'
  )
  select jsonb_build_object(
    'prenom', e.prenom,
    'jours', (select count(distinct fait_le::date) from r),
    'total', (select count(*) from r),
    'reussis', (select count(*) from r where reussi),
    'chapitres', coalesce((
      select jsonb_agg(jsonb_build_object('chapitre', c.chapitre, 'total', c.total, 'reussis', c.reussis))
      from (select chapitre, count(*) total, count(*) filter (where reussi) reussis from r group by chapitre) c
    ), '[]'::jsonb)
  ) from e
$$;

create function public.renouveler_code_parent() returns text
language sql volatile security definer set search_path = ''
as $$
  update public.profils set code_parent = upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12))
  where id = (select auth.uid()) returning code_parent
$$;

create function public.supprimer_mon_compte() returns void
language sql volatile security definer set search_path = ''
as $$ delete from auth.users where id = (select auth.uid()) $$;

-- 5. Droits ------------------------------------------------------------------
alter table public.profils enable row level security;
alter table public.resultats enable row level security;
alter table public.remarques enable row level security;

revoke all on public.profils, public.resultats, public.remarques from anon, authenticated;
grant select on public.profils, public.resultats, public.remarques to authenticated;
grant update (prenom, ecole) on public.profils to authenticated;
grant insert (id, chapitre, type, reussi, aides, fait_le) on public.resultats to authenticated;
grant insert (chapitre, graine, texte) on public.remarques to authenticated;
grant update (traitee) on public.remarques to authenticated;

create policy "voir son profil" on public.profils for select to authenticated
  using (id = (select auth.uid()) or (select public.a_le_role(array['admin'])));
create policy "modifier son profil" on public.profils for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "voir ses résultats" on public.resultats for select to authenticated
  using (eleve = (select auth.uid()) or (select public.a_le_role(array['admin'])));
create policy "ajouter ses résultats" on public.resultats for insert to authenticated
  with check (eleve = (select auth.uid()));

create policy "voir les remarques" on public.remarques for select to authenticated
  using (auteur = (select auth.uid()) or (select public.a_le_role(array['admin'])));
create policy "écrire une remarque" on public.remarques for insert to authenticated
  with check (auteur = (select auth.uid()) and (select public.a_le_role(array['professeur', 'admin'])));
create policy "traiter une remarque" on public.remarques for update to authenticated
  using ((select public.a_le_role(array['admin'])));

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.a_le_role(text[]), public.renouveler_code_parent(), public.supprimer_mon_compte() to authenticated;
grant execute on function public.bilan_parent(text) to anon, authenticated;
