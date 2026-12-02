# Panduan VS Code + GitHub untuk Tugas Besar AKA

## A. Persiapan (sekali saja)
1. Install **VS Code** (code.visualstudio.com) dan **Git** (git-scm.com).
2. Buat akun **GitHub** (github.com) untuk setiap anggota.
3. Di VS Code, install ekstensi **Live Server** (untuk membuka `index.html` dengan sekali klik).

## B. Ketua kelompok: membuat repositori
1. Di GitHub klik **New repository**, beri nama sesuai ketentuan dosen, centang *Add a README*.
2. Buka **Settings → Collaborators → Add people**: undang semua anggota **dan dosen/asisten**.
3. Unggah isi template ini (`README.md`, folder `src/`, folder `screenshots/`).

## C. Semua anggota: mulai bekerja
```bash
git clone https://github.com/[username]/[nama-repo].git
cd [nama-repo]
code .                      # buka di VS Code
```
Setiap selesai mengerjakan bagian:
```bash
git add .
git commit -m "Tambah versi rekursif linear search"
git pull                    # ambil perubahan teman dulu
git push                    # kirim pekerjaanmu
```
Tip: commit kecil dan sering, dengan pesan yang jelas. Riwayat commit menunjukkan kontribusi tiap anggota.

## D. Mengukur running time dengan template
1. Buka `src/index.html` dengan **Live Server**.
2. Ganti fungsi contoh `versiIteratif` dan `versiRekursif` di `src/algoritma.js` dengan algoritma dari nomor soal kalian.
3. Ganti `buatData(n)` agar mengambil data dari dataset kalian (sampling untuk n kecil, duplikasi bila dataset kurang besar).
4. Klik **Jalankan pengukuran**, lalu **Salin tabel (Markdown)** dan tempel ke README bagian 7.
5. Screenshot grafik dan simpan di `screenshots/grafik-running-time.png`.

## E. Aturan penting (dari deskripsi Tubes di LMS)
- **Dilarang** memakai fungsi sort/search bawaan seperti `Array.sort()`, `sorted()`, `indexOf()`.
- Yang diukur hanya proses algoritma, bukan proses menampilkan hasil.
- Kumpulkan **link repositori** lewat LMS paling lambat **Sabtu, 19 Desember 2026, 23.59**.
- Tidak ada toleransi keterlambatan, dan semua anggota wajib hadir saat presentasi.
