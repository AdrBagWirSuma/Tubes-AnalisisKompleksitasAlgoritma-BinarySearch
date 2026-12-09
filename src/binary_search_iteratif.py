
def binary_search_iteratif(data, target_id):
    """
    Mencari produk berdasarkan productId menggunakan Binary Search Iteratif.

    Parameter:
        data      : List produk yang sudah terurut berdasarkan productId.
        target_id : ID produk yang ingin dicari.

    Return:
        Indeks produk jika ditemukan.
        -1 jika produk tidak ditemukan.
    """

    low = 0
    high = len(data) - 1

    while low <= high:
        mid = (low + high) // 2

        product_id = int(data[mid]["productId"])

        if product_id == target_id:
            return mid

        elif product_id < target_id:
            low = mid + 1

        else:
            high = mid - 1

    return -1


def tampilkan_hasil(data, target_id):
    """
    Menampilkan hasil pencarian produk.
    """

    hasil = binary_search_iteratif(data, target_id)

    if hasil != -1:
        produk = data[hasil]

        print("\nProduk ditemukan!")
        print(f"Indeks       : {hasil}")
        print(f"Product ID   : {produk['productId']}")
        print(f"Nama Produk  : {produk['productName']}")
        print(f"Harga        : ${produk['price']}")
        print(f"Kategori     : {produk['mainCatCode']}")
        print(f"Warna        : {produk['colorName']}")

    else:
        print("\nProduk tidak ditemukan")
        print("Indeks       : -1")
        

if __name__ == "__main__":
    from generator import generate_data

    # Ambil 1.000 data produk asli terurut dari analisis/handm.csv
    data_produk = generate_data(1000)

    target_id = int(input("Masukkan Product ID yang dicari: "))
    tampilkan_hasil(data_produk, target_id)
