import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Port réservé à Kodaexam : sur 5173, le service worker d'un autre projet peut bloquer l'appli.
  server: { port: 5180, strictPort: true },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icone.svg', 'icone-192.png'],
      // Les cours et les examens font plus de 2 Mo : sans cette limite plus haute, ils ne seraient pas gardés hors connexion.
      workbox: { maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, globPatterns: ['**/*.{js,css,html,svg,png,woff2}'], navigateFallback: '/index.html' },
      manifest: {
        name: 'Kodaexam',
        short_name: 'Kodaexam',
        description: 'Prépare le BEPC : cours, exercices et examens corrigés, même sans connexion.',
        lang: 'fr',
        start_url: '/matieres',
        display: 'standalone',
        background_color: '#2545e0',
        theme_color: '#2545e0',
        icons: [
          { src: '/icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icone-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icone-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
