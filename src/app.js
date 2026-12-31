// app.js
// Penghubung UI (Anggota 4): membaca CSV, mengurutkan data, memanggil strategi pencarian,
// menampilkan hasil di tabel, dan menggambar grafik benchmark.
//
// Wajib dijalankan lewat localhost (misalnya Live Server), karena fetch() tidak bisa
// membaca file CSV saat halaman dibuka langsung dari file.

import { LinearSearch } from './Algoritma/linearSearch.js';
import { BinarySearch, mergeSortById } from './Algoritma/binarySearch.js';
import { UKURAN_N, SKENARIO, jalankanBenchmark } from './benchmark.js';

const DATA_PATH = 'Data/AB_NYC_2019.csv';
const MAKS_RIWAYAT = 10;

const LABEL_SKENARIO = { best: 'Best case', average: 'Average case', worst: 'Worst case' };
const WARNA = { linear: '#2563eb', binary: '#f59e0b' };
const GAYA_GARIS = { best: [], average: [8, 4], worst: [2, 3] };

// Kedua algoritma sudah mewarisi SearchStrategy, jadi cukup dibuat instance-nya.
const strategies = {
  linear: new LinearSearch(),
  binary: new BinarySearch(),
};

const el = {
  form: document.getElementById('form-cari'),
  inputId: document.getElementById('input-id'),
  mode: document.getElementById('mode-algoritma'),
  btnCari: document.getElementById('btn-cari'),
  status: document.getElementById('status'),
  tbody: document.getElementById('tabel-body'),
  detail: document.getElementById('detail-listing'),
  btnBenchmark: document.getElementById('btn-benchmark'),
  statusBenchmark: document.getElementById('status-benchmark'),
  canvas: document.getElementById('grafik'),
};

let dataTerurut = [];
let chart = null;

function setStatus(elemen, teks, kelas = '') {
  elemen.textContent = teks;
  elemen.className = 'status' + (kelas ? ' ' + kelas : '');
}

