import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Entry sumber adalah app.html. index.html di root repo adalah hasil build
// satu file (JS+CSS tertanam) supaya GitHub Pages tampil dari cabang mana
// pun yang dipilih (main atau gh-pages) tanpa aset eksternal yang bisa 404.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    assetsInlineLimit: 100 * 1024 * 1024,
    cssCodeSplit: false,
    rollupOptions: {
      input: 'app.html',
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
