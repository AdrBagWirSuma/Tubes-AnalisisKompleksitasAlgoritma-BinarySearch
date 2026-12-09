import csv
from pathlib import Path

# Cache di memori agar pembacaan & pengurutan CSV cukup dilakukan sekali
_KATALOG_DASAR = None


def _merge_sort(items):
    """
    Mengurutkan list produk secara ascending berdasarkan 'productId'
    menggunakan Merge Sort manual (tanpa fungsi sort bawaan).
    """
    if len(items) <= 1:
        return items

    tengah = len(items) // 2
    kiri = _merge_sort(items[:tengah])
    kanan = _merge_sort(items[tengah:])

    hasil = []
    i = 0
    j = 0

    while i < len(kiri) and j < len(kanan):
        if kiri[i]["productId"] <= kanan[j]["productId"]:
            hasil.append(kiri[i])
            i += 1
        else:
            hasil.append(kanan[j])
            j += 1

    while i < len(kiri):
        hasil.append(kiri[i])
        i += 1

    while j < len(kanan):
        hasil.append(kanan[j])
        j += 1

    return hasil


def muat_katalog_dasar(csv_path=None):
    """
    Membaca analisis/handm.csv, mengurutkan berdasarkan productId,
    dan menghapus duplikat productId.
    """
    global _KATALOG_DASAR
    if _KATALOG_DASAR is not None:
        return _KATALOG_DASAR

    if csv_path is None:
        # Otomatis mengarah ke folder ../analisis/handm.csv dari posisi src/generator.py
        csv_path = Path(__file__).resolve().parent.parent / "analisis" / "handm.csv"

    data_mentah = []
    with open(csv_path, mode="r", encoding="utf-8", newline="") as file_csv:
        reader = csv.DictReader(file_csv)
        for row in reader:
            data_mentah.append({
                "productId": int(row["productId"]),
                "productName": row["productName"].strip(),
                "price": float(row["price"]),
                "mainCatCode": row["mainCatCode"].strip(),
                "colorName": row["colorName"].strip(),
            })

    # Urutkan secara manual (ascending)
    data_terurut = _merge_sort(data_mentah)

    # Hapus duplikat productId secara linear karena data sudah terurut
    katalog_unik = []
    id_sebelumnya = None
    for produk in data_terurut:
        if produk["productId"] != id_sebelumnya:
            katalog_unik.append(produk)
            id_sebelumnya = produk["productId"]

    _KATALOG_DASAR = katalog_unik
    return _KATALOG_DASAR


def generate_data(n, csv_path=None):
    """
    Menghasilkan list berisi n produk terurut naik berdasarkan productId.
    - Jika n <= jumlah produk unik (7.671), mengambil n produk pertama.
    - Jika n > jumlah produk unik, memperluas data dengan offset ID menaik
      agar tetap valid untuk Binary Search.
    """
    if n <= 0:
        return []

    katalog_dasar = muat_katalog_dasar(csv_path)
    total_unik = len(katalog_dasar)

    if n <= total_unik:
        return katalog_dasar[:n]

    max_id = katalog_dasar[total_unik - 1]["productId"]
    hasil = []

    for i in range(n):
        siklus = i // total_unik
        asal = katalog_dasar[i % total_unik]

        if siklus == 0:
            hasil.append(asal)
        else:
            hasil.append({
                "productId": asal["productId"] + (siklus * max_id),
                "productName": asal["productName"],
                "price": asal["price"],
                "mainCatCode": asal["mainCatCode"],
                "colorName": asal["colorName"],
            })

    return hasil


if __name__ == "__main__":
    # Uji mandiri untuk memastikan data terurut naik dan ukuran n sesuai
    for ukuran in [5, 1000, 10000]:
        dataset = generate_data(ukuran)
        terurut = all(
            dataset[i]["productId"] < dataset[i + 1]["productId"]
            for i in range(len(dataset) - 1)
        )
        print(
            f"n = {len(dataset):>6} | Terurut naik: {terurut} | "
            f"ID pertama: {dataset[0]['productId']} | ID terakhir: {dataset[-1]['productId']}"
        )