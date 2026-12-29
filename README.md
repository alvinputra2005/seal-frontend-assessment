# Berita Kini
Portal berita Indonesia untuk Technical Test Front End Development Magang SEAL Batch 1 2027. Implementasi antarmuka berdasarkan rancangan Figma yang diberikan, menggunakan React, TypeScript, Vite, Tailwind CSS, React Router, dan Lucide React.

## Persyaratan
- Node.js 22.12+ atau 24 LTS (sesuai persyaratan Vite 8)
- npm
- Koneksi internet untuk mengambil berita dan gambar dari sumber

## Menjalankan project
```bash
npm ci
npm run dev
```
Buka alamat Local yang ditampilkan Vite (biasanya http://localhost:5173).

## Fitur
- Beranda dengan carousel headline (empat berita), berita pilihan ANTARA, dan daftar rekomendasi berita dari CNN Indonesia.
- Delapan kategori berita dari API: Terbaru, Nasional, Internasional, Ekonomi, Olahraga, Teknologi, Hiburan, dan Gaya Hidup.
- Pencarian lokal atas judul, ringkasan, kategori dan sumber dari feed aktif; pagination 8 berita per halaman.
- Detail dinamis untuk setiap artikel, ringkasan asli, foto dari feed, sumber dan link untuk membaca artikel selengkapnya, berita terkait.
- REST API utama dan backup; normalisasi dua format respons, loading/error/empty state, retry, deduplikasi ID/request, cache feed tiga menit.
- ID artikel dari URL sumber (bukan nomor urut); detail dapat dipulihkan dari feed dan snapshot sesi. Jika artikel lama telah keluar dari daftar RSS, halaman menyediakan akses artikel asli.
- Komentar/balasan/pagination lokal per artikel di sessionStorage. Ini bukan layanan komentar publik; form newsletter juga hanya demonstrasi frontend.
- Navbar responsif, placeholder gambar, dan SPA rewrite untuk Vercel.

## Sumber berita dan format API
API utama: https://berita-indo-api-next.vercel.app/ ([dokumentasi](https://github.com/satyawikananda/berita-indo-api))

API backup: https://api-berita-indonesia-iota.vercel.app/ ([dokumentasi](https://github.com/renomureza/api-berita-indonesia))

| Kategori | API utama | API backup |
|---|---|---|
| Terbaru/Beranda | /api/cnn-news | /cnn/terbaru/ |
| Nasional | /api/cnn-news/nasional | /cnn/nasional/ |
| Internasional | /api/cnn-news/internasional | /cnn/internasional/ |
| Ekonomi | /api/cnn-news/ekonomi | /cnn/ekonomi/ |
| Olahraga | /api/cnn-news/olahraga | /cnn/olahraga/ |
| Teknologi | /api/cnn-news/teknologi | /cnn/teknologi/ |
| Hiburan | /api/cnn-news/hiburan | /cnn/hiburan/ |
| Gaya Hidup | /api/cnn-news/gaya-hidup | /cnn/gayaHidup/ |
| Pilihan ANTARA | /api/antara-news/top-news | /antara/terbaru/ |

API utama mengirim objek dengan array `data`; API backup mengirim `data.posts`. CNN mengirim `contentSnippet`; ANTARA dan backup mengirim `description`. Data dipetakan ke satu tipe `NewsArticle`. Endpoint saat diperiksa tidak menyediakan artikel utuh, nama penulis/fotografer, maupun statistik jumlah pembaca. Website tidak mengarang informasi ini: ringkasan asli ditampilkan apa adanya dan pembaca dapat melanjutkan ke sumber berita. Berita ANTARA disajikan sebagai pilihan redaksi/top news atau berita terkini jika backup digunakan, bukan peringkat berdasarkan kunjungan website.

## Pengujian
```bash
node scripts/check-api.mjs
npm run lint
npm run build
npm run preview
```
- Probe endpoint membutuhkan akses internet; satu endpoint gagal tidak selalu membuat website gagal karena ada fallback.
- Uji manual di browser: berpindah kategori, klik 2–3 judul berbeda, pastikan ringkasan sesuai, coba carousel, pencarian, pagination, reload detail, dan buka menu di layar kecil.
- Pada update ini (29 Desember 2026): 18 endpoint (9 utama dan 9 backup) mengembalikan HTTP 200 dan header CORS. Sebanyak 830 entri feed utama dan 850 entri feed backup memiliki ringkasan (artikel dapat berulang lintas kategori). Normalisasi payload, deduplikasi, ID, fallback HTTP 503, cache, dan kegagalan kedua host diuji secara programatik. Build serta ESLint lulus. Pengujian interaksi Chromium memakai respons API yang direkam: 8 kategori, carousel, pencarian, pagination, detail berbeda, refresh dan tautan langsung dalam sesi baru, komentar lokal, menu mobile, fallback dan pesan error. Browser pengujian tidak dapat mengakses endpoint langsung; konektivitas API sendiri diuji melalui HTTP. Status API dapat berubah sewaktu-waktu.

## Deployment Vercel
1. Commit perubahan pada repository GitHub milik sendiri.
2. Buka dashboard Vercel, pilih Add New Project dan import repository.
3. Framework preset Vite; build command `npm run build`; output directory `dist`; install command `npm ci` (atau default Vercel).
4. Pilih versi Node yang kompatibel, mis. 24.x.
5. Deploy. Uji URL produksi, terutama reload di `/news/:id`. File `vercel.json` sudah menyediakan rewrite SPA.
6. Kirim link deployment yang berfungsi ke formulir pendaftaran.

## Sumber konten
Judul, thumbnail, dan ringkasan artikel berasal dari feed sumber berita terkait. Hak cipta artikel dimiliki penerbit masing-masing. Antarmuka dan aset desain mengikuti materi assessment yang disediakan untuk pengerjaan.
