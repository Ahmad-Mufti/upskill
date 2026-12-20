// Uji PGlite untuk Node.js dengan query khas SQL-001 sampai SQL-004.
import { PGlite } from '@electric-sql/pglite';
import assert from 'node:assert/strict';
import os from 'node:os';

const t0 = Date.now();
const db = new PGlite();
await db.exec(`
CREATE TABLE pelanggan (id serial primary key, nama text not null, kota text);
CREATE TABLE produk (id serial primary key, nama text, harga numeric(12,2), kategori text);
CREATE TABLE pesanan (id serial primary key, pelanggan_id int references pelanggan(id), produk_id int references produk(id), jumlah int);
INSERT INTO pelanggan (nama,kota) VALUES ('Rina','Bandung'),('Budi',NULL),('Sari','Medan');
INSERT INTO produk (nama,harga,kategori) VALUES ('Kopi Gayo',85000,'minuman'),('Keripik',15000,'camilan'),('Teh',20000,'minuman');
INSERT INTO pesanan (pelanggan_id,produk_id,jumlah) VALUES (1,1,2),(1,2,5),(3,3,1);
`);
const q = async (s) => (await db.query(s)).rows;
assert.deepEqual(await q(`SELECT nama AS judul FROM produk ORDER BY harga DESC LIMIT 2`), [{ judul: 'Kopi Gayo' }, { judul: 'Teh' }]);
assert.deepEqual(await q(`SELECT nama FROM pelanggan WHERE kota IS NULL OR nama ILIKE 'r%' ORDER BY nama`), [{ nama: 'Budi' }, { nama: 'Rina' }]);
assert.deepEqual(await q(`SELECT kategori, count(*)::int n FROM produk GROUP BY kategori HAVING count(*) > 1`), [{ kategori: 'minuman', n: 2 }]);
assert.equal((await q(`SELECT c.nama FROM pelanggan c LEFT JOIN pesanan o ON o.pelanggan_id=c.id LEFT JOIN produk p ON p.id=o.produk_id`)).length, 4);
assert.equal((await q(`SELECT harga FROM produk WHERE id=1`))[0].harga, '85000.00');
await assert.rejects(db.query('SELECT nama FROM produkk'), /relation "produkk" does not exist/);
console.log(`PGlite lulus di ${os.platform()} ${os.arch()} Node ${process.version}, ${(Date.now() - t0)} ms`);
