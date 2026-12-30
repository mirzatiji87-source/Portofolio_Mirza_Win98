import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' supaya aman di GitHub Pages subpath.
// assetsInlineLimit besar: font 98.css tertanam sebagai data URI di CSS,
// jadi hasil build hanya file teks (html/js/css).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    assetsInlineLimit: 1024 * 1024,
  },
});
