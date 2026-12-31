-- Kodaexam : espace du professeur. À coller en entier dans Supabase > SQL Editor, après 0005_admin.sql.
-- Un professeur voit les élèves abonnés à sa matière et corrige les cours et les exercices de cette matière.
-- L'administrateur choisit les professeurs et leurs matières. Chaque fonction vérifie elle-même les droits.

begin;

-- 1. Les matières confiées à un professeur -----------------------------------------------------------
alter table public.profils add column enseigne text[] not null default '{}';

-- 2. Ce que les professeurs ont changé dans les cours --------------------------------------------------
-- cle : une leçon (« svt-os ») ou les titres d'une matière (« titres-svt »). donnees : seulement ce qui change ; {} = le cours d'origine.
create table public.contenus (
  cle text primary key check (cle ~ '^[a-z0-9-]{1,40}$'),
  donnees jsonb not null check (jsonb_typeof(donnees) = 'object'),
  version integer not null default 1,
  maj_le timestamptz not null default now()
);
-- Toutes les versions restent : on peut toujours revenir en arrière.
create table public.contenus_versions (
  cle text not null,
  version integer not null,
  donnees jsonb not null,
  auteur uuid references public.profils (id) on delete set null,
  cree_le timestamptz not null default now(),
  primary key (cle, version)
);
create index contenus_versions_date on public.contenus_versions (cree_le desc);
create index contenus_versions_auteur on public.contenus_versions (auteur);

-- 3. Les gardes ---------------------------------------------------------------------------------------------
-- La matière d'une leçon se lit au début de son nom. Les leçons de maths n'ont pas de début particulier.
create function public.matiere_de(p_cle text) returns text
language sql immutable set search_path = ''
as $$
  select case
    when p_cle like 'titres-%' then substr(p_cle, 8)
    when p_cle like 'pc-%' then 'pc' when p_cle like 'svt-%' then 'svt' when p_cle like 'hg-%' then 'hg'
    when p_cle like 'fr-%' then 'francais' when p_cle like 'en-%' then 'anglais' else 'maths' end
$$;

create function public.verifier_prof(p_matiere text) returns void
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.profils p where p.id = (select auth.uid())
      and exists (select 1 from public.matieres m where m.id = p_matiere)
      and (p.role = 'admin' or (p.role = 'professeur' and p_matiere = any (p.enseigne)))
  ) then raise exception 'interdit'; end if;
end $$;

-- Les élèves qui ont cette matière ouverte, et depuis quand.
create function public.abonnes_de(p_matiere text) returns table (id uuid, prenom text, ecole text, depuis timestamptz)
language sql stable security definer set search_path = ''
as $$
  select p.id, p.prenom, p.ecole, min(x.cree_le) from public.profils p join public.paiements x on x.eleve = p.id
  where p.role = 'eleve' and x.statut = 'valide' and p_matiere = any (x.matieres) group by p.id
$$;

-- 4. Le professeur et ses élèves : prénom, école et travail dans sa matière. Jamais le numéro de téléphone. -------
create function public.prof_matieres() returns text[]
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.a_le_role(array['professeur', 'admin']) then raise exception 'interdit'; end if;
  return (select case when p.role = 'admin' then (select array_agg(m.id) from public.matieres m) else p.enseigne end from public.profils p where p.id = auth.uid());
end $$;

create function public.prof_resume(p_matiere text) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_prof(p_matiere);
  return (
    with e as (select * from public.abonnes_de(p_matiere)),
    r as (select x.eleve, x.chapitre, x.reussi, x.fait_le from public.resultats x join e on e.id = x.eleve where public.matiere_de(x.chapitre) = p_matiere),
    semaine as (select * from r where fait_le >= current_date - 6)
    select jsonb_build_object(
      'abonnes', (select count(*) from e),
      'nouveaux', (select count(*) from e where depuis >= current_date - 6),
      'actifs', (select count(distinct eleve) from semaine),
      'exercices', (select count(*) from semaine),
      'total', (select count(*) from r), 'reussis', (select count(*) from r where reussi),
      'jours', (select jsonb_agg(jsonb_build_object('jour', d::date, 'exercices', (select count(*) from r where r.fait_le::date = d::date)) order by d)
        from generate_series(current_date - 13, current_date, interval '1 day') d),
      'lecons', coalesce((select jsonb_agg(to_jsonb(l) order by l.reussis::numeric / l.total, l.total desc) from (
        select chapitre, count(*) total, count(*) filter (where reussi) reussis, count(distinct eleve) eleves from r
        group by chapitre having count(*) >= 5 order by count(*) filter (where reussi)::numeric / count(*), count(*) desc limit 6) l), '[]'::jsonb)
    )
  );
