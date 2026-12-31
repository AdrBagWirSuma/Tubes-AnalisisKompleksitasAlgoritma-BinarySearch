import { SearchStrategy } from './searchStrategy.js';

export class BinarySearch extends SearchStrategy {
  constructor() {
    super('Binary Search (rekursif)');
  }

  search(records, targetId) {
    const counter = { steps: 0 };
    const index = cariRekursif(records, targetId, 0, records.length - 1, counter);
    return { index, steps: counter.steps };
  }
}

function cariRekursif(records, targetId, kiri, kanan, counter) {
  if (kiri > kanan) {
    return -1; 
  }
  const tengah = Math.floor((kiri + kanan) / 2);
  counter.steps++;
  const idTengah = records[tengah].id;

  if (idTengah === targetId) {
    return tengah;
  }
  if (idTengah < targetId) {
    return cariRekursif(records, targetId, tengah + 1, kanan, counter);
  }
  return cariRekursif(records, targetId, kiri, tengah - 1, counter);
}


export function mergeSortById(records) {
  if (records.length <= 1) {
    return records.slice();
  }
  const tengah = Math.floor(records.length / 2);
  const kiri = mergeSortById(records.slice(0, tengah));
  const kanan = mergeSortById(records.slice(tengah));
  return gabung(kiri, kanan);
}

function gabung(kiri, kanan) {
  const hasil = new Array(kiri.length + kanan.length);
  let i = 0;
  let j = 0;
  let k = 0;
  while (i < kiri.length && j < kanan.length) {
    if (kiri[i].id <= kanan[j].id) {
      hasil[k++] = kiri[i++];
    } else {
      hasil[k++] = kanan[j++];
    }
  }
  while (i < kiri.length) hasil[k++] = kiri[i++];
  while (j < kanan.length) hasil[k++] = kanan[j++];
  return hasil;
}