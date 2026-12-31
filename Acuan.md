# CONTEXT.md — Tugas Besar Analisis Kompleksitas Algoritma (Nomor 41)

## 1. Spesifikasi Studi Kasus (Nomor Soal: 41)
- **Dataset:** New York City Airbnb Open Data (file lokal: `src/data/AB_NYC_2019.csv`)
- **Judul / Fitur:** Fitur Pencarian Listing (aplikasi sewa properti)
- **Kolom yang Dipakai:**
  - Kunci pencarian: `id` (ID listing, numerik)
  - Kolom pendukung: `neighbourhood`, `room_type`
- **Algoritma Iteratif:** Linear Search
- **Algoritma Rekursif:** Binary Search
- **User Story:** "Sebagai admin platform sewa properti, saya ingin mencari listing berdasarkan `id` dari 48.895 listing, sehingga saya bisa cepat memverifikasi data listing saat ada laporan/pertanyaan pengguna."
- **Requirement Fitur:**
  - Import dataset New York City Airbnb Open Data, ambil minimal kolom `id` dan kolom pendukung lain yang relevan (`neighbourhood`, `room_type`).
  - Fitur cari listing berdasarkan `id`, dengan dua mode algoritma yang bisa dipilih pengguna (dropdown/toggle).
  - Algoritma wajib: Linear Search (iteratif) dan Binary Search (rekursif) — data untuk Binary Search harus diurutkan berdasarkan `id` lebih dulu.
  - Tampilkan jumlah langkah/perbandingan setiap pencarian dijalankan.
  - Kedua algoritma diakses lewat satu interface/kontrak yang sama (**Strategy Pattern**) agar bisa saling ditukar tanpa mengubah kode pemanggil.
- **Perintah Pengerjaan Soal:**
  1. Implementasikan Linear Search dan Binary Search rekursif sendiri (dilarang pakai fungsi pencarian bawaan bahasa pemrograman).
  2. Bangun aplikasi sederhana yang menjalankan fitur di atas, dengan data diambil (sampling/duplikasi bila perlu) dari dataset New York City Airbnb Open Data.
  3. Uji kedua algoritma pada minimal 6 ukuran data (`n = 100` s.d. `1.000`), dengan skenario *best case*, *average case*, dan *worst case* (tentukan sendiri skenarionya, jelaskan alasannya di laporan).
  4. Sajikan hasil pengujian dalam grafik waktu eksekusi vs ukuran data.
  5. Buat **mini ADR (Architecture Decision Record)**: kapan Linear Search cukup dipakai, kapan Binary Search lebih unggul, dengan mempertimbangkan biaya sorting di depan.

## 2. Deskripsi Tugas Besar (Poin 3–6)
3. Algoritma (2 versi: iteratif dan rekursif) mengikuti pasangan yang sudah ditentukan pada nomor soal yang dipilih. Pada `README.md`, wajib menjelaskan relevansi algoritma tersebut terhadap studi kasus/fitur yang dibahas.
4. Buat aplikasi sederhana berbasis web (website) dari algoritma tersebut.
5. Analisis efisiensi dari algoritma-algoritma yang diterapkan, dengan menentukan kelas kompleksitas waktunya, menganalisis *running time* kedua program dalam berbagai ukuran masukan (contoh umum di deskripsi: `100, 1.000, 5.000, 10.000, 50.000, 100.000`), gambarkan grafiknya, serta tentukan kelas kompleksitas masing-masing algoritma tersebut.
6. Susun seluruh dokumentasi (masalah yang diangkat, deskripsi algoritma, grafik, dan analisis perbandingan) dalam `README.md` pada repositori GitHub proyek. Kumpulkan tautan repositori GitHub melalui form di LMS.

## 3. Petunjuk Teknis Pengerjaan
1. **Platform aplikasi:** Wajib berbasis web (HTML/CSS/JavaScript murni, berjalan lokal di `localhost`; tidak wajib deploy ke hosting publik).
2. **Implementasi algoritma:** Kedua versi (iteratif & rekursif) wajib diimplementasikan sendiri. Dilarang menggunakan fungsi search/sort bawaan bahasa pemrograman atau library pihak ketiga (`Array.sort()`, `sorted()`, `indexOf()`, `find()`, dll.).
3. **Pengukuran running time:** Gunakan `performance.now()` di JavaScript. Ukur waktu **hanya** pada proses eksekusi algoritma (search), bukan proses pengambilan/load data CSV, sorting awal, atau render tampilan.
4. **Persiapan data uji:** Data uji diambil dari dataset asli sesuai studi kasus (bukan data acak buatan sendiri). Gunakan sampling untuk ukuran kecil, dan duplikasi/bootstrap dari data asli jika diperlukan untuk mencapai ukuran besar.
5. **Repositori GitHub:** 1 repositori per kelompok (public, atau private dengan dosen/asisten sebagai kolaborator) dengan nama repository `Nama_Kelas_Judul`. Struktur folder minimal:
   - `Nama_Kelas_Judul/README.md` — Laporan lengkap (10 bagian wajib + mini ADR)
   - `Nama_Kelas_Judul/src/index.html` — Halaman utama aplikasi web
   - `Nama_Kelas_Judul/src/style.css` — Styling tampilan aplikasi
   - `Nama_Kelas_Judul/src/data/AB_NYC_2019.csv` — Dataset asli New York City Airbnb Open Data
   - `Nama_Kelas_Judul/src/algorithms/searchStrategy.js` — Interface/kontrak bersama (Strategy Pattern)
   - `Nama_Kelas_Judul/src/algorithms/linearSearch.js` — Implementasi Linear Search (iteratif) + hitung langkah
   - `Nama_Kelas_Judul/src/algorithms/binarySearch.js` — Implementasi Binary Search (rekursif) + hitung langkah
   - `Nama_Kelas_Judul/src/benchmark.js` — Runner uji ukuran n, best/avg/worst case, & performance.now()
   - `Nama_Kelas_Judul/src/app.js` — Penghubung UI, load CSV, sorting awal id, & render grafik
   - `Nama_Kelas_Judul/screenshots/` — `app-linear-search.png`, `app-binary-search.png`, `grafik-running-time.png`
