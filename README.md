# Portofolio — Wahyu Eko Setiawan

Website portofolio statis, dibangun dari desain FigCraft v2
(`~/workspace/figcraft/portofolio-eko-v2.png`).
Stack: **HTML + CSS + JS murni** — tanpa framework, tanpa build step,
tanpa dependensi eksternal (font sistem saja).

## File

| File | Isi |
| --- | --- |
| `index.html` | Struktur halaman (nav, hero, tentang, proyek, skill, sertifikat, kontak, footer) |
| `style.css` | Semua styling, termasuk layout responsif |
| `script.js` | Menu mobile, smooth-scroll, penanda tautan nav aktif |

## Preview lokal

Dari dalam folder ini, jalankan salah satu:

```sh
# Python (paling mudah)
python3 -m http.server 8000
```

Lalu buka di browser: <http://localhost:8000>

Atau cukup buka `index.html` langsung di browser
(double-klik). Semua path relatif, jadi tetap jalan.

## Deploy ke GitHub Pages

1. Buat repo baru di GitHub, misal `portofolio` (atau pakai repo
   yang sudah ada).
2. Push ketiga file (`index.html`, `style.css`, `script.js`)
   ke branch `main`.
3. Di GitHub, buka **Settings → Pages → Build and deployment**,
   pilih **Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Tunggu 1–2 menit. Situs akan online di
   `https://<username>.github.io/<nama-repo>/`.

   Kalau nama reponya `<username>.github.io`, alamatnya jadi
   `https://<username>.github.io/` langsung (tanpa nama repo).

## Catatan

- Semua teks berbahasa Indonesia, sesuai desain.
- Proyek yang ditampilkan hanya **FinSight** dan
  **Dashboard Penjualan Metabase** (sesuai keputusan Eko).
- Tidak ada nomor HP di halaman ini.
- Tautan eksternal (GitHub, LinkedIn) dibuka di tab baru.
