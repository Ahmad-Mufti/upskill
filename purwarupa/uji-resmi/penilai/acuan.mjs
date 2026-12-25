// Jawaban acuan dan angka acak yang bisa diulang dari seed yang sama.
import { createHash } from 'node:crypto';

export const HARGA = 25000;
export const BATAS = 5;

// Aturan challenge: beli 4 tiket atau lebih mendapat potongan 10%.
export const hitungBenar = (jumlah, harga) => {
  const total = jumlah * harga;
  return jumlah >= 4 ? total - total / 10 : total;
};

export function pengacak(kunci) {
  let n = 0;
  return (min, maks) => {
    const angka = createHash('sha256').update(`${kunci}:${n++}`).digest().readUInt32BE(0);
    return min + (angka % (maks - min + 1));
  };
}
