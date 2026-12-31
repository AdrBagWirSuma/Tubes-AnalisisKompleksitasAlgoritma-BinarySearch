# Pencarian Listing Properti New York City Airbnb Berdasarkan ID Menggunakan Linear Search (Iteratif) dan Binary Search (Rekursif)

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas `SS1SE-08-REG-01`
> Nomor Studi Kasus: **41** · Bahasa/Platform: HTML, CSS, JavaScript (ES Module, berjalan lokal di `localhost`)

---

## 1. Judul

**"Fitur Pencarian Listing (aplikasi sewa properti)"**

---

## 2. Nama Anggota

| NIM | Nama Lengkap |
| :--- | :--- |
| 108082500026 | ADRIYAN BAGAS WIRAHADI KUSUMA |
| 108082500006 | MUHAMMAD AZIS NABHANI |
| 108082500029 | MUHAMMAD GATHAN SABIAN SAILI |
| 108082500017 | MARIO FABIO JUAN PANYU |

---

## 3. Deskripsi Studi Kasus Permasalahan

### User Story
> *"Sebagai admin platform sewa properti, saya ingin mencari listing berdasarkan `id` dari 48.895 listing, sehingga saya bisa cepat memverifikasi data listing saat ada laporan/pertanyaan pengguna."*

### Latar Belakang
Pada platform sewa properti berskala besar seperti Airbnb, admin operasional sering menerima laporan atau pertanyaan pengguna yang merujuk pada kode unik listing (`id`). Memeriksa data secara manual atau dengan metode pencarian yang kurang tepat akan menjadi lambat seiring bertambahnya jumlah listing.

Proyek ini membangun aplikasi web sederhana untuk mencari listing berdasarkan `id` dengan dua pilihan algoritma — **Linear Search (iteratif)** dan **Binary Search (rekursif)** — yang dibungkus dalam satu kontrak antarmuka bersama menggunakan **Strategy Pattern**, sekaligus membandingkan jumlah langkah/perbandingan dan *running time* kedua algoritma pada berbagai ukuran data.

### Dataset yang Digunakan
- **Sumber Dataset:** New York City Airbnb Open Data (`src/Data/AB_NYC_2019.csv`), diadaptasi dari Kaggle.
- **Jumlah Data:** **48.895 baris listing** dengan **48.895 `id` unik** (tanpa duplikasi `id`).
- **Rentang Nilai `id`:** `2539` hingga `36487245`.
- **Kondisi Urutan Data Mentah:** Nilai `id` pada file `AB_NYC_2019.csv` kebetulan sudah tersusun menaik (*ascending*), namun aplikasi **tetap** melakukan pengurutan eksplisit secara mandiri (tanpa `Array.sort()`) sebelum menjalankan Binary Search agar kebenaran algoritma tidak bergantung pada asumsi urutan file mentah maupun saat dilakukan sampling acak.
- **Kolom yang Dipakai (dari total 16 kolom dataset):**
  - `id` *(numerik, unik)* — kunci utama pencarian.
  - `neighbourhood` *(string, 221 wilayah unik)* — kolom pendukung lokasi lingkungan listing.
  - `room_type` *(string: `Entire home/apt`, `Private room`, `Shared room`)* — kolom pendukung tipe kamar.
- **Contoh Data Aktual:**

| Posisi di CSV | `id` | `neighbourhood` | `room_type` |
| :--- | :---: | :--- | :--- |
| Awal (indeks `0`) | `2539` | Kensington | Private room |
| Tengah (indeks `24447`) | `19677284` | Williamsburg | Private room |
| Akhir (indeks `48894`) | `36487245` | Hell's Kitchen | Private room |

### Kebutuhan Fitur & Kontrak Input–Output
- Memuat dataset `AB_NYC_2019.csv` dan mengekstrak minimal kolom `id`, `neighbourhood`, dan `room_type`.
- Menyediakan fitur pencarian listing berdasarkan `id` dengan pilihan mode algoritma (dropdown/toggle: Linear Search atau Binary Search).
- Menampilkan hasil pencarian beserta **jumlah langkah/perbandingan** setiap kali pencarian dijalankan.
- Mengakses kedua algoritma melalui satu kontrak/interface bersama (**Strategy Pattern**) sehingga keduanya dapat saling ditukar tanpa mengubah kode pemanggil.
- **Input:** Array objek listing berukuran `n` (di mana `id` bertipe numerik) dan `targetId` bertipe numerik.
- **Output:** Objek `{ index, steps }` — `index` bernilai posisi listing di array (`-1` bila tidak ditemukan) dan `steps` berisi jumlah langkah/perbandingan. Detail listing (`id`, `neighbourhood`, `room_type`) diambil dari `dataTerurut[index]` pada `app.js`.

