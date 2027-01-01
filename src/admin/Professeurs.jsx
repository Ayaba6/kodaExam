import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { matiereDe, MATIERES, NOMS, matiere } from '../matieres/liste.js';
import { creerCompte, demander, numeroLocal } from '../lib/supabase.js';
import { messageProf, secretFacile, tirerSecret, versWhatsApp } from '../lib/codes.js';
import Icone from '../composants/Icone.jsx';
import ChoixMatieres from '../composants/ChoixMatieres.jsx';
import { date, enPaires, erreurAdmin, ilYA, Initiale, Matieres, noms, s, Souci, useBase } from './commun.jsx';

const quoi = (cle) => (cle.startsWith('titres-') ? `Titres : ${matiere(cle.slice(7))?.nom ?? cle}` : NOMS[cle] ?? cle);

// Qui enseigne quoi, ce que les professeurs ont publié, et leurs remarques.
export default function Professeurs() {
  const { data, erreur, relire } = useBase('admin_profs'), [message, setMessage] = useState(null), photos = useBase('admin_depots').data?.nombres, [occupe, setOccupe] = useState(false), [ouvert, setOuvert] = useState(null), [pret, setPret] = useState(null);
  async function agir(fonction, valeurs, dit) {
    setOccupe(true); setMessage(null);
    const { data: x, error } = await demander((b) => b.rpc(fonction, valeurs));
    setOccupe(false);
    if (error) { setMessage({ non: true, t: erreurAdmin(error) }); return false; }
    setMessage({ t: dit(x) }); setOuvert(null); relire();
    return true;
  }
  const nommer = (p_numero, p_matieres, neuf) => agir('admin_nommer_prof', { p_numero, p_matieres }, (nom) => (neuf ? 'Compte professeur créé.' : p_matieres.length ? `${nom} : c'est enregistré.` : `${nom} n'est plus professeur.`));
  return (
    <>
      <div className="a-haut"><div><h1>Professeurs</h1><p>{data ? `${data.profs.length} professeur${s(data.profs.length)}` : ''}</p></div><button className="principal" onClick={() => { setPret(null); setMessage(null); setOuvert(ouvert === 'neuf' ? null : 'neuf'); }}>Ajouter un professeur</button></div>
      <p className={`message a-dit ${message?.non ? 'non' : ''}`} role="status">{ouvert !== 'neuf' && message?.t}</p>
      {ouvert === 'neuf' && <Nommer occupe={occupe} nommer={nommer} dire={setMessage} message={message} pret={setPret} />}
      {pret && <Pret key={pret.secret} p={pret} fermer={() => { setPret(null); setMessage(null); }} />}
      {erreur && <Souci erreur={erreur} relire={relire} />}
      {!data ? !erreur && <p>Chargement…</p> : <>
        <ul className="a-faire"><li><Link to="/admin/photos"><Icone nom="photo" /><span><strong>Photos des professeurs</strong>{photos ? (photos.recu + photos.en_cours ? `${photos.recu} à faire, ${photos.en_cours} en cours` : 'Rien à mettre au propre') : 'Cours, exercices et sujets à mettre au propre'}</span><Icone nom="avant" /></Link></li></ul>
        <section className="a-carte"><h2>L'équipe</h2>
          {data.profs.length ? <table className="a-table a-profs">
            <thead><tr><th>Professeur</th><th>Matières</th><th>Changements</th><th>Fichiers</th><th>Actions</th></tr></thead>
            <tbody>{data.profs.map((p) => {
              const ici = ouvert?.id === p.id ? ouvert.quoi : '', bouton = (quoi, mot, icone) => <button className={`a-${quoi}`} title={mot} aria-expanded={ici === quoi} aria-label={`${mot} ${p.prenom}`} disabled={occupe} onClick={() => { setMessage(null); setOuvert(ici === quoi ? null : { id: p.id, quoi }); }}><Icone nom={icone} /></button>;
              return (
                <Fragment key={p.id}>
                  <tr className={ici && 'ouvre'}>
                    <td><div className="a-nom"><Initiale prenom={p.prenom} /><span><strong>{p.prenom}</strong>{enPaires(p.numero)}{p.ecole && <><br />{p.ecole}</>}{p.bloque && <em>Bloqué</em>}</span></div></td>
                    <td data-t="Matières"><Matieres ids={p.enseigne} /></td>
                    <td data-t="Changements">{p.changements ? <>{p.changements}<br />{ilYA(p.dernier)}</> : 'Aucun'}</td>
                    <td data-t="Fichiers"><Link className="bouton" title="Voir les fichiers" aria-label={`Voir les fichiers de ${p.prenom}${p.photos > 0 ? `, ${p.photos} photo${s(p.photos)}` : ''}`} to={`/admin/photos?prof=${p.id}`}><Icone nom="oeil" />{p.photos > 0 && p.photos}</Link></td>
                    <td><div className="a-actions">{bouton('modifier', 'Modifier', 'crayon')}{p.bloque ? <button title="Débloquer" disabled={occupe} aria-label={`Débloquer ${p.prenom}`} onClick={() => agir('admin_prof_bloquer', { p_id: p.id, p_oui: false }, () => `${p.prenom} peut de nouveau se connecter.`)}><Icone nom="ouvert" /></button> : bouton('bloquer', 'Bloquer', 'cadenas')}{bouton('supprimer', 'Supprimer', 'corbeille')}</div></td>
                  </tr>
                  {ici && <tr className="a-volet"><td colSpan="5">
                    {ici === 'modifier' ? <Modifier p={p} occupe={occupe} agir={agir} nommer={nommer} nouveau={(secret) => setPret({ prenom: p.prenom, numero: p.numero, secret, matieres: p.enseigne, change: true })} />
                      : ici === 'bloquer' ? <div className="rang a-sur"><p>{p.prenom} ne pourra plus se connecter ni changer les cours. Rien n'est effacé.</p><button className="k-stop" disabled={occupe} onClick={() => agir('admin_prof_bloquer', { p_id: p.id, p_oui: true }, () => `${p.prenom} est bloqué.`)}>Oui, bloquer</button><button onClick={() => setOuvert(null)}>Non</button></div>
                        : <Supprimer p={p} occupe={occupe} fermer={() => setOuvert(null)} supprimer={() => agir('admin_prof_supprimer', { p_id: p.id }, () => `Le compte de ${p.prenom} est supprimé.`)} />}
                  </td></tr>}
                </Fragment>);
            })}</tbody></table> : <p>Aucun professeur pour le moment.</p>}</section>
        <div className="a-deux">
          <section className="a-carte"><div className="a-ligne"><h2>Derniers changements</h2><Link to="/professeur/cours">Tous les cours</Link></div>
            {data.changements.length ? <ul className="a-chapitres">{data.changements.map((c) => <li key={`${c.cle}-${c.version}`}><span><strong>{matiereDe(c.cle) ? <Link to={`/professeur/cours/${c.cle}`}>{quoi(c.cle)}</Link> : quoi(c.cle)}</strong>{c.auteur ?? 'Compte supprimé'}, {date(c.cree_le)}{c.vide && ', retour au cours d\'origine'}</span></li>)}</ul> : <p>Aucun changement publié.</p>}</section>
          <section className="a-carte"><h2>Remarques</h2>
            {data.remarques.length ? <ul className="a-ouvertes">{data.remarques.map((r) => <li key={r.id}><span><strong>{quoi(r.chapitre)}</strong>{r.texte}<br />{r.auteur}, {date(r.cree_le)}, exemple {r.graine}</span><button disabled={occupe} onClick={() => agir('admin_remarque_traitee', { p_id: r.id }, () => 'Remarque classée.')}>C'est réglé</button></li>)}</ul> : <p>Aucune remarque à lire.</p>}</section>
        </div>
      </>}
    </>
  );
}

// Créer le compte d'un professeur, ou donner l'accès à une personne déjà inscrite.
function Nommer({ occupe, nommer, dire, message, pret }) {
  const [deja, setDeja] = useState(false), [f, setF] = useState(() => ({ prenom: '', ecole: '', numero: '', secret: tirerSecret() })), [choix, setChoix] = useState([]);
  const [envoi, setEnvoi] = useState(false), [fait, setFait] = useState(false); // fait : le compte existe, il reste à donner l'accès
  const champ = (k) => ({ value: f[k], disabled: fait || envoi, autoComplete: 'off', onChange: (e) => setF({ ...f, [k]: k === 'secret' ? e.target.value.replace(/\D/g, '').slice(0, 6) : e.target.value }) });
  const non = (t) => dire({ non: true, t });
  async function envoyer(e) {
    e.preventDefault();
    const numero = numeroLocal(f.numero), prenom = f.prenom.trim();
    if (!deja && !prenom) return non('Écrivez son prénom.');
    if (!numero) return non('Écrivez les 8 chiffres du numéro.');
    if (deja) return nommer(numero, choix);
    if (f.secret.length !== 6) return non('Le code secret doit avoir 6 chiffres.');
    if (secretFacile(f.secret)) return non('Ce code est trop facile à deviner.');
    dire(null); setEnvoi(true);
    if (!fait) {
      const { error } = await creerCompte({ prenom, ecole: f.ecole.trim(), numero, code: f.secret });
      if (error) {
        setEnvoi(false);
        if (!['user_already_exists', 'email_exists'].includes(error.code)) return non(erreurAdmin(error));
        setDeja(true);
        return non('Ce numéro a déjà un compte. Vérifiez que c\'est la bonne personne, puis donnez-lui l\'accès : elle garde son code secret.');
      }
      setFait(true);
    }
    const bon = await nommer(numero, choix, true);
    setEnvoi(false);
    if (bon) pret({ prenom, numero, secret: f.secret, matieres: choix });
  }
  return (
    <form className="k-nouveau" onSubmit={envoyer} noValidate>
      {!fait && <div className="k-filtres" role="group" aria-label="Compte du professeur">{[[false, 'Nouveau compte'], [true, 'Il a déjà un compte']].map(([v, t]) => <button type="button" key={t} aria-pressed={deja === v} disabled={envoi} onClick={() => { setDeja(v); dire(null); }}>{t}</button>)}</div>}
      <p>{deja ? 'Écrivez le numéro de son compte KodaExam. Il garde son code secret.' : 'Vous créez le compte, puis vous lui envoyez son numéro et son code secret.'}</p>
      {!deja && <label>Son prénom<input {...champ('prenom')} maxLength="40" /></label>}
      <label>Son numéro<input {...champ('numero')} type="tel" placeholder="70 00 00 00" /></label>
      {!deja && <>
        <label>Son école (facultatif)<input {...champ('ecole')} maxLength="80" /></label>
        <label>Son code secret à 6 chiffres<input {...champ('secret')} inputMode="numeric" /></label>
        {!fait && <button type="button" className="l-lien" disabled={envoi} onClick={() => setF({ ...f, secret: tirerSecret() })}>Proposer un autre code</button>}
      </>}
      <ChoixMatieres liste={MATIERES} choix={choix} changer={setChoix} />
      <p className="message non" role="alert">{message?.t}</p>
      <button className="principal" disabled={!choix.length || occupe || envoi}>{envoi || occupe ? 'Un instant…' : !choix.length ? 'Choisissez une matière' : deja || fait ? 'Donner l\'accès' : 'Créer le compte'}</button>
    </form>
  );
}
// Le code secret ne s'affiche qu'ici : il n'est gardé nulle part en clair.
function Pret({ p, fermer }) {
  const [copie, setCopie] = useState(''), titre = useRef(null), texte = messageProf({ ...p, numero: enPaires(p.numero), noms: noms(p.matieres), site: location.origin });
  useEffect(() => { titre.current?.focus(); }, []);
  const copier = async () => { try { await navigator.clipboard.writeText(texte); setCopie('Message copié.'); } catch { setCopie('Copie impossible : notez le numéro et le code.'); } };
  return (
    <section className="k-nouveau k-neuf">
      <h2 ref={titre} tabIndex={-1}>{p.change ? `Nouveau code de ${p.prenom}` : `Le compte de ${p.prenom} est prêt`}</h2>
      <p>Numéro : <strong>{enPaires(p.numero)}</strong><br />{noms(p.matieres).join(', ')}</p>
      <p>Code secret :</p><p className="k-grand">{p.secret}</p>
      <p>Envoyez-le maintenant : il ne s'affichera plus.</p>
      <a className="bouton k-whatsapp" href={versWhatsApp(`226${p.numero}`, texte)} target="_blank" rel="noreferrer">Envoyer par WhatsApp</a>
      <button onClick={copier}>Copier le message</button>
      <p role="status">{copie}</p>
      <button className="l-lien" onClick={fermer}>C'est envoyé, fermer</button>
    </section>
  );
}
function Modifier({ p, occupe, agir, nommer, nouveau }) {
  const [prenom, setPrenom] = useState(p.prenom), [ecole, setEcole] = useState(p.ecole), [choix, setChoix] = useState(p.enseigne), [sur, setSur] = useState('');
  const changerCode = () => agir('admin_prof_code', { p_id: p.id }, (c) => { nouveau(c); return 'Nouveau code créé.'; });
  return (
    <form className="a-infos" onSubmit={(e) => { e.preventDefault(); agir('admin_prof_modifier', { p_id: p.id, p_prenom: prenom, p_ecole: ecole, p_matieres: choix }, () => 'C\'est enregistré.'); }}>
      <label>Prénom<input value={prenom} maxLength="40" autoComplete="off" onChange={(e) => setPrenom(e.target.value)} /></label>
      <label>École<input value={ecole} maxLength="80" autoComplete="off" onChange={(e) => setEcole(e.target.value)} /></label>
      <ChoixMatieres liste={MATIERES} choix={choix} changer={setChoix} />
      <button className="principal" disabled={occupe || !choix.length || !prenom.trim()}>{choix.length ? 'Enregistrer' : 'Choisissez une matière'}</button>
      {sur ? <div className="rang a-sur"><p>{sur === 'code' ? 'L\'ancien code ne marchera plus.' : `${p.prenom} redeviendra un compte élève. Ses changements restent en ligne.`}</p><button type="button" className="k-stop" disabled={occupe} onClick={() => (sur === 'code' ? changerCode() : nommer(p.numero, []))}>{sur === 'code' ? 'Oui, changer le code' : 'Oui, le remettre élève'}</button><button type="button" onClick={() => setSur('')}>Non</button></div>
        : <div className="rang"><button type="button" onClick={() => setSur('code')}>Nouveau code secret</button><button type="button" onClick={() => setSur('eleve')}>Remettre en élève</button></div>}
    </form>
  );
}
// Pour toujours : il faut écrire le prénom du professeur.
function Supprimer({ p, occupe, supprimer, fermer }) {
  const [mot, setMot] = useState('');
  return (
    <form className="a-infos" onSubmit={(e) => { e.preventDefault(); supprimer(); }}>
      <p><strong>Le compte de {p.prenom} sera effacé. On ne peut pas revenir en arrière.</strong><br />Ses changements dans les cours et ses photos restent. Ses remarques sont effacées.</p>
      <label>Pour confirmer, écrivez : {p.prenom}<input value={mot} autoComplete="off" onChange={(e) => setMot(e.target.value)} /></label>
      <div className="rang"><button className="k-stop" disabled={occupe || mot.trim() !== p.prenom.trim()}>Supprimer pour toujours</button><button type="button" onClick={fermer}>Non, garder</button></div>
    </form>
  );
}
