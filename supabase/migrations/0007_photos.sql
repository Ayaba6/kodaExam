-- Kodaexam : les photos des professeurs. À coller en entier dans Supabase > SQL Editor, après 0006_professeur.sql.
-- Un professeur photographie ses cours, ses exercices ou un sujet d'examen. L'administrateur les reçoit et les met au propre.
-- Les photos sont privées : seuls leur auteur et l'administrateur les voient.

begin;

-- 1. Le rangement des photos : privé, des images JPEG de 3 Mo au plus -----------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos-profs', 'photos-profs', false, 3145728, array['image/jpeg']);

-- 2. Les envois ------------------------------------------------------------------------------------------
-- cle : la leçon ; pour un chapitre, sa première leçon ; pour toute la matière, rien.
create table public.depots (
  id uuid primary key,
  auteur uuid references public.profils (id) on delete set null,
  matiere text not null references public.matieres (id),
  portee text not null check (portee in ('lecon', 'chapitre', 'matiere')),
  cle text not null default '' check (cle ~ '^[a-z0-9-]{0,40}$' and (cle = '') = (portee = 'matiere')),
  genre text not null check (genre in ('cours', 'exercice', 'examen')),
  note text not null default '' check (char_length(note) <= 500),
  photos text[] not null check (cardinality(photos) between 1 and 20),
  statut text not null default 'recu' check (statut in ('recu', 'en_cours', 'fini')),
  reponse text not null default '' check (char_length(reponse) <= 500),
  cree_le timestamptz not null default now(),
  maj_le timestamptz not null default now()
);
create index depots_auteur on public.depots (auteur, cree_le desc);
create index depots_statut on public.depots (statut, cree_le desc);

-- 3. Le professeur -----------------------------------------------------------------------------------------
-- Les photos montent d'abord ; l'envoi n'est noté que si elles sont toutes arrivées. Le refaire ne le double pas.
create function public.prof_deposer(p_id uuid, p_matiere text, p_portee text, p_cle text, p_genre text, p_note text, p_photos text[]) returns void
language plpgsql volatile security definer set search_path = ''
as $$
declare
  n integer := coalesce(cardinality(p_photos), 0);
begin
  perform public.verifier_prof(p_matiere);
  if p_portee <> 'matiere' and public.matiere_de(p_cle) <> p_matiere then raise exception 'interdit'; end if;
  if n not between 1 and 20 or n <> (select count(distinct o.name) from storage.objects o where o.bucket_id = 'photos-profs' and o.name = any (p_photos)
    and o.name like auth.uid()::text || '/' || p_id::text || '/%') then raise exception 'photos_manquantes'; end if;
  insert into public.depots (id, auteur, matiere, portee, cle, genre, note, photos)
  values (p_id, auth.uid(), p_matiere, p_portee, coalesce(p_cle, ''), p_genre, left(trim(coalesce(p_note, '')), 500), p_photos)
  on conflict (id) do nothing;
end $$;

create function public.prof_depots(p_matiere text) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_prof(p_matiere);
  return coalesce((select jsonb_agg(to_jsonb(d) - 'auteur' order by d.cree_le desc)
    from (select * from public.depots x where x.auteur = auth.uid() and x.matiere = p_matiere order by x.cree_le desc limit 100) d), '[]'::jsonb);
end $$;

-- Le professeur reprend un envoi tant que personne n'a commencé ; l'administrateur efface quand il veut.
create function public.supprimer_depot(p_id uuid) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  delete from public.depots d where d.id = p_id
    and (public.a_le_role(array['admin']) or (d.auteur = auth.uid() and d.statut = 'recu' and public.a_le_role(array['professeur'])));
  if not found then raise exception 'deja_commence'; end if;
end $$;

-- 4. L'administrateur ----------------------------------------------------------------------------------------
create function public.admin_depots(p_statut text default 'recu', p_matiere text default '') returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_admin();
  return jsonb_build_object(
    'nombres', jsonb_build_object('recu', (select count(*) from public.depots where statut = 'recu'), 'en_cours', (select count(*) from public.depots where statut = 'en_cours'),
      'fini', (select count(*) from public.depots where statut = 'fini')),
    'lignes', coalesce((select jsonb_agg((to_jsonb(d) - 'auteur') || jsonb_build_object('auteur', p.prenom) order by d.cree_le desc)
      from (select * from public.depots x where x.statut = p_statut and (coalesce(p_matiere, '') = '' or x.matiere = p_matiere) order by x.cree_le desc limit 100) d
      left join public.profils p on p.id = d.auteur), '[]'::jsonb));
end $$;

create function public.admin_depot_statut(p_id uuid, p_statut text, p_reponse text default '') returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  perform public.verifier_admin();
  update public.depots set statut = p_statut, reponse = left(trim(coalesce(p_reponse, '')), 500), maj_le = now() where id = p_id;
  if not found then raise exception 'depot_inconnu'; end if;
end $$;

-- 5. Droits ------------------------------------------------------------------------------------------------------
-- Une photo ne s'efface plus par son auteur dès que l'administrateur a commencé.
create function public.photo_libre(p_nom text) returns boolean
language sql stable security definer set search_path = ''
as $$ select not exists (select 1 from public.depots d where p_nom = any (d.photos) and d.statut <> 'recu') $$;

alter table public.depots enable row level security;
revoke all on public.depots from anon, authenticated;

create policy "photos profs : ajouter" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos-profs' and (storage.foldername(name))[1] = (select auth.uid())::text and (select public.a_le_role(array['professeur', 'admin'])));
create policy "photos profs : voir" on storage.objects for select to authenticated
  using (bucket_id = 'photos-profs' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.a_le_role(array['admin']))));
create policy "photos profs : effacer" on storage.objects for delete to authenticated
  using (bucket_id = 'photos-profs' and ((select public.a_le_role(array['admin'])) or ((storage.foldername(name))[1] = (select auth.uid())::text and public.photo_libre(name))));

revoke execute on function public.prof_deposer(uuid, text, text, text, text, text, text[]), public.prof_depots(text), public.supprimer_depot(uuid),
  public.admin_depots(text, text), public.admin_depot_statut(uuid, text, text), public.photo_libre(text) from public, anon, authenticated;
grant execute on function public.prof_deposer(uuid, text, text, text, text, text, text[]), public.prof_depots(text), public.supprimer_depot(uuid),
  public.admin_depots(text, text), public.admin_depot_statut(uuid, text, text), public.photo_libre(text) to authenticated;

commit;
