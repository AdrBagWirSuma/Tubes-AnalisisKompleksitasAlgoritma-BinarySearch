def binary_search_rekursif(katalog, target_id, kiri=0, kanan=None):
    if kanan is None:
        kanan = len(katalog) - 1
    if kiri > kanan:  
        return -1
    tengah = (kiri + kanan) // 2
    id_tengah = katalog[tengah]["productId"]
    if id_tengah == target_id:  
        return tengah
    if id_tengah < target_id:  
        return binary_search_rekursif(katalog, target_id, tengah + 1, kanan)
    return binary_search_rekursif(katalog, target_id, kiri, tengah - 1)  


def cari_produk_rekursif(katalog, target_id):
    indeks = binary_search_rekursif(katalog, target_id)
    if indeks == -1:
        return {"indeks": -1, "pesan": "Produk tidak ditemukan"}
    p = katalog[indeks]
    return {
        "indeks": indeks,
        "productId": p["productId"],
        "productName": p["productName"],
        "price": p["price"],
        "mainCatCode": p["mainCatCode"],
        "colorName": p["colorName"],
    }



contoh = [
    {"productId": i, "productName": f"Produk {i}", "price": 10.0,
     "mainCatCode": "A", "colorName": "Hitam"}
    for i in [1, 3, 5, 7, 9]
]
assert binary_search_rekursif(contoh, 5) == 2   
assert binary_search_rekursif(contoh, 1) == 0   
assert binary_search_rekursif(contoh, 9) == 4   
assert binary_search_rekursif(contoh, 4) == -1 
assert binary_search_rekursif([], 1) == -1     
assert cari_produk_rekursif(contoh, 4)["pesan"] == "Produk tidak ditemukan"
assert cari_produk_rekursif(contoh, 5)["indeks"] == 2
