import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
  // GitHub Pages serves the site from this sub-path (also used in scripts/prerender.mjs)
  base: '/swyom-sanjog-portfolio/',
  plugins: [react(), tailwindcss()],
  // The SSR bundle only feeds the prerender step and needs no static files
  build: { copyPublicDir: !isSsrBuild },
}));
