# Mencari Produk di Katalog E-Commerce berdasarkan ID Produk Terurut dengan Binary Search Iteratif vs Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026
> Nomor studi kasus (Bank Referensi Tubes): **2**

## 1. Judul
*"Mencari Produk di Katalog E-Commerce berdasarkan ID Produk Terurut dengan Binary Search Iteratif vs Rekursif"*

## 2. Anggota Kelompok
| NIM | Nama Lengkap | Kontribusi |
|---|---|---|
|108082500026 |ADRIYAN BAGAS WIRAHADI KUSUMA |Manajemen repositori github, Menyusun README.md(Bagian 1-3, 5, dan 9-10), Pengerjaan Benchmark.py, manage pembagian tugas antar anggota, tes jalan nya program python dan grafik running time |
|108082500017 |MARIO FABIO JUAN PANYU |Pengerjaan generator.py dan pembenaran untuk jalan nya python tertampil di html, Menyusun README.md(bagian 4 dan 6-8), tes jalan nya program python dan grafik running time |
|108082500006 |MUHAMMAD AZIS NABHANI |Membuat analisis T(n) kedua versi, best case & worst case di kertas, Pengerjaan binary_search_iteratif.py, dan tes jalan nya program python dan grafik running time |
|108082500029 |MUHAMMAD GATHAN SABIAN SAILI |Membuat draf analisis T(n) Binary Search di kertas, tes jalan nya program python dan grafik running time, Pengerjaan binary_search_rekursif.py, dan membuat ppt |

## 3. Deskripsi Studi Kasus
Pada platform e-commerce dan sistem manajemen inventaris ritel, pencocokan cepat detail produk berdasarkan kode identitas unik (`productId`) dibutuhkan saat pemrosesan keranjang belanja, pengecekan stok, maupun layanan pemindaian SKU/katalog internal. Karena jumlah item dalam katalog dapat mencapai ribuan hingga ratusan ribu entri, metode pencarian berurutan (linear) menjadi kurang efisien seiring bertambahnya volume data, sehingga diterapkan algoritma **Binary Search** pada daftar produk yang telah tersusun terurut naik (*ascending*) berdasarkan `productId`.

### Dataset yang Digunakan
- **Sumber Dataset:** Katalog Produk Ritel H&M (`handm.csv`, diperoleh dari Kaggle) yang telah dibersihkan dari duplikasi ID dan disusun terurut naik berdasarkan `productId` secara deterministik melalui modul `src/generator.py` tanpa menggunakan fungsi pengurutan maupun pencarian bawaan.
- **Jumlah Data:** Terdiri dari **9.677 baris data mentah** dengan **7.671 produk unik** (berdasarkan `productId`), yang kemudian disesuaikan secara terurut naik untuk pengujian minimal 5 ukuran masukan $n$ (mulai dari $n = 1.000$ hingga $n = 1.000.000$ entri).
- **Kolom Utama yang Digunakan (dari total 16 kolom):**
  - `productId` *(integer, unik, terurut naik)* — kunci utama pencarian Binary Search.
  - `productName` *(string)* — nama produk katalog (terdapat 3.246 nama produk unik).
  - `brandName` *(string)* — merek produk (`H&M`).
  - `price` *(float)* — harga produk dalam USD (rentang `$3.99` hingga `$469.00`).
  - `mainCatCode` *(string)* — kode kategori utama produk (mencakup 355 kategori).
  - `colorName` & `stockState` *(string)* — informasi warna dan status ketersediaan produk (`Available`).

### Kontrak Input dan Output
- **Input:** Daftar objek/kamus produk terurut naik berdasarkan `productId` berukuran $n$, serta satu nilai `target_id` bertipe integer yang dicari.
- **Output:** Kedua versi algoritma (iteratif dan rekursif) wajib mengembalikan hasil yang identik untuk masukan yang sama, yaitu indeks beserta detail produk (`productId`, `productName`, `price`, `mainCatCode`, `colorName`) jika ditemukan, atau nilai `-1` (pesan *"Produk tidak ditemukan"*) apabila `target_id` tidak terdapat di dalam katalog.

## 4. Deskripsi Dua Algoritma
### 4.1 Versi Iteratif
Penjelasan singkat + potongan kode/pseudocode.

### 4.2 Versi Rekursif
Penjelasan singkat + potongan kode/pseudocode. Sebutkan **base case** dan **recursive case**.

### 4.3 Alasan Pemilihan
Kenapa algoritma ini cocok untuk studi kasus kalian?

## 5. Cara Menjalankan Aplikasi
```bash
# contoh untuk HTML/JS murni
git clone https://github.com/AdrBagWirSuma/Tubes-AnalisisKompleksitasAlgoritma-BinarySearch.git
cd Tubes-AnalisisKompleksitasAlgoritma-BinarySearch/src
# buka index.html di browser (atau pakai ekstensi Live Server di VS Code)
```
Tuliskan juga kebutuhan instalasi jika memakai Flask, Django, Node.js, dan lain-lain.

## 6. Screenshot Aplikasi
Simpan gambar di folder `screenshots/`, lalu tampilkan:

#### 6.1 Tampilan Utama
![Tampilan utama](screenshots/tampilan-utama.png)


#### 6.2 Hasil Pengukuran

##### 6.2.1 Hasil Pengukuran Dari Adriyan
![Hasil pengukuran1](screenshots/Screenshot(2026-12-09)-224341(Adriyan).png)
##### 6.2.2 Hasil Pengukuran Dari Mario
![Hasil pengukuran2](screenshots/WhatsAppImage(2026-12-09)-at-22.25.12(Mario).png)
##### 6.2.3 Hasil Pengukuran Dari Azis
![Hasil pengukuran3](screenshots/WhatsAppImage(2026-12-10)-at-14.40.31(Azis).png)
##### 6.2.4 Hasil Pengukuran Dari Gathan
![Hasil pengukuran4](screenshots/Screenshot.png)

## 7. Grafik Perbandingan Running Time
![Grafik running time](screenshots/grafik-running-time.png)

| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) |
|---|---|---|
| | | |

Jelaskan cara mengukur: fungsi yang dipakai (misalnya `performance.now()` / `time.perf_counter()`), berapa kali diulang, dan bahwa yang diukur **hanya proses algoritma**, bukan tampilan.

## 8. Tabel Kelas Kompleksitas
| Versi | Relasi / Hitungan | Best case | Worst case | Average case | Kelas |
|---|---|---|---|---|---|
| Iteratif | T(n) = … | | | | O(…) |
| Rekursif | T(n) = … | | | | O(…) |

Tuliskan langkah perhitungannya (aturan penjumlahan untuk iteratif, metode substitusi untuk rekursif).

## 9. Analisis Perbandingan
Bandingkan hasil grafik dengan hasil perhitungan:
- Apakah bentuk grafik sesuai dengan kelas kompleksitas?
- Versi mana yang lebih cepat dan kenapa? (overhead pemanggilan fungsi, stack, dll.)
- Kapan sebaiknya memakai versi iteratif atau rekursif?

## 10. Referensi
1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed.
2. Neapolitan, R. *Foundations of Algorithms*, 5th ed.
3. [Sumber dataset]
4. [Sumber lain]
