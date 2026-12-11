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
![Code Iteratif](screenshots/Binary_Search_Iteratif.png)
**Penjelasan:**
- Pencarian dimulai dengan dua penunjuk, `low` (awal) dan `high` (akhir), yang mencakup seluruh daftar.
- Di setiap iterasi, elemen tengah dihitung dengan `mid = (low + high) // 2`, lalu `productId` di posisi tersebut dibandingkan dengan `target_id`.
- Jika sama, indeks langsung dikembalikan. Jika productId tengah lebih kecil, pencarian dilanjutkan ke bagian kanan (`low = mid + 1`). Jika lebih besar, pencarian dilanjutkan ke bagian kiri (high = mid - 1).
- Setiap langkah membuang setengah rentang pencarian. Jika rentang habis (`low > high`), produk tidak ada dan fungsi mengembalikan `-1`.
- Karena pengulangan memakai `while`, tidak ada pemanggilan fungsi berulang, dan penggunaan memori tetap (konstan).

### 4.2 Versi Rekursif
![Code Rekursif](screenshots/Binary_Search_Rekursif.png)
**Penjelasan:**
- Algoritmanya sama dengan versi iteratif, tetapi pengulangan diganti dengan pemanggilan fungsi itu sendiri dengan rentang kiri dan kanan yang lebih kecil.
- **Base case** (kasus berhenti) ada dua:
  - `id_tengah == target_id`: produk ditemukan, indeks tengah dikembalikan.
  - `kiri > kanan:` rentang kosong, produk tidak ditemukan, dan `-1` dikembalikan.
- Recursive case (kasus rekursi): jika `id_tengah < target_id`, fungsi dipanggil untuk bagian kanan (`tengah + 1`). Jika tidak, fungsi dipanggil untuk bagian kiri (`tengah - 1`).
- Setiap pemanggilan menyimpan data di call stack, sehingga kedalaman rekursi sekitar log₂(n). Ini menjadi bahan untuk analisis memori di bagian 9.

### 4.3 Alasan Pemilihan
- Binary search hanya bisa dipakai jika data terurut. Katalog sudah diurutkan naik berdasarkan `productId` lewat `generator.py`, sehingga syarat ini terpenuhi.
- Katalog bisa mencapai 1.000.000 entri. Pencarian linear membutuhkan rata-rata sekitar n/2 perbandingan, sedangkan binary search hanya sekitar log₂(n), atau kurang lebih 20 perbandingan untuk n = 1.000.000.
- Dengan dua versi, perbandingan cara implementasi (perulangan vs rekursi) dapat dilakukan tanpa mengubah logika pencariannya, sehingga perbandingan running time menjadi adil.
- Kedua versi menghasilkan output yang sama, dan `benchmark.py` sudah memverifikasi hal ini.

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
![Hasil pengukuran4](screenshots/WhatsApp%20Image%202026-12-11%20at%2019.23.59(Gathan).jpeg)

## 7. Grafik Perbandingan Running Time
![Grafik running time](screenshots/WhatsApp%20Image%202026-12-11%20at%2019.23.59(Gathan).jpeg)

| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) |
|---|---|---|
| 1000 | 0.000577 | 0.000773 |
| 5000 | 0.000766 | 0.001084 |
| 10000 | 0.000779 | 0.001086 |
| 50000 | 0.001113 | 0.001459 |
| 100000 | 0.001224 | 0.001222 |
| 500000 | 0.001195 | 0.001461 |
| 1000000 | 0.001214 | 0.001659 |

Waktu diukur menggunakan `time.perf_counter()` di Python. Setiap ukuran n diulang 2.000 kali, lalu hasilnya dirata-rata. Yang diukur hanya proses pencarian (algoritma), bukan proses menampilkan hasil. Kondisi yang diuji adalah worst case, yaitu ID yang dicari tidak ada di katalog. Data dan target yang sama dipakai untuk kedua versi.

## 8. Tabel Kelas Kompleksitas
| Versi | Relasi / Hitungan | Best case | Worst case | Average case | Kelas |
|---|---|---|---|---|---|
| Iteratif | T(n) = log₂(n) + 1 | O(1) | O(log n) | O(log n) | O(log n) |
| Rekursif | T(n) = T(n/2) + c | O(1) | O(log n) | O(log n) | O(log n) |

**Versi Iteratif**
Setiap perulangan membagi rentang pencarian menjadi dua, sehingga jumlah perulangan maksimal adalah log₂(n) + 1.
- Best case: data yang dicari berada di posisi tengah pada perulangan pertama, sehingga T(n) = 1 dan kelasnya O(1).
- Worst case: rentang dibagi dua terus-menerus sampai habis, sehingga T(n) = log₂(n) + 1 dan kelasnya O(log n).
- Average case: jumlah perulangan rata-rata sebanding dengan log₂(n), sehingga kelasnya O(log n).
Perhitungan dilakukan dengan aturan penjumlahan. Setiap perulangan memiliki biaya konstan, lalu dikalikan dengan jumlah perulangan, yaitu log₂(n).

**Versi Rekursif**
Setiap pemanggilan fungsi memproses separuh rentang data dan memanggil dirinya sendiri dengan ukuran setengahnya. Hubungan biayanya dapat dinyatakan dengan rekurensi:
T(n) = T(n/2) + c
dengan c adalah biaya konstan untuk satu pemanggilan.
- Best case: data ditemukan pada pemanggilan pertama, sehingga T(n) = c dan kelasnya O(1).
- Worst case: T(n) = T(n/2) + c, sehingga kelasnya O(log n).
- Average case: kelasnya O(log n).
Pembuktian worst case dilakukan dengan metode substitusi:
1. T(n) = T(n/2) + c
2. T(n) = T(n/4) + 2c
3. T(n) = T(n/8) + 3c
4. Setelah k langkah: T(n) = T(n/2ᵏ) + k·c
5. Rentang habis ketika n/2ᵏ = 1, yaitu saat k = log₂(n). Maka T(n) = T(1) + c·log₂(n), sehingga T(n) = O(log n).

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