---

## 4. Deskripsi Dua Algoritma dan Relevansinya

Kedua algoritma diimplementasikan sendiri menggunakan JavaScript murni (**dilarang** menggunakan fungsi pencarian/pengurutan bawaan seperti `Array.sort()`, `indexOf()`, `find()`, dan sebagainya).

### 4.1 Linear Search (Iteratif) — `src/Algoritma/linearSearch.js`
- Menelusuri elemen dataset satu per satu secara berurutan dari indeks `0` hingga `n - 1` menggunakan perulangan (`for`).
- Di setiap iterasi, penghitung langkah/perbandingan bertambah `1`, lalu `data[i].id` dibandingkan dengan `targetId`.
- Jika cocok, pencarian langsung berhenti dan mengembalikan indeks/data listing beserta jumlah perbandingan.
- Jika seluruh elemen telah diperiksa tanpa kecocokan, fungsi mengembalikan `-1` (tidak ditemukan) dengan total perbandingan sebanyak `n`.
- **Karakteristik:** Tidak mensyaratkan data dalam keadaan terurut dan hanya menggunakan memori tambahan konstan (`O(1)`).

### 4.2 Binary Search (Rekursif) — `src/Algoritma/binarySearch.js`
- Mensyaratkan data **sudah terurut menaik** berdasarkan `id`. Pengurutan dilakukan secara mandiri menggunakan **Merge Sort manual** (tanpa `Array.sort()`).
- Pencarian bekerja secara *divide and conquer* dengan memanggil dirinya sendiri pada setengah rentang yang tersisa (`kiri` hingga `kanan`):
  - **Base case:**
    1. Jika `kiri > kanan`, rentang pencarian habis → kembalikan `-1` (listing tidak ditemukan).
    2. Jika `records[tengah].id === targetId`, data ditemukan → kembalikan indeks `tengah`.
  - **Recursive case:**
    - Hitung `tengah = Math.floor((kiri + kanan) / 2)` dan tambah penghitung langkah `1`.
    - Jika `records[tengah].id < targetId`, lanjutkan pencarian rekursif pada paruh kanan (`tengah + 1` s.d. `kanan`).
    - Jika `records[tengah].id > targetId`, lanjutkan pencarian rekursif pada paruh kiri (`kiri` s.d. `tengah - 1`).
- **Karakteristik:** Setiap langkah membuang setengah sisa data, namun setiap pemanggilan rekursif memakan *call stack* sedalam sekitar `log₂(n)`.

### 4.3 Arsitektur Strategy Pattern — `src/Algoritma/searchStrategy.js`
Kedua algoritma mewarisi class dasar `SearchStrategy` sehingga `app.js` dan `benchmark.js` dapat memanggil keduanya melalui kontrak yang sama (`search(records, targetId)` → `{ index, steps }`). File `searchStrategy.js` juga menyediakan `SearchContext` (`setStrategy()`, `getStrategyName()`, `execute()`) sebagai pembungkus pemanggil yang dapat digunakan ulang. Pada `app.js`, instansiasi disimpan dalam objek `strategies` (`new LinearSearch()` dan `new BinarySearch()`) lalu dipanggil secara polimorfik berdasarkan pilihan dropdown pengguna.

```mermaid
flowchart TD
    UI["app.js & benchmark.js (Pemanggil)"] --> BASE["SearchStrategy / SearchContext (searchStrategy.js)"]
    BASE --> LS["LinearSearch (linearSearch.js)"]
    BASE --> BS["BinarySearch (binarySearch.js)"]
```

