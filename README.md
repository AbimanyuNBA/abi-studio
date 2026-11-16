# Abimanyu — Portfolio (React + Vite + Tailwind)

Neo-Editorial × Tactile Retro-Analog portfolio. Satu halaman, empat pilar:
`[01] About` · `[02] Design & Events` · `[03] Experience` · `[04] Projects`.

## Jalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil produksi ada di /dist
npm run preview  # cek hasil build
```

Butuh Node.js 20+ (disarankan 22).

## Cara mengubah konten

**Semua teks dan path gambar ada di satu file: `src/data.js`.**
Teks bertanda `20XX` / `Add ...` hanyalah placeholder — ganti dengan datamu.

| Bagian | Variabel di `data.js` |
| --- | --- |
| Nama, email, CV, tahun | `site` |
| Link sosial | `socials` |
| Hero (CRT) | `hero` |
| About, skill, software, pendidikan | `about` |
| Galeri desain / lomba / event | `gallery` |
| Pengalaman kerja | `experience` |
| Arsip proyek (SMK / Kuliah / Work) | `projects` |

Menambah item = salin satu objek di array lalu ubah isinya. Kategori galeri
dan fase proyek yang baru otomatis muncul sebagai filter.

## Cara mengunggah gambar

Taruh file di `public/images/` sesuai path di `data.js`. Selama file belum ada,
tampil kotak placeholder bergaris yang menyebut path yang diharapkan.

```
public/
├─ resume.pdf                  ← CV (opsional)
└─ images/
   ├─ hero.jpg                 ← latar hero (di-blur ala VHS; opsional)
   ├─ profile/portrait.jpg     ← foto Polaroid (rasio 4:5)
   ├─ design/01.jpg … 09.jpg   ← galeri; atur `ratio` per item
   └─ projects/*.jpg           ← cover proyek (rasio 4:5)
```

Tips: kompres gambar (≤ 400 KB) dan gunakan format `.jpg` / `.webp`.

## Gaya & kustomisasi

- Warna, font, dan tekstur kertas: `src/index.css` (`@theme` dan `:root`).
- Efek CRT (scanline, grain, vignette, tracking): bagian "CRT / VHS Hero" di `src/index.css`.
- Font dipasang lokal lewat paket `@fontsource/*` (diimpor di `src/main.jsx`):
  Instrument Serif · Pinyon Script · Inter · JetBrains Mono. Mau ganti font? Install paket
  fontsource lain, ubah import-nya, lalu ubah `--font-*` di `@theme`.
- Animasi otomatis nonaktif bila perangkat memakai *reduce motion*.

## Deploy ke Vercel

Push ke GitHub → import di Vercel → framework **Vite** terdeteksi otomatis
(build `npm run build`, output `dist`).
