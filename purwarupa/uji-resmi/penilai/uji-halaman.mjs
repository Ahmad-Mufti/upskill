// Memeriksa halaman pelajar dari luar, seperti pengguna: klik sungguhan dan membaca teks.
// Aturan: jangan memakai page.evaluate, karena itu berjalan di dunia JavaScript milik halaman
// yang bisa diubah kode pelajar. Locator Playwright berjalan di dunia terpisah.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { BATAS, HARGA, hitungBenar, pengacak } from './acuan.mjs';

const { chromium } = createRequire(import.meta.url)('playwright-core');
const acak = pengacak(`${process.argv[2]}:halaman`);
const ALAMAT = 'http://karya.test';
const BERKAS = { '/': ['index.html', 'text/html; charset=utf-8'], '/hitung.mjs': ['hitung.mjs', 'text/javascript; charset=utf-8'] };

// Kode 70 berarti gangguan mesin. Halaman pelajar belum dimuat di titik ini.
const browser = await chromium.launch({ chromiumSandbox: true }).catch((e) => { console.error(e.message.slice(0, 3000)); process.exit(70); });
const konteks = await browser.newContext({ serviceWorkers: 'block', locale: 'id-ID' });
konteks.setDefaultTimeout(3000);
await konteks.route('**/*', (rute) => {
  const url = new URL(rute.request().url());
  const berkas = url.origin === ALAMAT && BERKAS[url.pathname];
  if (!berkas) return rute.abort();
  return rute.fulfill({ body: readFileSync(`/karya/${berkas[0]}`), contentType: berkas[1] });
});
const halaman = await konteks.newPage();
halaman.on('dialog', (d) => d.dismiss().catch(() => {}));

const hasil = [];
async function tes(nama, isi) {
  try { await isi(); hasil.push({ nama, lulus: true }); }
  catch { hasil.push({ nama, lulus: false }); }
}
const tombol = (nama) => halaman.getByRole('button', { name: nama, exact: true });
const rapikan = (teks) => teks.replace(/\s+/g, ' ').trim();
const rupiah = (n) => `Rp${n.toLocaleString('id-ID')}`;
async function harus(jumlah) {
  const harapan = `${jumlah} tiket, total ${rupiah(hitungBenar(jumlah, HARGA))}`;
  let teks;
  for (let i = 0; i < 10; i++) {
    teks = rapikan(await halaman.getByRole('status').innerText());
    if (teks === harapan) return;
    await new Promise((r) => setTimeout(r, 50));
  }
  throw new Error('teks tidak sesuai');
}

await tes('Halaman mulai dari 0 tiket', async () => { await halaman.goto(ALAMAT, { timeout: 10000 }); await harus(0); });
await tes('Klik acak menghasilkan jumlah dan total yang benar', async () => {
  let jumlah = 0;
  for (let i = 0; i < 25; i++) {
    const tambah = acak(0, 2) > 0;
    await tombol(tambah ? 'Tambah' : 'Kurang').click();
    jumlah = tambah ? Math.min(BATAS, jumlah + 1) : Math.max(0, jumlah - 1);
    await harus(jumlah);
  }
});
await tes('Tombol bisa dipakai dengan keyboard', async () => {
  await halaman.goto(ALAMAT, { timeout: 10000 });
  await tombol('Tambah').focus();
  await halaman.keyboard.press('Enter');
  await harus(1);
});

process.stdout.write(JSON.stringify(hasil));
await browser.close().catch(() => {});
process.exit(0);
