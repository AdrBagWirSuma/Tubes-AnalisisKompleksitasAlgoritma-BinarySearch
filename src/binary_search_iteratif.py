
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

    # Contoh data produk yang sudah terurut berdasarkan productId
    data_produk = [
        {
            "productId": 1001,
            "productName": "Basic T-Shirt",
            "price": 9.99,
            "mainCatCode": "T001",
            "colorName": "Black"
        },
        {
            "productId": 1002,
            "productName": "Slim Fit Jeans",
            "price": 29.99,
            "mainCatCode": "T002",
            "colorName": "Blue"
        },
        {
            "productId": 1003,
            "productName": "Cotton Hoodie",
            "price": 39.99,
            "mainCatCode": "T003",
            "colorName": "Grey"
        },
        {
            "productId": 1004,
            "productName": "Casual Jacket",
            "price": 49.99,
            "mainCatCode": "T004",
            "colorName": "Brown"
        },
        {
            "productId": 1005,
            "productName": "Sport Pants",
            "price": 24.99,
            "mainCatCode": "T005",
            "colorName": "Black"
        }
    ]

    target_id = int(input("Masukkan Product ID yang dicari: "))

    tampilkan_hasil(data_produk, target_id)
