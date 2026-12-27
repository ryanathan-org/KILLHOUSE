import { defineConfig } from 'vite';

// Relative base so the compiled dist/ folder can be hosted from any path
// (including GitHub Pages project sites) or opened through a static file host.
// Multiplayer rooms run beside the site while developing: npm run rooms.
const proxy = { '/room': { target: 'http://127.0.0.1:8787', ws: true } };

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsInlineLimit: 0,
    sourcemap: false,
    chunkSizeWarningLimit: 1600,
  },
  server: {
    host: true,
    port: 5173,
    proxy,
  },
  preview: {
    host: true,
    port: 4173,
    proxy,
  },
});
