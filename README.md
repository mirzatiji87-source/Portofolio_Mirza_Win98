# Portofolio Mirza Maulana — Windows 98

Portofolio interaktif bergaya desktop Windows 98: jendela bisa digeser,
Start Menu, taskbar, Clippy, terminal MS-DOS, media player chiptune,
CV ringkas 1 halaman, dan proyek-proyek Mirza Maulana dari Wonosobo
(Web Developer, sedang menuju AI/ML Engineer).

- Live: https://mirzatiji87-source.github.io/Portofolio_Mirza_Win98/
- Stack: React 18 + TypeScript + Vite 6 + Tailwind CSS 4 + 98.css
- Ikon SVG buatan sendiri, suara disintesis Web Audio API, tanpa file audio.
- Gambar sertifikat tertanam sebagai data URI di `src/data/certificates.ts`.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Hasil build di `dist/`, dideploy ke GitHub Pages lewat branch `gh-pages`.

Catatan: entry sumber adalah `app.html`. `index.html` di root adalah hasil
build satu file (JS+CSS tertanam, tanpa aset eksternal) supaya GitHub Pages
tampil dari cabang mana pun yang dipilih sebagai sumber Pages.
