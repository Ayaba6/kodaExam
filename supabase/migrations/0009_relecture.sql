-- Kodaexam : la relecture et les erreurs signalées. À coller en entier dans Supabase > SQL Editor, après 0008_gerer_profs.sql.
-- Un élève signale une erreur ; le professeur de la matière la voit et la règle. Le professeur note aussi les leçons et les examens qu'il a relus.

begin;

-- 1. Où : une leçon (« svt-os ») ou un examen blanc (« examen-svt-svt-2024 ») -----------------------------
create function public.matiere_du_lieu(p_lieu text) returns text
language sql immutable set search_path = ''
as $$ select case when p_lieu like 'examen-%' then split_part(p_lieu, '-', 2) else public.matiere_de(p_lieu) end $$;

-- 2. Les erreurs signalées rejoignent les remarques des professeurs -------------------------------------------
-- detail : la question concernée, écrite par l'appli, pour la retrouver.
alter table public.remarques add column detail text not null default '' check (char_length(detail) <= 400);
create index remarques_ouvertes on public.remarques (cree_le desc) where not traitee;

create function public.signaler(p_lieu text, p_graine bigint, p_detail text, p_texte text) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  if not public.a_le_role(array['eleve', 'professeur', 'admin']) then raise exception 'interdit'; end if;
  if coalesce(p_lieu, '') !~ '^[a-z0-9-]{1,40}$' or not exists (select 1 from public.matieres m where m.id = public.matiere_du_lieu(p_lieu)) then raise exception 'lieu_inconnu'; end if;
  if trim(coalesce(p_texte, '')) = '' then raise exception 'texte_vide'; end if;
  perform pg_advisory_xact_lock(hashtextextended('signaler:' || auth.uid()::text, 0));
  if (select count(*) from public.remarques r where r.auteur = auth.uid() and r.cree_le > now() - interval '1 day') >= (case when public.a_le_role(array['eleve']) then 20 else 300 end) then raise exception 'trop_de_signalements'; end if;
  insert into public.remarques (auteur, chapitre, graine, detail, texte)
  values (auth.uid(), p_lieu, coalesce(p_graine, 0), left(trim(coalesce(p_detail, '')), 400), left(trim(p_texte), 1000));
end $$;

create function public.signalement_regle(p_id bigint) returns void
language plpgsql volatile security definer set search_path = ''
as $$
declare
  lieu text;
begin
  select r.chapitre into lieu from public.remarques r where r.id = p_id;
  perform public.verifier_prof(public.matiere_du_lieu(lieu));
  update public.remarques set traitee = true where id = p_id;
end $$;

-- 3. Les leçons et les examens relus -----------------------------------------------------------------------------
-- version : celle du cours au moment de la relecture. Si une autre personne le change ensuite, il est à relire.
create table public.relectures (
  cle text primary key check (cle ~ '^[a-z0-9-]{1,40}$'),
  matiere text not null references public.matieres (id),
  auteur uuid references public.profils (id) on delete set null,
  version integer not null default 0,
  cree_le timestamptz not null default now()
);
create index relectures_matiere on public.relectures (matiere);
create index relectures_auteur on public.relectures (auteur);
alter table public.relectures enable row level security;
revoke all on public.relectures from anon, authenticated;

create function public.prof_relire(p_cle text, p_oui boolean) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  perform public.verifier_prof(public.matiere_du_lieu(p_cle));
  if p_oui then
    insert into public.relectures (cle, matiere, auteur, version)
    values (p_cle, public.matiere_du_lieu(p_cle), auth.uid(), coalesce((select c.version from public.contenus c where c.cle = p_cle), 0))
    on conflict (cle) do update set auteur = excluded.auteur, version = excluded.version, cree_le = now();
  else
    delete from public.relectures where cle = p_cle;
  end if;
end $$;

-- 4. Le suivi : une matière pour le professeur, toutes pour l'administrateur -------------------------------------------
create function public.suivi_de(p_matiere text, p_noms boolean) returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'relus', coalesce((select jsonb_agg(jsonb_build_object('cle', r.cle, 'matiere', r.matiere, 'cree_le', r.cree_le, 'auteur', p.prenom,
        'change', exists (select 1 from public.contenus_versions v where v.cle = r.cle and v.version > r.version and v.auteur is distinct from r.auteur)) order by r.cree_le desc)
      from public.relectures r left join public.profils p on p.id = r.auteur where p_matiere is null or r.matiere = p_matiere), '[]'::jsonb),
    'nombre', (select count(*) from public.remarques r where not r.traitee and (p_matiere is null or public.matiere_du_lieu(r.chapitre) = p_matiere)),
    'erreurs', coalesce((select jsonb_agg(jsonb_build_object('id', x.id, 'lieu', x.chapitre, 'graine', x.graine, 'detail', x.detail, 'texte', x.texte, 'cree_le', x.cree_le, 'role', p.role,
        'auteur', case when p_noms or p.role <> 'eleve' then p.prenom end) order by x.cree_le desc)
      from (select * from public.remarques r where not r.traitee and (p_matiere is null or public.matiere_du_lieu(r.chapitre) = p_matiere) order by r.cree_le desc limit 100) x
      join public.profils p on p.id = x.auteur), '[]'::jsonb))
$$;

-- Le professeur ne voit pas le nom de l'élève qui signale.
create function public.prof_suivi(p_matiere text) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$ begin perform public.verifier_prof(p_matiere); return public.suivi_de(p_matiere, false); end $$;

create function public.admin_suivi() returns jsonb
language plpgsql stable security definer set search_path = ''
as $$ begin perform public.verifier_admin(); return public.suivi_de(null, true); end $$;

-- 5. Droits -----------------------------------------------------------------------------------------------------------------
revoke execute on function public.matiere_du_lieu(text), public.signaler(text, bigint, text, text), public.signalement_regle(bigint), public.prof_relire(text, boolean),
  public.suivi_de(text, boolean), public.prof_suivi(text), public.admin_suivi() from public, anon, authenticated;
grant execute on function public.signaler(text, bigint, text, text), public.signalement_regle(bigint), public.prof_relire(text, boolean),
  public.prof_suivi(text), public.admin_suivi() to authenticated;

commit;
