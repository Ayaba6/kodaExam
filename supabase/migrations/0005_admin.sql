-- Kodaexam : tableau de bord de l'administrateur. À coller en entier dans Supabase > SQL Editor, après 0004_invitations.sql.
-- Voir les élèves inscrits, ouvrir une matière, changer un code secret, suspendre ou supprimer un compte.
-- Chaque fonction vérifie elle-même que la personne est administrateur.

begin;

-- 1. Une matière ouverte à la main par l'administrateur est rangée avec les paiements ------------
alter table public.paiements drop constraint paiements_operateur_check, drop constraint paiements_numero_check;
alter table public.paiements
  add constraint paiements_operateur_check check (operateur in ('orange', 'moov', 'code', 'invitation', 'admin')),
  add constraint paiements_numero_check check (numero ~ '^\d{8}$' or operateur in ('code', 'invitation', 'admin'));

-- 2. Les gardes ------------------------------------------------------------------------------------
create function public.verifier_admin() returns void
language plpgsql stable security definer set search_path = ''
as $$ begin if not public.a_le_role(array['admin']) then raise exception 'interdit'; end if; end $$;

-- Les actions ne touchent que les comptes d'élèves : jamais un professeur ni un administrateur.
create function public.verifier_eleve(p_id uuid) returns void
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_admin();
  if not exists (select 1 from public.profils p where p.id = p_id and p.role = 'eleve') then raise exception 'eleve_inconnu'; end if;
end $$;

-- L'adresse technique est 226XXXXXXXX@domaine : on en tire le numéro.
create function public.numero_de(p_email text) returns text
language sql immutable set search_path = ''
as $$ select coalesce(substring(p_email from '^226(\d{8})@'), '') $$;

-- 3. La vue d'ensemble ---------------------------------------------------------------------------------
create function public.admin_resume() returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  semaine timestamptz := current_date - 6;
begin
  perform public.verifier_admin();
  return (
    with e as (select p.id, p.cree_le from public.profils p where p.role = 'eleve'),
    r as (
      select x.eleve, x.fait_le::date jour, count(*) n from public.resultats x join e on e.id = x.eleve
      where x.fait_le >= current_date - 13 group by 1, 2
    ), argent as (
      select montant, cree_le from public.codes where annule_le is null
      union all select montant, cree_le from public.paiements where operateur = 'admin' and statut = 'valide'
    )
    select jsonb_build_object(
      'eleves', (select count(*) from e),
      'nouveaux', (select count(*) from e where cree_le >= semaine),
      'actifs', (select count(distinct eleve) from r where jour >= semaine::date),
      'exercices', (select coalesce(sum(n), 0) from r where jour >= semaine::date),
      'sans_exercice', (select count(*) from e where not exists (select 1 from public.resultats x where x.eleve = e.id)),
      'debloques', (select count(distinct p.eleve) from public.paiements p join e on e.id = p.eleve where p.statut = 'valide'),
      'depots', (select coalesce(sum(montant), 0) from argent),
      'depots_30', (select coalesce(sum(montant), 0) from argent where cree_le >= current_date - 29),
      'codes_libres', (select count(*) from public.codes where annule_le is null and utilise_le is null),
      'jours', (select jsonb_agg(jsonb_build_object('jour', d::date,
          'inscrits', (select count(*) from e where e.cree_le::date = d::date),
          'actifs', (select count(*) from r where r.jour = d::date)) order by d)
        from generate_series(current_date - 13, current_date, interval '1 day') d),
      'matieres', (select jsonb_object_agg(m.id, (select count(distinct p.eleve) from public.paiements p join e on e.id = p.eleve where p.statut = 'valide' and m.id = any (p.matieres))) from public.matieres m)
    )
  );
end $$;

-- 4. La liste des élèves, par pages de 25 ------------------------------------------------------------------
create function public.admin_eleves(p_cherche text default '', p_filtre text default 'tous', p_tri text default 'recents', p_page integer default 0) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  mot text := lower(trim(coalesce(p_cherche, '')));
  chiffres text := regexp_replace(coalesce(p_cherche, ''), '\D', '', 'g');
  semaine timestamptz := current_date - 6;