// Parser CSV yang menangani tanda kutip dan koma/baris baru di dalam kutip.
// Dataset Airbnb memakai kutip pada kolom nama listing, jadi ini perlu.
function parseCSV(teks) {
  const baris = [];
  let baru = [];
  let cur = '';
  let dalamKutip = false;

  for (let i = 0; i < teks.length; i++) {
    const c = teks[i];
    if (c === '"') {
      if (dalamKutip && teks[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        dalamKutip = !dalamKutip;
      }
    } else if (c === ',' && !dalamKutip) {
      baru.push(cur);
      cur = '';
    } else if ((c === '\n' || c === '\r') && !dalamKutip) {
      if (c === '\r' && teks[i + 1] === '\n') i++;
      baru.push(cur);
      baris.push(baru);
      baru = [];
      cur = '';
    } else {
      cur += c;
    }
  }
  if (cur.length || baru.length) {
    baru.push(cur);
    baris.push(baru);
  }
  return baris;
}

// Ubah teks CSV menjadi daftar listing dengan kolom id, neighbourhood, room_type.
function bacaRecords(teks) {
  const baris = parseCSV(teks);
  const header = baris[0].map((h) => h.trim());
  const iId = header.indexOf('id');
  const iNb = header.indexOf('neighbourhood');
  const iRt = header.indexOf('room_type');

  if (iId < 0 || iNb < 0 || iRt < 0) {
    throw new Error('Kolom id, neighbourhood, atau room_type tidak ditemukan di CSV');
  }

  const hasil = [];
  for (let r = 1; r < baris.length; r++) {
    const row = baris[r];
    if (row.length < 2) continue;
    const id = Number(row[iId]);
    if (row[iId] === '' || Number.isNaN(id)) continue;
    hasil.push({
      id,
      neighbourhood: row[iNb] || '-',
      room_type: row[iRt] || '-',
    });
  }
  return hasil;
}

async function muatData() {
  setStatus(el.status, 'Memuat dan mengurutkan dataset...');
  try {
    const res = await fetch(DATA_PATH);
    if (!res.ok) throw new Error('HTTP ' + res.status);

    const records = bacaRecords(await res.text());
    dataTerurut = mergeSortById(records);

    setStatus(
      el.status,
      `Dataset siap: ${dataTerurut.length.toLocaleString('id-ID')} listing terurut berdasarkan id.`,
      'sukses'
    );
    el.btnCari.disabled = false;
    el.btnBenchmark.disabled = false;
  } catch (err) {
    console.error(err);
    setStatus(
      el.status,
      'Gagal memuat dataset. Buka halaman lewat localhost (misalnya Live Server), bukan langsung dari file.',
      'gagal'
    );
  }
}

function tambahBarisHasil(namaAlgoritma, targetId, data, steps, waktuMs, ditemukan) {
  const kosong = el.tbody.querySelector('td.kosong');
  if (kosong) kosong.parentElement.remove();

  const tr = document.createElement('tr');
  const cells = [
    namaAlgoritma,
    String(targetId),
    ditemukan ? data.neighbourhood : '-',
    ditemukan ? data.room_type : '-',
    String(steps),
    waktuMs.toFixed(6),
  ];

  cells.forEach((teks, i) => {
    const td = document.createElement('td');
    td.textContent = teks;
    if (i === 1) td.className = ditemukan ? 'ditemukan' : 'tidak-ditemukan';
    tr.appendChild(td);
  });

  el.tbody.insertBefore(tr, el.tbody.firstChild);
  while (el.tbody.rows.length > MAKS_RIWAYAT) {
    el.tbody.deleteRow(el.tbody.rows.length - 1);
  }
}

function tampilkanDetail(data, index, steps, targetId) {
  el.detail.hidden = false;
  el.detail.replaceChildren();

  const judul = document.createElement('h3');
  judul.textContent = data
    ? `Detail listing ID ${targetId}`
    : `Listing ID ${targetId} tidak ditemukan`;
  el.detail.appendChild(judul);

  if (!data) return;

  const grid = document.createElement('div');
  grid.className = 'detail-grid';
  const items = [
    ['ID', data.id],
    ['Neighbourhood', data.neighbourhood],
    ['Room Type', data.room_type],
    ['Indeks di data terurut', index],
    ['Jumlah langkah', steps],
  ];
  for (const [label, nilai] of items) {
    const box = document.createElement('div');
    box.className = 'detail-item';
    const span = document.createElement('span');
    span.textContent = label;
    const strong = document.createElement('strong');
    strong.textContent = String(nilai);
    box.append(span, strong);
    grid.appendChild(box);
  }
  el.detail.appendChild(grid);
}

function onCari(e) {
  e.preventDefault();
  if (!dataTerurut.length) return;

  const teksId = el.inputId.value.trim();
  if (teksId === '') {
    setStatus(el.status, 'Masukkan ID listing terlebih dahulu.', 'gagal');
    return;
  }

  const targetId = Number(teksId);
  const kunci = el.mode.value;
  const strategi = strategies[kunci];

  // Waktu hanya mengukur proses pencarian.
  const t0 = performance.now();
  const { index, steps } = strategi.search(dataTerurut, targetId);
  const waktuMs = performance.now() - t0;

  const ditemukan = index !== -1;
  const data = ditemukan ? dataTerurut[index] : null;

  tambahBarisHasil(strategi.name, targetId, data, steps, waktuMs, ditemukan);
  if (data) catatRiwayat(data);
  tampilkanDetail(data, index, steps, targetId);

  if (ditemukan) {
    setStatus(el.status, `Listing ${targetId} ditemukan dengan ${steps} langkah.`, 'sukses');
  } else {
    setStatus(el.status, `Listing ${targetId} tidak ditemukan (${steps} langkah).`, 'gagal');
  }
}

function gambarGrafik(hasil) {
  const datasets = [];
  for (const kunci of Object.keys(strategies)) {
    for (const sk of SKENARIO) {
      datasets.push({
        label: `${strategies[kunci].name} - ${LABEL_SKENARIO[sk]}`,
        data: hasil.waktu[kunci][sk],
        borderColor: WARNA[kunci],
        backgroundColor: WARNA[kunci],
        borderDash: GAYA_GARIS[sk],
        tension: 0.25,
        pointRadius: 4,
      });
    }
  }

  if (chart) chart.destroy();
  chart = new Chart(el.canvas, {
    type: 'line',
    data: { labels: hasil.ukuran, datasets },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom' },
        title: { display: true, text: 'Running time vs ukuran data (n)' },
      },
      scales: {
        x: { title: { display: true, text: 'Ukuran data (n)' } },
        y: {
          title: { display: true, text: 'Waktu rata-rata per pencarian (ms)' },
          beginAtZero: true,
        },
      },
    },
  });
}

function onBenchmark() {
  if (!dataTerurut.length) return;

  el.btnBenchmark.disabled = true;
  setStatus(
    el.statusBenchmark,
    `Menjalankan benchmark untuk n = ${UKURAN_N.join(', ')}...`
  );

  // Beri jeda singkat agar status sempat tampil sebelum proses berat dimulai.
  setTimeout(() => {
    try {
      const hasil = jalankanBenchmark(strategies, dataTerurut);
      gambarGrafik(hasil);
      setStatus(
        el.statusBenchmark,
        `Benchmark selesai (${hasil.jumlahUlangan} ulangan per ukuran data).`,
        'sukses'
      );
    } catch (err) {
      console.error(err);
      setStatus(el.statusBenchmark, 'Benchmark gagal dijalankan. Cek console untuk detail.', 'gagal');
    } finally {
      el.btnBenchmark.disabled = false;
    }
  }, 50);
}