### 4.4 Relevansi terhadap Studi Kasus
- Admin perlu memverifikasi listing berdasarkan `id` dari **48.895** entri data. Pada dataset sebesar ini, Linear Search rata-rata memerlukan sekitar **24.448** perbandingan (maksimal **48.895**), sedangkan Binary Search hanya memerlukan sekitar **16** perbandingan (`⌈log₂(48.895)⌉`).
- Sebaliknya, pada kondisi data kecil, pencarian yang sangat jarang, atau data yang belum terurut dan hanya dicari satu kali, Linear Search tetap relevan karena sederhana, bebas biaya sorting di awal, dan tidak menggunakan *call stack* rekursif.
- Membandingkan keduanya dalam satu aplikasi memberikan gambaran nyata kapan algoritma sederhana sudah memadai dan kapan investasi pengurutan di awal untuk Binary Search mulai menguntungkan.

---

## 5. Cara Menjalankan Aplikasi

Karena aplikasi menggunakan **ES Module** (`import`/`export`) dan membaca file `AB_NYC_2019.csv` menggunakan `fetch()`, aplikasi **harus dijalankan melalui server lokal (`localhost`)** — bukan dengan membuka `index.html` langsung melalui protokol `file://`.

### Prasyarat
- Web browser modern (Chrome, Edge, Firefox, atau lainnya) dengan koneksi internet untuk memuat Chart.js 4.4.1 dan font Inter dari CDN.
- **VS Code** dengan ekstensi **Live Server**, *atau* Python 3 (untuk server HTTP lokal bawaan).

### Langkah Instalasi & Menjalankan Secara Lokal
1. **Clone repositori:**
   ```bash
   git clone https://github.com/AdrBagWirSuma/Tubes-AnalisisKompleksitasAlgoritma-BinarySearch.git
   cd Tubes-AnalisisKompleksitasAlgoritma-BinarySearch
   ```

2. **Pastikan struktur folder proyek lengkap:**
   ```text
   .
   ├── README.md
   ├── screenshots/
   │   ├── app-linear-search.png
   │   ├── app-binary-search.png
   │   └── grafik-running-time.png
   └── src/
       ├── index.html
       ├── Style.css
       ├── app.js
       ├── benchmark.js
       ├── Algoritma/
       │   ├── searchStrategy.js
       │   ├── linearSearch.js
       │   └── binarySearch.js
       └── Data/
           └── AB_NYC_2019.csv
   ```

3. **Jalankan melalui salah satu cara berikut:**
   - **Cara 1 — VS Code Live Server (disarankan):**
     Buka folder proyek di VS Code → klik kanan `src/index.html` → pilih **Open with Live Server**.
   - **Cara 2 — Server lokal Python (alternatif):**
     ```bash
     cd src
     python -m http.server 8000
     ```
     Lalu buka `http://localhost:8000` di browser.

4. **Menggunakan aplikasi:**
   - Tunggu hingga status menampilkan **"Dataset siap: 48.895 listing terurut berdasarkan id."** (dataset dimuat dan diurutkan dengan `mergeSortById`).
   - Pada bagian **1. Cari Listing**, masukkan `id` listing (tersedia *autocomplete* saran ID dan riwayat 5 pencarian terakhir), pilih **Mode Algoritma** (`Linear Search (Iteratif)` atau `Binary Search (Rekursif)`), lalu klik **Cari Listing**.
   - Lihat ringkasan riwayat hasil (hingga 10 pencarian terakhir) dan kotak **Detail listing** pada bagian **2. Hasil Pencarian**.
   - Pada bagian **3. Grafik Running Time**, klik **Jalankan Benchmark** untuk menjalankan uji otomatis `n = 100, 200, 400, 600, 800, 1.000` (2.000 ulangan per ukuran) dan menampilkan grafik garis interaktif.

---

## 6. Screenshot Aplikasi yang Sedang Berjalan

### 6.1 Mode Linear Search (Iteratif)
![Tampilan Aplikasi — Linear Search](screenshots/app-linear-search.png)