end $$;

create function public.prof_eleves(p_matiere text, p_cherche text default '', p_filtre text default 'tous', p_tri text default 'activite', p_page integer default 0) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  mot text := lower(trim(coalesce(p_cherche, '')));
begin
  perform public.verifier_prof(p_matiere);
  return (
    with e as (
      select a.*, r.dernier, coalesce(r.total, 0) total, coalesce(r.reussis, 0) reussis, coalesce(r.lecons, 0) lecons
      from public.abonnes_de(p_matiere) a left join lateral (
        select max(x.fait_le) dernier, count(*) total, count(*) filter (where x.reussi) reussis, count(distinct x.chapitre) lecons
        from public.resultats x where x.eleve = a.id and public.matiere_de(x.chapitre) = p_matiere) r on true
    ), f as (
      select * from e where (mot = '' or position(mot in lower(e.prenom || ' ' || e.ecole)) > 0)
        and case p_filtre when 'actifs' then e.dernier >= current_date - 6 when 'absents' then e.dernier < current_date - 6 when 'jamais' then e.dernier is null
          when 'difficulte' then e.total >= 5 and e.reussis * 2 < e.total else true end
    ), l as (
      select f.*, row_number() over (order by
        case when p_tri = 'nom' then lower(f.prenom) end,
        case when p_tri = 'activite' then f.dernier end desc nulls last,
        f.depuis desc, f.id) rang from f
      order by rang limit 25 offset 25 * greatest(coalesce(p_page, 0), 0)
    )
    select jsonb_build_object('total', (select count(*) from f), 'lignes', coalesce((select jsonb_agg(to_jsonb(l) order by l.rang) from l), '[]'::jsonb))
  );
end $$;

create function public.prof_eleve(p_matiere text, p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_prof(p_matiere);
  if not exists (select 1 from public.abonnes_de(p_matiere) a where a.id = p_id) then raise exception 'eleve_inconnu'; end if;
  return (
    with r as (select x.chapitre, x.reussi, x.fait_le from public.resultats x where x.eleve = p_id and public.matiere_de(x.chapitre) = p_matiere)
    select jsonb_build_object('id', a.id, 'prenom', a.prenom, 'ecole', a.ecole, 'depuis', a.depuis,
      'jours', (select jsonb_agg(jsonb_build_object('jour', d::date, 'exercices', (select count(*) from r where r.fait_le::date = d::date)) order by d)
        from generate_series(current_date - 13, current_date, interval '1 day') d),
      'lecons', (select coalesce(jsonb_agg(to_jsonb(c) order by c.dernier desc), '[]'::jsonb) from (
        select chapitre, count(*) total, count(*) filter (where reussi) reussis, max(fait_le) dernier from r group by chapitre) c))
    from public.abonnes_de(p_matiere) a where a.id = p_id
  );
end $$;

-- 5. Corriger une leçon ------------------------------------------------------------------------------------------------
create function public.prof_lecon(p_cle text) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_prof(public.matiere_de(p_cle));
  return jsonb_build_object(
    'donnees', coalesce((select c.donnees from public.contenus c where c.cle = p_cle), '{}'::jsonb),
    'version', coalesce((select c.version from public.contenus c where c.cle = p_cle), 0),
    'versions', coalesce((select jsonb_agg(jsonb_build_object('version', v.version, 'cree_le', v.cree_le, 'vide', v.donnees = '{}'::jsonb, 'auteur', p.prenom) order by v.version desc)
      from (select * from public.contenus_versions x where x.cle = p_cle order by x.version desc limit 30) v left join public.profils p on p.id = v.auteur), '[]'::jsonb));
end $$;

create function public.prof_version(p_cle text, p_version integer) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_prof(public.matiere_de(p_cle));
  return (select v.donnees from public.contenus_versions v where v.cle = p_cle and v.version = p_version);
end $$;

-- Publier. p_version : la version que le professeur avait sous les yeux. Si un autre a publié entre-temps, on n'écrase rien.
create function public.prof_enregistrer(p_cle text, p_donnees jsonb, p_version integer) returns integer
language plpgsql volatile security definer set search_path = ''
as $$
declare
  ici integer;
begin
  perform public.verifier_prof(public.matiere_de(p_cle));
  if p_donnees is null or jsonb_typeof(p_donnees) <> 'object' then raise exception 'contenu_invalide'; end if;
  if octet_length(p_donnees::text) > 300000 then raise exception 'contenu_trop_long'; end if;
  perform pg_advisory_xact_lock(hashtextextended('contenu:' || p_cle, 0));
  select c.version into ici from public.contenus c where c.cle = p_cle;
  ici := coalesce(ici, 0);
  if p_version is distinct from ici then raise exception 'modifie_entretemps'; end if;
  insert into public.contenus (cle, donnees, version, maj_le) values (p_cle, p_donnees, ici + 1, clock_timestamp())
  on conflict (cle) do update set donnees = excluded.donnees, version = excluded.version, maj_le = excluded.maj_le;
  insert into public.contenus_versions (cle, version, donnees, auteur) values (p_cle, ici + 1, p_donnees, auth.uid());
  return ici + 1;
end $$;

-- 6. L'administrateur et les professeurs ----------------------------------------------------------------------------------
create function public.admin_profs() returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_admin();
  return jsonb_build_object(
    'profs', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'prenom', p.prenom, 'ecole', p.ecole, 'numero', public.numero_de(u.email::text), 'enseigne', p.enseigne,
        'changements', (select count(*) from public.contenus_versions v where v.auteur = p.id), 'dernier', (select max(v.cree_le) from public.contenus_versions v where v.auteur = p.id)) order by p.prenom)
      from public.profils p join auth.users u on u.id = p.id where p.role = 'professeur'), '[]'::jsonb),
    'changements', coalesce((select jsonb_agg(jsonb_build_object('cle', v.cle, 'version', v.version, 'cree_le', v.cree_le, 'vide', v.donnees = '{}'::jsonb, 'auteur', p.prenom) order by v.cree_le desc)
      from (select * from public.contenus_versions order by cree_le desc limit 20) v left join public.profils p on p.id = v.auteur), '[]'::jsonb),
    'remarques', coalesce((select jsonb_agg(jsonb_build_object('id', r.id, 'chapitre', r.chapitre, 'graine', r.graine, 'texte', r.texte, 'cree_le', r.cree_le, 'auteur', p.prenom) order by r.cree_le desc)
      from (select * from public.remarques where not traitee order by cree_le desc limit 50) r left join public.profils p on p.id = r.auteur), '[]'::jsonb));
