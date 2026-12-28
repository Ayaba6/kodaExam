// Les petites icônes de l'appli, au trait. Toujours à côté d'un mot, jamais seules.
const TRACES = {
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
  fin: 'M5 21V4h13l-3 4 3 4H5',
};
export default function Icone({ nom }) {
  return <svg className="icone" viewBox="0 0 24 24" aria-hidden="true"><path d={TRACES[nom]} /></svg>;
}