begin
  perform public.verifier_admin();
  return (
    with e as (
      select p.id, p.prenom, p.ecole, p.cree_le, public.numero_de(u.email::text) numero,
        coalesce(u.banned_until > now(), false) suspendu,
        (select max(r.fait_le) from public.resultats r where r.eleve = p.id) dernier
      from public.profils p join auth.users u on u.id = p.id where p.role = 'eleve'
    ), f as (
      select * from e where
        (mot = '' or position(mot in lower(e.prenom || ' ' || e.ecole)) > 0 or (char_length(chiffres) > 1 and position(chiffres in '226' || e.numero) > 0))
        and case p_filtre
          when 'nouveaux' then e.cree_le >= semaine
          when 'actifs' then e.dernier >= semaine
          when 'absents' then e.dernier < semaine
          when 'jamais' then e.dernier is null
          when 'debloques' then exists (select 1 from public.paiements p where p.eleve = e.id and p.statut = 'valide')
          when 'suspendus' then e.suspendu
          else true end
    ), l as (
      select f.*, row_number() over (order by
        case when p_tri = 'nom' then lower(f.prenom) end,
        case when p_tri = 'activite' then f.dernier end desc nulls last,
        f.cree_le desc, f.id) rang from f
      order by rang limit 25 offset 25 * greatest(coalesce(p_page, 0), 0)
    )
    select jsonb_build_object('total', (select count(*) from f), 'lignes', coalesce((
      select jsonb_agg(to_jsonb(l) || jsonb_build_object(
        'exercices', (select count(*) from public.resultats r where r.eleve = l.id),
        'reussis', (select count(*) from public.resultats r where r.eleve = l.id and r.reussi),
        'matieres', (select coalesce(jsonb_agg(distinct m), '[]'::jsonb) from public.paiements p, unnest(p.matieres) m where p.eleve = l.id and p.statut = 'valide')
      ) order by l.rang) from l), '[]'::jsonb))
  );
end $$;

-- 5. La fiche d'un élève ----------------------------------------------------------------------------------------
create function public.admin_eleve(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.verifier_eleve(p_id);
  return (
    select jsonb_build_object(
      'id', p.id, 'prenom', p.prenom, 'ecole', p.ecole, 'cree_le', p.cree_le,
      'numero', public.numero_de(u.email::text), 'suspendu', coalesce(u.banned_until > now(), false),
      'jours', (select jsonb_agg(jsonb_build_object('jour', d::date, 'exercices', (select count(*) from public.resultats r where r.eleve = p.id and r.fait_le::date = d::date)) order by d)
        from generate_series(current_date - 13, current_date, interval '1 day') d),
      'chapitres', (select coalesce(jsonb_agg(to_jsonb(c) order by c.dernier desc), '[]'::jsonb) from (
        select r.chapitre, count(*) total, count(*) filter (where r.reussi) reussis, max(r.fait_le) dernier
        from public.resultats r where r.eleve = p.id group by r.chapitre) c),
      'paiements', (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'matieres', x.matieres, 'montant', x.montant, 'operateur', x.operateur, 'reference', x.reference, 'statut', x.statut, 'motif', x.motif, 'cree_le', x.cree_le) order by x.cree_le desc), '[]'::jsonb)
        from public.paiements x where x.eleve = p.id),
      'invitations', (select to_jsonb(c) from public.compter_invitations(p.id) c),
      'parrain', (select jsonb_build_object('id', q.id, 'prenom', q.prenom, 'role', q.role) from public.invitations i join public.profils q on q.id = i.parrain where i.ami = p.id)
    )
    from public.profils p join auth.users u on u.id = p.id where p.id = p_id
  );
end $$;

-- 6. Les actions ----------------------------------------------------------------------------------------------------
create function public.admin_modifier(p_id uuid, p_prenom text, p_ecole text) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  perform public.verifier_eleve(p_id);
  if trim(coalesce(p_prenom, '')) = '' then raise exception 'prenom_vide'; end if;
  update public.profils set prenom = left(trim(p_prenom), 40), ecole = left(trim(coalesce(p_ecole, '')), 80) where id = p_id;
