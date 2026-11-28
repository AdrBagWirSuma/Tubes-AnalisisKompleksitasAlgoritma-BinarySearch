# Tubes-AnalisisKompleksitasAlgoritma-BinarySearch

## Judul
Sistem Pencarian Cepat Produk Katalog E-Commerce berdasarkan ID Produk Terurut Menggunakan Binary Search (Iteratif vs. Rekursif)

## Deskripsi Studi Kasus
Pada platform katalog e-commerce dengan jumlah produk yang terus bertambah—mulai dari ratusan hingga ratusan ribu item—pencarian produk menggunakan ID Produk (id_produk) perlu berjalan cepat agar proses pengecekan barang, manajemen stok, maupun lookup data berjalan efisien.

Agar Binary Search dapat diterapkan, daftar katalog produk disusun secara terurut naik (ascending) berdasarkan id_produk yang unik. Setiap item produk direpresentasikan dengan atribut id_produk, nama_produk, kategori, harga, dan stok.

Program mengimplementasikan dua pendekatan pencarian tanpa menggunakan fungsi pencarian atau pengurutan bawaan bahasa pemrograman:

-Versi Iteratif: Mencari target_id menggunakan perulangan while dengan memperbarui batas indeks low, mid, dan high.

-Versi Rekursif: Mencari target_id dengan memanggil fungsi secara berulang pada rentang indeks yang menyempit hingga mencapai base case.

Untuk input katalog terurut dan target_id yang sama, kedua versi diwajibkan menghasilkan output yang identik berupa indeks dan informasi produk jika ditemukan, atau penanda tidak ditemukan (-1 / "Produk tidak ditemukan") jika id_produk tidak ada dalam katalog. Selanjutnya, kinerja kedua versi diuji pada beberapa ukuran input n untuk membandingkan running time rata-rata dengan hasil analisis kompleksitas secara teori.

## Deskripsi Dua Algoritma(Iteratif dan Rekursif)
Kedua algoritma menerapkan pencarian biner (Binary Search) pada daftar produk yang sudah terurut naik berdasarkan id_produk, tanpa menggunakan fungsi pencarian bawaan. Pada setiap langkah, ruang pencarian dibagi dua menggunakan indeks tengah (mid) sehingga ukuran data yang diperiksa berkurang setengahnya.

-Binary Search Iteratif: Menggunakan perulangan while selama batas bawah (low) belum melewati batas atas (high). Di tiap iterasi, program menghitung mid = low + (high - low) // 2 dan membandingkan katalog[mid]["id_produk"] dengan target_id. Jika cocok, indeks/produk langsung dikembalikan; jika target_id lebih besar, low digeser ke mid + 1; jika lebih kecil, high digeser ke mid - 1. Jika perulangan selesai tanpa kecocokan, algoritma mengembalikan penanda tidak ditemukan (-1 / "Produk tidak ditemukan").

-Binary Search Rekursif: Menggunakan fungsi yang memanggil dirinya sendiri dengan batas rentang pencarian (low dan high) yang dipersempit di setiap pemanggilan. Base case terjadi ketika low > high (data tidak ditemukan, mengembalikan -1 / "Produk tidak ditemukan") atau ketika nilai di indeks mid sama dengan target_id (mengembalikan indeks/produk). Jika belum cocok, fungsi memanggil dirinya ke separuh kanan (mid + 1 sampai high) atau separuh kiri (low sampai mid - 1).

Dengan input katalog terurut dan target_id yang sama, kedua versi menghasilkan keputusan pencarian, indeks, dan informasi produk yang identik, namun berbeda pada mekanisme kontrol alur (perulangan vs. call stack rekursi).