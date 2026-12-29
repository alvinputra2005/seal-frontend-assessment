# Panduan integrasi REST API Berita Kini

## Cara memasang paket update
Paket update berisi **project lengkap yang dapat dijalankan**: semua kode sumber, aset yang masih digunakan, konfigurasi dan panduan. Tidak ada node_modules, dist atau .git. Aset dummy lama yang sudah tidak dirujuk tidak disertakan, namun tetap berada di project lama jika ZIP diekstrak menimpa project asli.

1. Hentikan server development dengan Ctrl+C. Pastikan sedang berada pada folder `seal-frontend-assessment` yang berisi package.json dan src.
2. Backup pekerjaan sebelumnya. Jika menggunakan Git, cek `git status` dan commit perubahan yang memang ingin disimpan.
3. Unduh ZIP update dan letakkan di root project. Jalankan di PowerShell:
   ```powershell
   Expand-Archive -Path .\berita-kini-api-update.zip -DestinationPath . -Force
   ```
   Jika memakai File Explorer, extract ZIP lalu salin isi folder hasil ekstrak ke root project dan pilih Replace untuk file dengan nama sama. Jangan membuat project/src/src.
4. package.json dan package-lock.json disertakan dari project asli, tanpa penambahan dependency. Tidak perlu install Axios.
5. Jalankan:
   ```powershell
   npm ci
   npm run dev
   ```
   Jika dependencies sudah terpasang, cukup `npm run dev`.

## File yang diubah atau dibuat
- `src/data/categories.ts`: menu dan mapping kategori.
- `src/types/news.ts`: tipe artikel dan sumber.
- `src/services/newsApi.ts`: endpoint, normalisasi, cache, timeout, fallback, pemulihan detail.
- `src/hooks/useNews.ts`: state untuk request async dan retry.
- `src/data/news.ts`: helper berita terkait, menggantikan data dummy lama.
- `src/pages/Home.tsx`, `src/pages/NewsDetail.tsx`: data live.
- `src/components/Navbar.tsx`, `Footer.tsx`, `Headline.tsx`, `NewsCard.tsx`, `PopularNews.tsx`, `PopularNewsCard.tsx`, `RecommendedNews.tsx`, dan komponen terkait detail: integrasi API dan layout yang sama.
- `src/components/NewsStatus.tsx`, `NewsImage.tsx`, `src/assets/news-placeholder.png`: loading/error dan gambar fallback.
- `src/components/detail/CommentSection.tsx`: komentar lokal per artikel; contoh komentar tidak dianggap komentar aktual.
- `index.html`, `vercel.json`, `README.md`, `scripts/check-api.mjs`: metadata, hosting, dokumentasi dan pengecekan endpoint.

## Validasi sebelum push
1. Beranda menampilkan berita aktual.
2. Klik kategori Nasional, Internasional, Ekonomi, Olahraga, Teknologi, Hiburan, Gaya Hidup, Terbaru.
3. Klik minimal tiga kartu berbeda. Detail harus memiliki judul, ringkasan, foto (jika tersedia), tanggal, sumber, dan tautan sumber yang sesuai.
4. Geser headline; cari kata di daftar rekomendasi; klik next/previous.
5. Reload browser saat berada di detail. Uji juga dengan membuka URL detail yang sama di tab baru.
6. Uji mobile melalui DevTools (Ctrl+Shift+M). Uji komentar lokal; jangan anggap komentar dikirim ke server.
7. Jalankan:
   ```powershell
   node scripts/check-api.mjs
   npm run build
   npm run lint
   ```
8. Setelah lulus, commit dan push.
   ```powershell
   git status
   git add src index.html vercel.json README.md scripts PANDUAN-UPDATE.md
   git commit -m "feat: integrate live news APIs and dynamic article details"
   git push origin main
   ```
   ZIP update tidak perlu masuk ke GitHub. Pastikan ZIP sudah dipindah dari root project atau tidak ikut di-stage.
9. Deploy pada Vercel mengikuti README dan verifikasi link production, termasuk refresh halaman detail. Submit link production kepada panitia.

## Catatan penting
- API publik di brief adalah feed RSS, bukan layanan full-text berita. Ringkasan tersedia pada setiap artikel yang diperiksa. Pembaca bisa mengakses naskah utuh melalui link artikel penerbit. Jangan membuat paragraf fiktif agar terlihat panjang.
- Nama section "Berita Terpopuler" diubah menjadi "Berita Pilihan ANTARA" karena API tidak menyediakan jumlah pembaca. Ketika API utama gagal, judul menjadi "Berita Terkini ANTARA".
- Tetap menggunakan desain, aset, dan CSS dari project asli. Navbar memiliki tambahan Ekonomi dan Teknologi; menu mobile berlaku di bawah 1280px agar menu panjang tidak bertabrakan.
- Jika kedua API gagal, website menampilkan pesan error dan tombol Coba lagi, bukan berita dummy.
- Data lama yang keluar dari feed RSS mungkin tidak bisa ditemukan dalam browser/sesi baru. Tautan sumber asli tetap tersedia pada URL detail yang valid.
