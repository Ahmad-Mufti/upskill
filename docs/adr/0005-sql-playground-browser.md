# ADR 0005: Jalankan SQL playground di browser dengan PGlite

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Jalur Database (J8) butuh latihan SQL yang langsung bisa dijalankan pemula, tanpa memasang PostgreSQL. Kita juga ingin dialek SQL di latihan **sama** dengan database yang dipakai di backend (PostgreSQL).

## Keputusan

Kita memakai **PGlite** (build WASM dari PostgreSQL oleh ElectricSQL). Lisensinya ganda, Apache-2.0 atau PostgreSQL License, dan perubahan pada sumber Postgres memakai PostgreSQL License. PGlite dijalankan di **Web Worker** dan dimuat **lazy** hanya di halaman SQL.

Perannya adalah tempat **mencoba cepat** dan berlatih konsep di J8.1–J8.7. Hasil resmi challenge SQL dinilai di repo latihan `upskill-sql` milik pelajar ([ADR 0006](0006-autograder-github-actions.md)).

PGlite juga dipakai **di laptop pelajar** untuk SQL-001 sampai SQL-004: tes di repo latihan dijalankan dengan PGlite untuk Node.js, sehingga pelajar belum perlu memasang server database. PostgreSQL dipasang di akhir J8.3 ([ADR 0002](0002-js-ts-end-to-end.md)), lalu SQL-005 sampai SQL-009 memakainya. Template `upskill-sql` karena itu mendukung dua cara menjalankan tes.

**Hasil uji PGlite untuk Node.js (2026-12-20).** PGlite 0.6.3 (berisi PostgreSQL 19.0) dipasang dengan `npm install @electric-sql/pglite` di Node.js 22, lalu menjalankan query khas SQL-001 sampai SQL-004 dengan hasil yang benar: `SELECT` dengan alias dan `LIMIT`, `WHERE` dengan `ILIKE` dan `IS NULL`, `GROUP BY` dengan `HAVING`, serta `LEFT JOIN` tiga tabel. Window function untuk SQL-006 juga berjalan. Temuan yang memengaruhi rancangan:

- PGlite murni WASM, jadi tidak butuh *compiler* atau berkas bawaan sistem operasi. Uji yang sama lulus di Linux (x64), Windows (x64), dan macOS (arm64) lewat runner GitHub Actions, masing-masing dalam 1,5–3,2 detik termasuk membuat database.
- Ukurannya sekitar 27 MB di `node_modules`, dan database pertama siap dalam sekitar 2 detik.
- Pesan error sama dengan PostgreSQL, misalnya `relation "produkk" does not exist`, sehingga pelajar belajar membaca error yang sama dengan yang nanti mereka lihat di server sungguhan.
- Kolom `numeric` dikembalikan sebagai teks (`'85000.00'`), sama seperti driver `pg` untuk PostgreSQL. Pembanding hasil karena itu menormalkan angka ([04 §6.2](../04-arsitektur-teknis.md#62-sql)), dan aturan yang sama berlaku untuk kedua cara menjalankan tes.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| sql.js (SQLite WASM) | Kecil, matang | Dialek SQLite berbeda dari Postgres (tipe, fungsi, `EXPLAIN`) | Bisa jadi fallback ringan |
| Server Postgres bersama | Postgres asli penuh | Butuh backend, isolasi antarpengguna, biaya, risiko keamanan | Bertentangan dengan ADR 0003 |
| Memasang PostgreSQL sebelum SQL-001 | Postgres asli sejak awal, isi tabel bisa dilihat di DBeaver | Instalasi menghalangi pelajar yang baru belajar `SELECT` | PostgreSQL dipasang di akhir J8.3. Docker ditunjukkan di J9 |

## Konsekuensi

**Positif:** Postgres asli (window function, JSONB, `EXPLAIN ANALYZE`), tanpa server, dan aman karena semuanya berjalan di mesin pelajar.

**Negatif:** template `upskill-sql` lebih rumit karena mendukung PGlite dan PostgreSQL. Di SQL-001 sampai SQL-004, pelajar belum bisa melihat tabel di DBeaver. Unduhan WASM berukuran beberapa MB (diukur di Fase 3 dan ditampilkan ke pengguna). Sebagian ekstensi tidak tersedia, dan rencana eksekusi (`EXPLAIN`) di WASM bisa berbeda dari server sungguhan. Perbedaan ini dijelaskan di SQL-008.

**Pemicu evaluasi ulang:** ukuran/performa tidak memadai di perangkat menengah → fallback sql.js untuk SQL-001..006.

## Sumber

- PGlite: <https://github.com/electric-sql/pglite>
- PGlite docs: <https://pglite.dev/>
- sql.js: <https://github.com/sql-js/sql.js>
