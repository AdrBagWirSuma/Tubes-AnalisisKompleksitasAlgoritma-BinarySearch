import json
import time
from pathlib import Path

from generator import generate_data
from binary_search_iteratif import binary_search_iteratif
from binary_search_rekursif import binary_search_rekursif

# Minimal 5 ukuran input n (selaras dengan README Bagian 3)
UKURAN_N = [1_000, 5_000, 10_000, 50_000, 100_000, 500_000, 1_000_000]

# Jumlah pengulangan per ukuran n agar rata-rata waktu stabil
JUMLAH_PENGULANGAN = 2_000

FILE_HASIL = Path(__file__).resolve().parent / "hasil_benchmark.json"


def verifikasi_kesamaan(data):
    """
    Memastikan hasil binary_search_iteratif dan binary_search_rekursif
    selalu identik pada kasus tepi, tengah, dan data tidak ditemukan.
    """
    n = len(data)
    if n == 0:
        return (
            binary_search_iteratif(data, 1) == -1
            and binary_search_rekursif(data, 1) == -1
        )

    indeks_tengah = (n - 1) // 2
    kasus_uji = [
        (data[0]["productId"], 0),                          # Elemen pertama
        (data[indeks_tengah]["productId"], indeks_tengah),  # Elemen tengah (Best Case)
        (data[n - 1]["productId"], n - 1),                  # Elemen terakhir
        (data[n - 1]["productId"] + 1, -1),                 # Tidak ditemukan (Worst Case)
    ]

    for target_id, indeks_harapan in kasus_uji:
        hasil_iter = binary_search_iteratif(data, target_id)
        hasil_rek = binary_search_rekursif(data, target_id)
        if hasil_iter != hasil_rek or hasil_iter != indeks_harapan:
            return False

    return True


def ukur_rata_rata_ms(fungsi_cari, data, target_id, pengulangan):
    """
    Mengukur rata-rata running time (dalam milidetik).
    time.perf_counter() HANYA membungkus pemanggilan fungsi pencarian.
    """
    # Warm-up 1 kali sebelum pengukuran dimulai
    fungsi_cari(data, target_id)

    total_detik = 0.0
    for _ in range(pengulangan):
        mulai = time.perf_counter()
        fungsi_cari(data, target_id)
        selesai = time.perf_counter()
        total_detik += selesai - mulai

    return (total_detik / pengulangan) * 1000.0


def jalankan_benchmark():
    print(f"Benchmark Binary Search — Worst Case ({JUMLAH_PENGULANGAN:,}x pengulangan per n)")
    print("Dataset: analisis/handm.csv (terurut naik berdasarkan productId)\n")

    print("| n (Ukuran Masukan) | Iteratif (ms) | Rekursif (ms) | Selisih (ms) | Verifikasi Output |")
    print("|---:|---:|---:|---:|:---:|")

    hasil_json = []

    for n in UKURAN_N:
        # Pembuatan data dilakukan DI LUAR pengukuran waktu
        data = generate_data(n)

        # Pastikan kedua algoritma mengembalikan hasil yang identik
        sama = verifikasi_kesamaan(data)
        status = "Sama" if sama else "TIDAK SAMA"

        # Skenario Worst Case: target lebih besar dari ID terakhir (tidak ditemukan)
        target_worst = data[n - 1]["productId"] + 1

        waktu_iter = ukur_rata_rata_ms(
            binary_search_iteratif, data, target_worst, JUMLAH_PENGULANGAN
        )
        waktu_rek = ukur_rata_rata_ms(
            binary_search_rekursif, data, target_worst, JUMLAH_PENGULANGAN
        )
        selisih = waktu_rek - waktu_iter

        print(
            f"| {n:,} | {waktu_iter:.6f} | {waktu_rek:.6f} | "
            f"{selisih:+.6f} | {status} |"
        )

        hasil_json.append({
            "n": n,
            "iteratif_ms": round(waktu_iter, 6),
            "rekursif_ms": round(waktu_rek, 6),
            "sama": sama,
        })

    # Simpan untuk ditampilkan oleh index.html
    with open(FILE_HASIL, "w", encoding="utf-8") as f:
        json.dump(hasil_json, f, indent=2)

    print(f"\nSelesai. Data tersimpan di {FILE_HASIL.name}")


if __name__ == "__main__":
    jalankan_benchmark()