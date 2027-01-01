-- Kodaexam : gérer les professeurs. À coller en entier dans Supabase > SQL Editor, après 0007_photos.sql.
-- Modifier, bloquer ou supprimer un professeur, lui donner un nouveau code secret, et voir ses fichiers.

begin;

-- 1. Un compte bloqué perd ses droits tout de suite, même s'il est encore connecté ------------------------
create or replace function public.a_le_role(roles text[]) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.profils p join auth.users u on u.id = p.id
    where p.id = (select auth.uid()) and p.role = any (roles) and (u.banned_until is null or u.banned_until <= now()))
$$;

create or replace function public.verifier_prof(p_matiere text) returns void
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.a_le_role(array['professeur', 'admin']) or not exists (
    select 1 from public.profils p where p.id = (select auth.uid())
      and exists (select 1 from public.matieres m where m.id = p_matiere)
      and (p.role = 'admin' or p_matiere = any (p.enseigne))
  ) then raise exception 'interdit'; end if;
end $$;

-- 2. Les actions ne touchent que les comptes de professeurs ------------------------------------------------------
create function public.verifier_compte_prof(p_id uuid) returns void
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_admin();
  if not exists (select 1 from public.profils p where p.id = p_id and p.role = 'professeur') then raise exception 'prof_inconnu'; end if;
end $$;

create function public.admin_prof_modifier(p_id uuid, p_prenom text, p_ecole text, p_matieres text[]) returns void
language plpgsql volatile security definer set search_path = ''
as $$
declare
  choix text[];
begin
  perform public.verifier_compte_prof(p_id);
  if trim(coalesce(p_prenom, '')) = '' then raise exception 'prenom_vide'; end if;
  select array_agg(m.id order by m.id) into choix from public.matieres m where m.id = any (p_matieres);
  if choix is null or cardinality(choix) <> (select count(distinct x) from unnest(p_matieres) x) then raise exception 'matiere_inconnue'; end if;
  update public.profils set prenom = left(trim(p_prenom), 40), ecole = left(trim(coalesce(p_ecole, '')), 80), enseigne = choix where id = p_id;
end $$;

-- Bloquer : plus de connexion ni de changement. Rien n'est effacé, et on peut débloquer.
create function public.admin_prof_bloquer(p_id uuid, p_oui boolean) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  perform public.verifier_compte_prof(p_id);
  update auth.users set banned_until = case when p_oui then now() + interval '100 years' end where id = p_id;
  if p_oui then delete from auth.sessions where user_id = p_id; end if;
end $$;

-- Supprimer pour toujours le compte. Ses changements dans les cours et ses photos restent, sans son nom.
create function public.admin_prof_supprimer(p_id uuid) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  perform public.verifier_compte_prof(p_id);
  delete from auth.users where id = p_id;
end $$;

-- Code secret perdu : un nouveau, montré une seule fois. Ses téléphones sont déconnectés.
create function public.admin_prof_code(p_id uuid) returns text
language plpgsql volatile security definer set search_path = ''
as $$
declare
  c text;
begin
  perform public.verifier_compte_prof(p_id);
  loop
    c := lpad((('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 7))::bit(28)::integer % 1000000)::text, 6, '0');
    exit when c !~ '^(\d)\1+$' and position(c in '01234567890 9876543210') = 0; -- comme à l'inscription
  end loop;
  update auth.users set encrypted_password = extensions.crypt(c, extensions.gen_salt('bf')), updated_at = now() where id = p_id;
  delete from auth.sessions where user_id = p_id;
  return c;
end $$;

-- 3. La liste dit aussi qui est bloqué, et combien de fichiers chacun a envoyés ---------------------------------------
create or replace function public.admin_profs() returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_admin();
  return jsonb_build_object(
    'profs', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'prenom', p.prenom, 'ecole', p.ecole, 'numero', public.numero_de(u.email::text), 'enseigne', p.enseigne,
        'bloque', coalesce(u.banned_until > now(), false),
        'photos', (select coalesce(sum(cardinality(d.photos)), 0) from public.depots d where d.auteur = p.id),
        'a_faire', (select count(*) from public.depots d where d.auteur = p.id and d.statut <> 'fini'),
        'changements', (select count(*) from public.contenus_versions v where v.auteur = p.id), 'dernier', (select max(v.cree_le) from public.contenus_versions v where v.auteur = p.id)) order by lower(p.prenom), p.id)
      from public.profils p join auth.users u on u.id = p.id where p.role = 'professeur'), '[]'::jsonb),
    'changements', coalesce((select jsonb_agg(jsonb_build_object('cle', v.cle, 'version', v.version, 'cree_le', v.cree_le, 'vide', v.donnees = '{}'::jsonb, 'auteur', p.prenom) order by v.cree_le desc)
      from (select * from public.contenus_versions order by cree_le desc limit 20) v left join public.profils p on p.id = v.auteur), '[]'::jsonb),
    'remarques', coalesce((select jsonb_agg(jsonb_build_object('id', r.id, 'chapitre', r.chapitre, 'graine', r.graine, 'texte', r.texte, 'cree_le', r.cree_le, 'auteur', p.prenom) order by r.cree_le desc)
      from (select * from public.remarques where not traitee order by cree_le desc limit 50) r left join public.profils p on p.id = r.auteur), '[]'::jsonb));
end $$;

-- p_auteur : les fichiers d'un seul professeur. p_statut vide : tous ses envois.
drop function public.admin_depots(text, text);
create function public.admin_depots(p_statut text default 'recu', p_matiere text default '', p_auteur uuid default null) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_admin();
  return (
    with l as (select * from public.depots x where p_auteur is null or x.auteur = p_auteur)
    select jsonb_build_object(
      'prof', (select p.prenom from public.profils p where p.id = p_auteur),
      'nombres', jsonb_build_object('recu', (select count(*) from l where statut = 'recu'), 'en_cours', (select count(*) from l where statut = 'en_cours'), 'fini', (select count(*) from l where statut = 'fini')),
      'lignes', coalesce((select jsonb_agg((to_jsonb(d) - 'auteur') || jsonb_build_object('auteur', p.prenom) order by d.cree_le desc)
        from (select * from l where (coalesce(p_statut, '') = '' or l.statut = p_statut) and (coalesce(p_matiere, '') = '' or l.matiere = p_matiere) order by l.cree_le desc limit 100) d
        left join public.profils p on p.id = d.auteur), '[]'::jsonb))
  );
end $$;

-- 4. Droits --------------------------------------------------------------------------------------------------------------
revoke execute on function public.verifier_compte_prof(uuid), public.admin_prof_modifier(uuid, text, text, text[]), public.admin_prof_bloquer(uuid, boolean),
  public.admin_prof_supprimer(uuid), public.admin_prof_code(uuid), public.admin_depots(text, text, uuid) from public, anon, authenticated;
grant execute on function public.admin_prof_modifier(uuid, text, text, text[]), public.admin_prof_bloquer(uuid, boolean),
  public.admin_prof_supprimer(uuid), public.admin_prof_code(uuid), public.admin_depots(text, text, uuid) to authenticated;

commit;
