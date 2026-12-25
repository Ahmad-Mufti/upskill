export function hitungTotal(jumlah, harga) {
  const total = jumlah * harga;
  return jumlah >= 4 ? total * 0.9 : total;
}