6. **Pengumpulan:** Yang dikumpulkan melalui LMS adalah tautan repositori GitHub (bukan file terpisah). Pastikan repositori sudah bisa diakses dosen pengampu sebelum batas waktu pengumpulan.

## 4. Isi Wajib README.md (Pengganti Laporan)
1. Judul (berisi masalah dan algoritma yang dipilih)
2. Nama anggota (NIM dan nama lengkap)
3. Deskripsi studi kasus permasalahan
4. Deskripsi dua algoritma yang dipilih, beserta alasan relevansinya dengan studi kasus
5. Cara menjalankan aplikasi (instruksi instalasi & menjalankan secara lokal)
6. Screenshot aplikasi yang sedang berjalan dan penjelasannya
7. Grafik perbandingan running time, disertakan sebagai gambar/screenshot (bukan hanya dideskripsikan)
8. Tabel/rangkuman kelas kompleksitas masing-masing algoritma (hasil analisis)
9. Analisis perbandingan kedua algoritma (naratif, menjelaskan kesesuaian hasil empiris dengan teori + mini ADR & alasan skenario best/average/worst case)
10. Referensi

## 5. Ketentuan Lain
1. Dikerjakan secara berkelompok (ketentuan tertulis: maksimal 2 orang per kelompok).
2. Ketua Kelompok memilih project pada file Excel dengan mengisi nama ketua kelompok sesuai LMS.
3. Studi kasus bersifat unik per kelompok (1 nomor soal hanya untuk 1 kelompok).
4. Pemilihan nomor soal wajib diisikan melalui form LMS sebelum batas waktu.
5. Pengumpulan tugas berupa tautan repositori GitHub yang dapat diakses dosen pengampu.
6. Setiap anggota kelompok wajib memiliki kontribusi nyata terhadap project.
7. Hasil pekerjaan kelompok sendiri; penggunaan library, framework, template, open-source project, atau bantuan AI diperbolehkan sepanjang digunakan secara wajar dan mahasiswa memahami serta mampu menjelaskan implementasinya (level AI4).
8. Plagiarisme, pemalsuan kontribusi, manipulasi repository, atau kecurangan akademik lainnya dikenakan sanksi akademik.
9. Tidak ada toleransi keterlambatan pengumpulan project kecuali ada kebijakan khusus dosen pengampu.
10. Setiap mahasiswa wajib hadir saat presentasi sesuai jadwal.
11. Mahasiswa yang tidak hadir presentasi tanpa keterangan yang dapat diterima dianggap tidak mengikuti ujian akhir.
12. Jadwal presentasi bersifat final dan tidak dapat ditukar tanpa persetujuan dosen pengampu.
13. Selama presentasi wajib menjaga ketertiban, etika akademik, dan sikap profesional.

## 6. Rubrik & Bobot Penilaian (Total: 100)
| Komponen | Bobot | Kriteria "Sangat Mampu (>85)" |
| :--- | :---: | :--- |
| Implementasi algoritma iteratif | 25 | Diimplementasikan secara sempurna, efisien, dan berjalan sesuai ekspektasi tanpa kesalahan. |
| Implementasi algoritma rekursif | 25 | Diimplementasikan secara sempurna, efisien, dan berjalan sesuai ekspektasi tanpa kesalahan. |
| Penggunaan berbagai ukuran input | 15 | Menggunakan berbagai ukuran input yang sangat beragam, mencakup skenario terbaik dan terburuk. |
| Grafik running time | 10 | Grafik disajikan dengan sangat baik, data sangat akurat dan visualisasi sangat jelas serta informatif. |
| Analisis perbandingan | 15 | Analisis sangat jelas, mendalam, dan disertai argumen logis yang kuat mengenai performa kedua algoritma. |
| Kualitas README & presentasi | 10 | README/presentasi sangat terstruktur, jelas, mengikuti format dengan sempurna, dan sangat informatif. |
````[cite: 102, 103, 104, 105]