- **Penjelasan:** Pencarian listing dengan `id = 36487245` (indeks terakhir `48894`, *Hell's Kitchen*, *Private room*) menggunakan mode **Linear Search (Iteratif)**. Karena target berada di posisi paling akhir dari 48.895 listing, algoritma harus memeriksa seluruh elemen satu per satu dan mencatat **48.895 langkah** dengan waktu eksekusi **1,200000 ms**.

### 6.2 Mode Binary Search (Rekursif)
![Tampilan Aplikasi — Binary Search](screenshots/app-binary-search.png)

- **Penjelasan:** Pencarian `id = 36487245` yang sama menggunakan mode **Binary Search (Rekursif)**. Listing ditemukan di indeks `48894` hanya dalam **16 langkah** (`0,100000 ms`), sesuai batas atas `⌊log₂(48.895)⌋ + 1 = 16`. Tabel riwayat menampilkan perbandingan langsung kedua mode secara berdampingan: **16 langkah** vs **48.895 langkah** (sekitar **3.056× lebih sedikit perbandingan**).

---

## 7. Grafik Perbandingan Running Time

![Grafik Running Time vs Ukuran Data](screenshots/grafik-running-time.png)

### Metodologi Pengukuran
- Pengukuran waktu menggunakan `performance.now()` di JavaScript pada browser Google Chrome (headless).
- Waktu yang dicatat **hanya** proses eksekusi algoritma pencarian (*search*), tidak termasuk waktu memuat file CSV, proses *sorting* awal (`mergeSortById`), maupun render tampilan/grafik.
- Setiap sesi pengukuran diawali 1 kali pemanasan (*warm-up*) di luar timer agar kompilasi awal JIT engine tidak memengaruhi hasil.
- Data uji diambil secara merata (*uniform stride sampling*) dari dataset asli terurut `src/Data/AB_NYC_2019.csv` menggunakan fungsi `ambilSampel()` sehingga hasil sampel tetap terurut naik untuk Binary Search.
- Ukuran masukan mencakup 6 variasi: `n = 100, 200, 400, 600, 800, 1.000`.
- Setiap kombinasi `(algoritma, ukuran n, skenario)` diulang **2.000 kali** lalu dirata-rata; skenario *average case* memakai generator acak deterministik `mulberry32` dengan `SEED = 41` (`SEED + n` per ukuran) agar hasil dapat direproduksi.

### Tabel Hasil Pengujian Running Time (Rata-rata per Pencarian, ms)

| `n` (Ukuran Data) | Linear — Best (ms) | Linear — Average (ms) | Linear — Worst (ms) | Binary — Best (ms) | Binary — Average (ms) | Binary — Worst (ms) |
| ---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 100 | 0,00035 | 0,00110 | 0,00180 | 0,00030 | 0,00030 | 0,00015 |
| 200 | 0,00000 | 0,00105 | 0,00210 | 0,00005 | 0,00015 | 0,00015 |
| 400 | 0,00000 | 0,00135 | 0,00295 | 0,00000 | 0,00020 | 0,00005 |
| 600 | 0,00005 | 0,00280 | 0,00550 | 0,00000 | 0,00025 | 0,00010 |
| 800 | 0,00000 | 0,00270 | 0,00535 | 0,00005 | 0,00025 | 0,00010 |
| 1.000 | 0,00000 | 0,00330 | 0,00840 | 0,00005 | 0,00020 | 0,00015 |

### Tabel Rata-rata Jumlah Langkah / Perbandingan

| `n` (Ukuran Data) | Linear — Best | Linear — Average | Linear — Worst | Binary — Best | Binary — Average | Binary — Worst |
| ---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 100 | 1 | 50,47 | 100 | 1 | 5,80 | 7 |
| 200 | 1 | 98,24 | 200 | 1 | 6,78 | 8 |
| 400 | 1 | 202,07 | 400 | 1 | 7,74 | 9 |
| 600 | 1 | 291,26 | 600 | 1 | 8,30 | 10 |
| 800 | 1 | 401,46 | 800 | 1 | 8,74 | 10 |
| 1.000 | 1 | 497,99 | 1.000 | 1 | 9,00 | 10 |

---

## 8. Tabel Kelas Kompleksitas

| Algoritma / Proses | Relasi / Hitungan `T(n)` | Best Case | Average Case | Worst Case | Kompleksitas Ruang | Syarat Data Terurut? |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Linear Search (Iteratif)** | `T(n) = n` (worst), `(n + 1)/2` (avg) | `O(1)` | `O(n)` | `O(n)` | `O(1)` | Tidak |
| **Binary Search (Rekursif)** | `T(n) = T(n/2) + c` | `O(1)` | `O(log n)` | `O(log n)` | `O(log n)` *(call stack)* | Ya |
| *Merge Sort Manual (preprocessing Binary Search)* | `T(n) = 2T(n/2) + n` | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | — |

### Penurunan Kompleksitas Linear Search (Iteratif)
- **Best case:** Target berada di indeks pertama (`i = 0`), sehingga hanya terjadi `1` perbandingan → `T(n) = 1`, kelas **`O(1)`**.
- **Average case:** Jika target ada di dalam array dengan peluang seragam di tiap indeks, rata-rata jumlah perbandingan adalah `(1 + 2 + ... + n) / n = (n + 1) / 2` → kelas **`O(n)`**.
- **Worst case:** Target berada di indeks terakhir (`n - 1`) atau tidak terdapat dalam dataset, sehingga seluruh elemen diperiksa → `T(n) = n`, kelas **`O(n)`**.
- **Kompleksitas ruang:** Hanya memakai beberapa variabel penunjuk dan penghitung (tanpa struktur data tambahan atau *call stack*) → **`O(1)`**.

### Penurunan Kompleksitas Binary Search (Rekursif)
Setiap pemanggilan fungsi membandingkan elemen tengah lalu memanggil dirinya sendiri pada setengah rentang data:
```text
T(n) = T(n/2) + c     (c = biaya konstan untuk 1 pemanggilan & perbandingan)
```
- **Best case:** Target tepat berada di elemen tengah pada pemanggilan pertama → `T(n) = c`, kelas **`O(1)`**.
- **Worst case (metode substitusi):**
  1. `T(n) = T(n/2) + c`
  2. `T(n) = T(n/4) + 2c`
  3. `T(n) = T(n/8) + 3c`
  4. Setelah `k` langkah: `T(n) = T(n / 2ᵏ) + k·c`
  5. Rekursi berhenti saat `n / 2ᵏ = 1`, yaitu `k = log₂(n)`
  6. Maka `T(n) = T(1) + c·log₂(n)` → kelas **`O(log n)`** (maksimal `⌊log₂(n)⌋ + 1` perbandingan).
- **Average case:** Rata-rata kedalaman posisi elemen dalam pohon keputusan biner sebanding dengan `log₂(n)` → kelas **`O(log n)`**.
- **Kompleksitas ruang:** Setiap pemanggilan rekursif menambah satu *frame* pada *call stack* hingga kedalaman `O(log n)` → **`O(log n)`**.

---

## 9. Analisis Perbandingan Kedua Algoritma

### 9.1 Definisi dan Alasan Pemilihan Skenario Uji

| Skenario | Linear Search (Iteratif) | Binary Search (Rekursif) | Alasan Pemilihan |
| :--- | :--- | :--- | :--- |
| **Best Case** | `targetId = sampel[0].id` (indeks pertama) | `targetId = sampel[⌊(n - 1)/2⌋].id` (indeks tengah pertama) | Keduanya menemukan data tepat pada perbandingan ke-1 (`O(1)`), sehingga menunjukkan batas bawah terbaik masing-masing algoritma. |
| **Average Case** | `2.000` target `id` acak dari sampel (`mulberry32`, `SEED = 41 + n`) | `2.000` target `id` acak dari sampel (`mulberry32`, `SEED = 41 + n`) | Merepresentasikan pola permintaan admin yang realistis ketika `id` yang dilaporkan pengguna berada di posisi acak, sekaligus bersifat deterministik sehingga hasil uji dapat diulang. |
| **Worst Case** | `targetId = sampel[n - 1].id + 1` (tidak ada di dataset) | `targetId = sampel[n - 1].id + 1` (tidak ada di dataset) | Memaksa kedua algoritma menelusuri batas maksimum langkahnya (`n` untuk Linear, `⌊log₂(n)⌋ + 1` untuk Binary) tanpa *early exit*. |

### 9.2 Kesesuaian Hasil Empiris dengan Teori

- **Tren kurva Linear Search (`O(n)`):** Kurva *worst case* (garis biru titik-titik) naik jelas mengikuti pertumbuhan `n`, dari **0,00180 ms** pada `n = 100` menjadi **0,00840 ms** pada `n = 1.000` (sekitar `4,7×` lebih lama saat `n` membesar `10×`). Kurva *average case* (garis biru putus-putus) juga meningkat konsisten dari **0,00110 ms** menjadi **0,00330 ms**, berada di sekitar setengah waktu *worst case*. Sementara itu, *best case* tetap mendekati `0 ms` karena berhenti di indeks ke-0 (`O(1)`).
- **Tren kurva Binary Search (`O(log n)`):** Ketiga kurva Binary Search (garis oranye) tampak mendatar di bagian bawah grafik sepanjang `n = 100` hingga `n = 1.000`. Waktu *worst case* hanya berkisar **0,00005–0,00015 ms** dan *average case* berkisar **0,00015–0,00030 ms**. Pada `n = 1.000`, Binary Search tercatat **56× lebih cepat** pada *worst case* (`0,00015 ms` vs `0,00840 ms`) dan **16,5× lebih cepat** pada *average case* (`0,00020 ms` vs `0,00330 ms`).
- **Perbandingan pada `n` kecil & overhead rekursi:** Pada `n = 100`, selisih waktu *best case* hampir tidak terlihat (`0,00035 ms` pada Linear vs `0,00030 ms` pada Binary) karena keduanya hanya melakukan 1 langkah; di sini *overhead* pemanggilan fungsi rekursif maupun eksekusi loop sangat kecil sehingga berada di kisaran batas resolusi timer. Begitu `n` naik dan lebih dari satu langkah dibutuhkan, penghematan jumlah perbandingan pada Binary Search langsung mengalahkan *overhead* rekursinya.
- **Perbandingan jumlah langkah aktual vs teori (`n` vs `log₂(n)`):** Jumlah langkah bersifat deterministik dan cocok persis dengan teori:
  - Linear *worst case* selalu tepat `n` (`100` s.d. `1.000`), dan Linear *average case* mendekati `(n + 1)/2` (`50,47` vs `50,5` di `n = 100`; `497,99` vs `500,5` di `n = 1.000`).
  - Binary *worst case* selalu tepat `⌊log₂(n)⌋ + 1` (`7` di `n = 100`, `8` di `n = 200`, `9` di `n = 400`, `10` di `n = 600–1.000`), dan *average case* tumbuh logaritmik dari `5,80` hingga `9,00` langkah.
  - Pada dataset penuh (`n = 48.895`, `id = 36487245`), Linear membutuhkan **48.895 langkah** (`1,200000 ms`) sedangkan Binary hanya **16 langkah** (`0,100000 ms`).
- **Fluktuasi pengukuran:** Nilai `0,00000 ms` serta sedikit penurunan lokal (mis. Linear *worst case* dari `0,00550 ms` pada `n = 600` menjadi `0,00535 ms` pada `n = 800`, dan Binary *best case* sedikit lebih tinggi di `n = 100`) merupakan efek wajar dari pembatasan resolusi timer `performance.now()` di browser (~`0,1 ms`, sehingga setelah dibagi `2.000` ulangan menghasilkan kelipatan `0,00005 ms`), *background scheduling* OS, serta optimasi dinamis mesin JavaScript (V8 JIT). Meski terdapat riak kecil, tren keseluruhan tetap tegas mengikuti teori **`O(n)`** vs **`O(log n)`**.

### 9.3 Mini ADR (Architecture Decision Record)

- **Status:** Accepted
- **Konteks:** Platform sewa properti memiliki **48.895** listing Airbnb dengan `id` unik. Admin perlu mencari listing berdasarkan `id` melalui fitur yang mendukung **Linear Search** (tanpa syarat urutan) dan **Binary Search rekursif** (wajib data terurut menaik; diurutkan dengan Merge Sort manual berbiaya `O(n log n)`). Kita perlu menentukan kapan masing-masing algoritma tepat dipakai dengan memperhitungkan biaya *sorting* di awal.
- **Keputusan:**
  - **Gunakan Linear Search** apabila:
    - Data berukuran kecil (mis. `n` beberapa ratus) sehingga selisih waktu dengan Binary Search tidak terasa oleh pengguna.
    - Data **belum terurut** dan pencarian hanya dilakukan **sekali atau sangat jarang** (di bawah titik impas biaya *sorting*).
    - Data sangat sering berubah (insert/update/delete tanpa menjaga urutan) dan rasio pembacaan/pencarian rendah.
  - **Gunakan Binary Search** apabila:
    - Data **sudah terurut** berdasarkan `id` (misalnya diurutkan satu kali saat inisialisasi atau berasal dari sumber yang sudah terurut) — Binary Search langsung unggul pada pencarian pertama sekalipun.
    - Data berukuran besar (`n = 48.895` atau lebih) dan pencarian dilakukan **berulang kali** dalam satu sesi, sehingga biaya *sorting* awal teramortisasi.
- **Analisis Titik Impas (*Break-Even Point*) Biaya Sorting (Teoretis):**
  Misalkan terdapat `k` kali pencarian pada data mentah berukuran `n` yang belum terurut (dengan mengabaikan faktor konstanta implementasi):
  - Total biaya `k` Linear Search (worst case): `k · n`
  - Total biaya 1× Merge Sort + `k` Binary Search: `n · log₂(n) + k · log₂(n)`
  - Binary Search + *sorting* mulai lebih hemat ketika:
    ```text
    n · log₂(n) + k · log₂(n) < k · n
    k > (n · log₂(n)) / (n - log₂(n))
    ```
  - Untuk dataset ini (`n = 48.895`, `log₂(48.895) ≈ 15,58`):
    - Dibandingkan **worst case** Linear Search (`n` perbandingan/pencarian): `k > 15,58` → mulai menguntungkan sekitar **≥ 16 kali pencarian**.
    - Dibandingkan **average case** Linear Search (`n/2` perbandingan/pencarian): `k > (n · log₂(n)) / (n/2 - log₂(n)) ≈ 31,17` → mulai menguntungkan sekitar **≥ 32 kali pencarian**.
  - Secara empiris pada lingkungan uji Google Chrome, satu kali `mergeSortById()` pada seluruh **48.895** listing membutuhkan waktu sekitar **~9 ms**, sedangkan satu kali pencarian *worst case* pada dataset penuh memakan **~1,20 ms** (Linear) dibanding **~0,10 ms** (Binary). Dengan selisih sekitar **~1,10 ms** per pencarian, biaya *sorting* awal sudah impas setelah sekitar **~9 pencarian *worst case*** (lebih cepat dari rasio perbandingan murni karena *tight loop* Merge Sort sangat dioptimasi oleh V8 dan Linear Search melakukan konversi `Number()` di tiap iterasi).
- **Konsekuensi & Trade-off:**
  - Memilih Binary Search membutuhkan prasyarat urutan data dan ruang tambahan *call stack* `O(log n)` (serta `O(n)` ruang sementara saat Merge Sort berjalan).
  - Pada praktik aplikasi web produksi dengan dataset yang sangat sering diperbarui, struktur data terindeks (mis. *hash map* / indeks basis data B-Tree) lebih ideal; namun untuk ruang lingkup analisis algoritma pencarian, **Strategy Pattern** memungkinkan pergantian antara Linear Search dan Binary Search dilakukan secara fleksibel sesuai kebutuhan ukuran data dan frekuensi pencarian.

---

## 10. Referensi

1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed. Pearson.
2. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. *Introduction to Algorithms*, 4th ed. MIT Press.
3. Neapolitan, R. *Foundations of Algorithms*, 5th ed. Jones & Bartlett Learning.
4. Dgomonov (Kaggle). *New York City Airbnb Open Data (`AB_NYC_2019.csv`)*. Tersedia di: https://www.kaggle.com/datasets/dgomonov/new-york-city-airbnb-open-data
5. MDN Web Docs. *Performance: `now()` method*. Tersedia di: https://developer.mozilla.org/en-US/docs/Web/API/Performance/now
6. MDN Web Docs. *JavaScript modules (ES Modules)*. Tersedia di: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
7. Gamma, E., Helm, R., Johnson, R., & Vlissides, J. *Design Patterns: Elements of Reusable Object-Oriented Software* (Strategy Pattern). Addison-Wesley.
8. Chart.js (v4.4.1). *Open source HTML5 Charts for your website*. Tersedia di: https://www.chartjs.org/
