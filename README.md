# Glint Website (React + TypeScript + Vite + Motion)

Dibuat mengikuti alur panduan PDF: Vite React-TS, **Motion for React** (`motion/react`), design system sendiri (lihat `DESIGN_SYSTEM.md`).

## Menjalankan
Butuh Node.js 22 LTS.

    npm install
    npm run dev        # buka alamat lokal yang muncul
    npm run build      # hasil di folder dist/ (siap diunggah ke hosting)
    npm run typecheck  # opsional, cek TypeScript

## Struktur
- `src/components/Bottle3D.tsx`: botol 3D (CSS 3D, tanpa library). Label depan/belakang dibuat dari foto produk.
- `src/components/Showcase.tsx`: botol berputar mengikuti scroll (`useScroll`, `useTransform`).
- `src/lib/data.ts`: nomor WhatsApp (`6281222422669`), pesan otomatis, dan paket harga.
- `src/styles.css`: design token dan semua gaya.

## Yang bisa Anda ubah
- Harga/paket: `PACKS` di `src/lib/data.ts`.
- Teks label 3D: `frontLabel` / `backLabel` di `Bottle3D.tsx`.
- Belum ada testimoni karena belum ada data asli. Tambahkan section testimoni setelah ada ulasan pembeli.

## Deploy dari GitHub
Push ke branch `main`, lalu di GitHub: Settings > Pages > Source: **GitHub Actions**.
Setiap push berikutnya otomatis ter-deploy. Alternatif: import repo ke Vercel/Netlify (build `npm run build`, output `dist`).