// ===== Saran pencarian (seperti autocomplete Google) =====
const MAKS_SARAN = 8;
const MAKS_RIWAYAT_CARI = 5;

const elSaran = document.getElementById('saran');
let riwayatCari = [];
let daftarItem = [];
let indeksAktif = -1;

// Ambil listing yang id-nya diawali prefix. Dibuat dengan perulangan biasa,
// tidak memakai fungsi pencarian bawaan.
function cariSaran(data, prefix, batas = MAKS_SARAN) {
  const hasil = [];
  if (prefix === '') return hasil;
  for (let i = 0; i < data.length && hasil.length < batas; i++) {
    if (String(data[i].id).startsWith(prefix)) {
      hasil.push(data[i]);
    }
  }
  return hasil;
}

function catatRiwayat(record) {
  riwayatCari = [record, ...riwayatCari.filter((r) => r.id !== record.id)].slice(0, MAKS_RIWAYAT_CARI);
}

function buatItemSaran(tipe, record) {
  const li = document.createElement('li');
  li.className = 'saran-item';
  li.setAttribute('role', 'option');

  const ikon = document.createElement('span');
  ikon.className = 'saran-ikon';
  ikon.textContent = tipe === 'riwayat' ? '🕘' : '🔍';

  const teks = document.createElement('span');
  teks.className = 'saran-teks';
  const judul = document.createElement('strong');
  judul.textContent = String(record.id);
  const detail = document.createElement('small');
  detail.textContent = `${record.neighbourhood} · ${record.room_type}`;
  teks.append(judul, detail);

  li.append(ikon, teks);
  return li;
}

function tambahLabel(teks) {
  const li = document.createElement('li');
  li.className = 'saran-label';
  li.textContent = teks;
  elSaran.appendChild(li);
}

function tampilkanSaran() {
  const teks = el.inputId.value.trim();
  elSaran.replaceChildren();
  daftarItem = [];
  indeksAktif = -1;

  if (teks === '') {
    if (riwayatCari.length === 0) {
      elSaran.hidden = true;
      return;
    }
    tambahLabel('Riwayat pencarian');
    for (const record of riwayatCari) {
      daftarItem.push({ record, li: buatItemSaran('riwayat', record) });
    }
  } else {
    const hasil = cariSaran(dataTerurut, teks);
    if (hasil.length === 0) {
      elSaran.hidden = true;
      return;
    }
    tambahLabel('Saran ID');
    for (const record of hasil) {
      daftarItem.push({ record, li: buatItemSaran('saran', record) });
    }
  }

  for (const item of daftarItem) elSaran.appendChild(item.li);
  elSaran.hidden = false;
}

function sembunyikanSaran() {
  elSaran.hidden = true;
  indeksAktif = -1;
}

function setAktif(indeks) {
  if (daftarItem.length === 0) return;
  if (indeksAktif >= 0) daftarItem[indeksAktif].li.classList.remove('aktif');
  indeksAktif = (indeks + daftarItem.length) % daftarItem.length;
  daftarItem[indeksAktif].li.classList.add('aktif');
  daftarItem[indeksAktif].li.scrollIntoView({ block: 'nearest' });
}

function pilihSaran(record) {
  el.inputId.value = record.id;
  sembunyikanSaran();
  el.form.requestSubmit();
}

function onKeyInput(e) {
  if (elSaran.hidden) {
    if (e.key === 'ArrowDown') tampilkanSaran();
    return;
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    setAktif(indeksAktif + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    setAktif(indeksAktif - 1);
  } else if (e.key === 'Enter' && indeksAktif >= 0) {
    e.preventDefault();
    pilihSaran(daftarItem[indeksAktif].record);
  } else if (e.key === 'Escape') {
    sembunyikanSaran();
  }
}

el.inputId.addEventListener('focus', tampilkanSaran);
el.inputId.addEventListener('input', tampilkanSaran);
el.inputId.addEventListener('keydown', onKeyInput);
el.inputId.addEventListener('blur', () => setTimeout(sembunyikanSaran, 150));

// mousedown dipakai (bukan click) agar pilihan tercatat sebelum input kehilangan fokus.
elSaran.addEventListener('mousedown', (e) => {
  const li = e.target.closest('.saran-item');
  if (!li) return;
  e.preventDefault();
  for (const item of daftarItem) {
    if (item.li === li) {
      pilihSaran(item.record);
      break;
    }
  }
});

el.form.addEventListener('submit', onCari);
el.btnBenchmark.addEventListener('click', onBenchmark);
el.btnCari.disabled = true;
el.btnBenchmark.disabled = true;
muatData();