end $$;

-- Confier des matières à une personne déjà inscrite. Aucune matière : elle redevient élève.
create function public.admin_nommer_prof(p_numero text, p_matieres text[]) returns text
language plpgsql volatile security definer set search_path = ''
as $$
declare
  qui uuid;
  choix text[];
  nom text;
begin
  perform public.verifier_admin();
  if coalesce(p_numero, '') !~ '^\d{8}$' then raise exception 'compte_inconnu'; end if;
  select array_agg(m.id order by m.id) into choix from public.matieres m where m.id = any (p_matieres);
  choix := coalesce(choix, '{}');
  if cardinality(choix) <> (select count(distinct x) from unnest(coalesce(p_matieres, '{}')) x) then raise exception 'matiere_inconnue'; end if;
  select p.id into qui from public.profils p join auth.users u on u.id = p.id where public.numero_de(u.email::text) = p_numero and p.role in ('eleve', 'professeur');
  if qui is null then raise exception 'compte_inconnu'; end if;
  update public.profils set enseigne = choix, role = case when cardinality(choix) > 0 then 'professeur' else 'eleve' end where id = qui returning prenom into nom;
  return nom;
end $$;

create function public.admin_remarque_traitee(p_id bigint) returns void
language plpgsql volatile security definer set search_path = ''
as $$ begin perform public.verifier_admin(); update public.remarques set traitee = true where id = p_id; end $$;

-- 7. Droits ---------------------------------------------------------------------------------------------------------------------
alter table public.contenus enable row level security;
alter table public.contenus_versions enable row level security;
revoke all on public.contenus, public.contenus_versions from anon, authenticated;
-- Les cours sont lus par tous les téléphones, même sans compte. Personne n'écrit ici directement.
grant select (cle, donnees, maj_le) on public.contenus to anon, authenticated;
create policy "lire les cours" on public.contenus for select to anon, authenticated using (true);

revoke execute on function public.matiere_de(text), public.verifier_prof(text), public.abonnes_de(text), public.prof_matieres(), public.prof_resume(text), public.prof_eleves(text, text, text, text, integer), public.prof_eleve(text, uuid),
  public.prof_lecon(text), public.prof_version(text, integer), public.prof_enregistrer(text, jsonb, integer), public.admin_profs(), public.admin_nommer_prof(text, text[]), public.admin_remarque_traitee(bigint)
  from public, anon, authenticated;
grant execute on function public.prof_matieres(), public.prof_resume(text), public.prof_eleves(text, text, text, text, integer), public.prof_eleve(text, uuid),
  public.prof_lecon(text), public.prof_version(text, integer), public.prof_enregistrer(text, jsonb, integer), public.admin_profs(), public.admin_nommer_prof(text, text[]), public.admin_remarque_traitee(bigint)
  to authenticated;

commit;
