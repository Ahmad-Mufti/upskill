// Berjalan DI DALAM container, satu proses dengan kode pelajar, jadi hasilnya tidak dipercaya.
// Tugasnya hanya menjalankan fungsi dan mengirim jawaban. Kunci jawaban ada di luar container.
import { readFileSync } from 'node:fs';

const soal = JSON.parse(readFileSync(0, 'utf8'));
const { hitungTotal } = await import('/karya/hitung.mjs');
process.stdout.write(JSON.stringify(soal.map(([jumlah, harga]) => hitungTotal(jumlah, harga))));