end $$;

-- Ouvrir une ou plusieurs matières directement, sans code.
create function public.admin_ouvrir(p_id uuid, p_matieres text[], p_montant integer) returns void
language plpgsql volatile security definer set search_path = ''
as $$
declare
  choix text[];
begin
  perform public.verifier_eleve(p_id);
  perform pg_advisory_xact_lock(hashtextextended(p_id::text, 0));
  select array_agg(m.id order by m.id) into choix from public.matieres m where m.id = any (p_matieres);
  if choix is null or cardinality(choix) <> (select count(distinct x) from unnest(p_matieres) x) then raise exception 'matiere_inconnue'; end if;
  if p_montant is null or p_montant not between 0 and 1000000 then raise exception 'montant_invalide'; end if;
  if exists (select 1 from public.paiements x where x.eleve = p_id and x.statut = 'valide' and x.matieres && choix) then raise exception 'matiere_deja_ouverte'; end if;
  insert into public.paiements (eleve, matieres, montant, operateur, numero, reference, statut, traite_le, traite_par)
  values (p_id, choix, p_montant, 'admin', '', 'ADMIN-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)), 'valide', now(), auth.uid());
end $$;

-- Refermer. Si la matière venait d'un code, ce code est annulé aussi : les comptes restent justes.
create function public.admin_fermer(p_paiement uuid) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  perform public.verifier_admin();
  update public.paiements set statut = 'refuse', motif = 'Fermé par l''administrateur', traite_le = now(), traite_par = auth.uid()
  where id = p_paiement and statut = 'valide';
  if not found then raise exception 'deja_traite'; end if;
  update public.codes set annule_le = now() where paiement = p_paiement and annule_le is null;
end $$;

-- Code secret oublié : un nouveau code à 6 chiffres, tiré au hasard et montré une seule fois. Les téléphones connectés sont déconnectés.
create function public.admin_nouveau_code(p_id uuid) returns text
language plpgsql volatile security definer set search_path = ''
as $$
declare
  c text;
begin
  perform public.verifier_eleve(p_id);
  loop
    c := lpad((('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 7))::bit(28)::integer % 1000000)::text, 6, '0');
    exit when c !~ '^(\d)\1+$' and position(c in '01234567890 9876543210') = 0; -- comme à l'inscription
  end loop;
  update auth.users set encrypted_password = extensions.crypt(c, extensions.gen_salt('bf')), updated_at = now() where id = p_id;
  delete from auth.sessions where user_id = p_id;
  return c;
end $$;

-- Suspendre : l'élève ne peut plus se connecter. Rien n'est effacé, et on peut réactiver.
create function public.admin_suspendre(p_id uuid, p_oui boolean) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  perform public.verifier_eleve(p_id);
  update auth.users set banned_until = case when p_oui then now() + interval '100 years' end where id = p_id;
  if p_oui then delete from auth.sessions where user_id = p_id; end if;
end $$;

-- Supprimer pour toujours le compte et ses résultats. La trace des paiements reste, sans nom.
create function public.admin_supprimer(p_id uuid) returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  perform public.verifier_eleve(p_id);
  delete from auth.users where id = p_id;
end $$;

-- 7. Droits -------------------------------------------------------------------------------------------------------------
revoke execute on function public.verifier_admin(), public.verifier_eleve(uuid), public.numero_de(text), public.admin_resume(), public.admin_eleves(text, text, text, integer), public.admin_eleve(uuid),
  public.admin_modifier(uuid, text, text), public.admin_ouvrir(uuid, text[], integer), public.admin_fermer(uuid), public.admin_nouveau_code(uuid), public.admin_suspendre(uuid, boolean), public.admin_supprimer(uuid)
  from public, anon, authenticated;
grant execute on function public.admin_resume(), public.admin_eleves(text, text, text, integer), public.admin_eleve(uuid),
  public.admin_modifier(uuid, text, text), public.admin_ouvrir(uuid, text[], integer), public.admin_fermer(uuid), public.admin_nouveau_code(uuid), public.admin_suspendre(uuid, boolean), public.admin_supprimer(uuid)
  to authenticated;

commit;
