# Design System Glint (Navy · Gold · White)

Langkah "UI UX Pro Max" dari panduan PDF, ditulis sebagai sumber desain project. Token ada di `src/styles.css` (`:root`).

## Warna
| Token | Hex | Pemakaian |
|---|---|---|
| navy-950 / 900 / 800 | #050f24 / #0a1a3a / #10244d | Latar hero, section gelap, footer |
| gold-300 / 500 / 700 | #f0dd9f / #d6b25e / #a8842f | Aksen, tombol utama, garis tipis, judul miring |
| white / ivory | #ffffff / #f7f4ec | Section terang, kartu |
| muted / muted-l | #5d6b8a / #a9b6d3 | Teks sekunder (terang / gelap) |

## Tipografi
- Judul: **Fraunces** (serif, elegan), judul penting memakai kata miring emas.
- Isi: **Inter**. Ukuran judul fluid dengan `clamp()`.
- Eyebrow: huruf kapital, jarak huruf lebar (.28em), emas.

## Bentuk, spasi, grid
- Radius 14 / 22 / 32 px, tombol pil penuh. Spasi kelipatan 8 px.
- Container maks. 1180 px; grid 3 kolom turun jadi 1 kolom di bawah 900 px.

## Motion
- Satu pola entrance: fade + geser 24 px (`Reveal`), sekali saja.
- Hover kartu: naik 6 px. Botol 3D: melayang pelan + drag, dan berputar mengikuti scroll di section "Botol 3D".
- `prefers-reduced-motion` dihormati (animasi dimatikan, botol tidak berputar otomatis).
