import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/andika/latin-400.css';
import '@fontsource/andika/latin-700.css';
import '@fontsource/patrick-hand/latin-400.css';
import '@fontsource-variable/gabarito/wght.css';
import '@fontsource-variable/figtree/wght.css';
import './style.css';
import App from './App.jsx';
import { Donnees } from './lib/Donnees.jsx';
import { poserTheme } from './lib/theme.js';
import { suivreRetouches } from './lib/retouches.js';

poserTheme();
suivreRetouches();

// Après une mise à jour, un ancien écran peut demander un fichier qui n'existe plus : on recharge, une fois par minute au plus.
addEventListener('vite:preloadError', () => {
  const avant = Number(sessionStorage.getItem('kodaexam-recharge') || 0);
  if (navigator.onLine && Date.now() - avant > 60000) { sessionStorage.setItem('kodaexam-recharge', Date.now()); location.reload(); }
});

createRoot(document.getElementById('racine')).render(
  <StrictMode><BrowserRouter><Donnees><App /></Donnees></BrowserRouter></StrictMode>,
);
