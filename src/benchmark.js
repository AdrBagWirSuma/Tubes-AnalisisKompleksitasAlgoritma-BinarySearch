// benchmark.js
// Uji running time Linear Search vs Binary Search (Anggota 4).
//
// Yang diukur HANYA proses pencarian (performance.now() di sekitar pemanggilan search),
// bukan load CSV, sorting awal, atau render tampilan.
//
// Skenario uji (ditentukan kelompok, alasannya ada di README):
//   - best    : target ditemukan di posisi pertama (linear) atau posisi tengah (binary),
//               yaitu posisi yang langsung dicek oleh masing-masing algoritma.
//   - average : target acak dari data yang ada (dengan seed tetap agar hasil bisa diulang).
//   - worst   : target tidak ada di katalog (nilai id terbesar + 1).

export const UKURAN_N = [100, 200, 400, 600, 800, 1000];
export const JUMLAH_ULANGAN = 2000;
export const SKENARIO = ['best', 'average', 'worst'];

const SEED = 41;

// Generator angka acak dengan seed (mulberry32), agar skenario average selalu sama setiap dijalankan.
function buatRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Ambil n data yang tersebar merata dari data yang sudah terurut.
// Hasilnya tetap terurut naik, sehingga aman untuk Binary Search.
export function ambilSampel(dataTerurut, n) {
  const sampel = new Array(n);
  const langkah = dataTerurut.length / n;
  for (let i = 0; i < n; i++) {
    sampel[i] = dataTerurut[Math.floor(i * langkah)];
  }
  return sampel;
}

// Susun daftar target yang akan dicari, sepanjang JUMLAH_ULANGAN.
// jenis: 'linear' atau 'binary' (posisi best case berbeda untuk tiap algoritma).
export function buatTarget(sampel, skenario, jenis) {
  const n = sampel.length;
  const targets = new Array(JUMLAH_ULANGAN);

  if (skenario === 'best') {
    const indeks = jenis === 'linear' ? 0 : Math.floor((n - 1) / 2);
    targets.fill(sampel[indeks].id);
  } else if (skenario === 'average') {
    const acak = buatRandom(SEED + n);
    for (let k = 0; k < JUMLAH_ULANGAN; k++) {
      targets[k] = sampel[Math.floor(acak() * n)].id;
    }
  } else {
    targets.fill(sampel[n - 1].id + 1);
  }

  return targets;
}

// Rata-rata waktu (ms) satu pencarian, dihitung dari seluruh target.
export function ukurRataRata(strategi, sampel, targets) {
  // Pemanasan agar JIT engine tidak ikut terhitung di pengukuran.
  strategi.search(sampel, targets[0]);

  const t0 = performance.now();
  for (let k = 0; k < targets.length; k++) {
    strategi.search(sampel, targets[k]);
  }
  const t1 = performance.now();

  return (t1 - t0) / targets.length;
}

// Rata-rata jumlah langkah/perbandingan (tidak diukur waktunya).
export function hitungRataLangkah(strategi, sampel, targets) {
  let total = 0;
  for (let k = 0; k < targets.length; k++) {
    total += strategi.search(sampel, targets[k]).steps;
  }
  return total / targets.length;
}

// Jalankan seluruh benchmark.
// strategies: objek { kunci: strategi }, misalnya { linear, binary }.
// dataTerurut: data yang sudah diurutkan berdasarkan id.
export function jalankanBenchmark(strategies, dataTerurut) {
  const waktu = {};
  const langkah = {};
  for (const kunci of Object.keys(strategies)) {
    waktu[kunci] = { best: [], average: [], worst: [] };
    langkah[kunci] = { best: [], average: [], worst: [] };
  }

  for (const n of UKURAN_N) {
    const sampel = ambilSampel(dataTerurut, n);

    for (const [kunci, strategi] of Object.entries(strategies)) {
      for (const sk of SKENARIO) {
        const targets = buatTarget(sampel, sk, kunci);
        waktu[kunci][sk].push(ukurRataRata(strategi, sampel, targets));
        langkah[kunci][sk].push(hitungRataLangkah(strategi, sampel, targets));
      }
    }
  }

  return {
    ukuran: [...UKURAN_N],
    waktu,
    langkah,
    jumlahUlangan: JUMLAH_ULANGAN,
  };
}
