// Les petites icônes de l'appli, au trait. Avec un mot à côté, ou un nom lu par le téléphone (aria-label).
const TRACES = {
  coche: 'M5 13l4.500 4.500L19 7',
  coupe: 'M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.500 5M17 6h3c0 3-1 5-3.500 5M12 15v4M8 20h8',
  cadenas: 'M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3M12 15v2',
  maison: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  amis: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .8 3.2 2.6 3.5 5.5',
  calendrier: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',
  avant: 'M9 5l7 7-7 7',
  cahier: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6zM6 3v18M10 8h5M10 12h5',
  copie: 'M6 3h9l4 4v14H6zM15 3v4h4M9 14l2 2 4-5',
  bilan: 'M4 20h16M7 20v-7M12 20V5M17 20v-10',
  compte: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6',
  paiement: 'M3 6h18v12H3zM3 10h18M7 15h3',
  idee: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z',
  retenir: 'M7 3h10v18l-5-4-5 4z',
  methode: 'M5 6h1M5 12h1M5 18h1M10 6h9M10 12h9M10 18h9',
  astuce: 'M13 2 5 14h6l-1 8 8-12h-6z',
  piege: 'M12 4 2.500 20h19zM12 10v4M12 17v.5',
  ensemble: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  // Le lecteur du prof. « lent » est une tortue.
  lecture: 'M8 5v14l11-7z',
  pause: 'M8 5v14M16 5v14',
  revoir: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v5h5',
  repeter: 'M19 6v12l-9-6zM6 6v12',
  suivant: 'M5 6v12l9-6zM18 6v12',
  son: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11',
  muet: 'M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5',
  lent: 'M3 16a7 7 0 0 1 14 0zM17 16c3 0 5-1.500 5-4a2 2 0 0 0-4 0M6 16v3M14 16v3M8 16l2-4 2 4',
  // Le choix de l'apparence.
  telephone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',
  soleil: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M5 19l1.400-1.400M17.600 6.400L19 5',
  lune: 'M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10z',
  fermer: 'M6 6l12 12M18 6L6 18',
  photo: 'M4 7h4l1.500-3h5L16 7h4v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  plus: 'M12 5v14M5 12h14',
  signal: 'M6 21V4M6 5h12l-3 4 3 4H6',
  // La gestion d'un compte.
  oeil: 'M2 12c2.500-4.500 6-7 10-7s7.500 2.500 10 7c-2.500 4.500-6 7-10 7s-7.500-2.500-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  crayon: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  ouvert: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.700-1.500M12 15v2',
  corbeille: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  monter: 'M12 19V6M6 12l6-6 6 6',
  fin: 'M5 21V4h13l-3 4 3 4H5',
};
export default function Icone({ nom }) {
  return <svg className="icone" viewBox="0 0 24 24" aria-hidden="true"><path d={TRACES[nom]} /></svg>;
}
