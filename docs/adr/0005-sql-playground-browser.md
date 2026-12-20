# ADR 0005: Jalankan SQL playground di browser dengan PGlite

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Jalur Database (J8) butuh latihan SQL yang langsung bisa dijalankan pemula, tanpa memasang PostgreSQL. Kita juga ingin dialek SQL di latihan **sama** dengan database yang dipakai di backend (PostgreSQL).

## Keputusan

Kita memakai **PGlite** (build WASM dari PostgreSQL oleh ElectricSQL). Lisensinya ganda, Apache-2.0 atau PostgreSQL License, dan perubahan pada sumber Postgres memakai PostgreSQL License. PGlite dijalankan di **Web Worker** dan dimuat **lazy** hanya di halaman SQL.

Perannya adalah tempat **mencoba cepat** dan berlatih konsep di J8.1–J8.7. Pelajar juga memasang PostgreSQL di laptop sendiri ([ADR 0002](0002-js-ts-end-to-end.md) aturan 4), dan hasil resmi challenge SQL dinilai di repo pelajar ([ADR 0006](0006-autograder-github-actions.md)).

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| sql.js (SQLite WASM) | Kecil, matang | Dialek SQLite berbeda dari Postgres (tipe, fungsi, `EXPLAIN`) | Bisa jadi fallback ringan |
| Server Postgres bersama | Postgres asli penuh | Butuh backend, isolasi antarpengguna, biaya, risiko keamanan | Bertentangan dengan ADR 0003 |
| Latihan di lokal (Docker) | Postgres asli | Hambatan awal besar untuk pemula | Tetap dipakai di challenge BE/OPS |

## Konsekuensi

**Positif:** Postgres asli (window function, JSONB, `EXPLAIN ANALYZE`), tanpa server, dan aman karena semuanya berjalan di mesin pelajar.

**Negatif:** unduhan WASM berukuran beberapa MB (diukur di Fase 3 dan ditampilkan ke pengguna). Sebagian ekstensi tidak tersedia, dan rencana eksekusi (`EXPLAIN`) di WASM bisa berbeda dari server sungguhan. Perbedaan ini dijelaskan di SQL-008.

**Pemicu evaluasi ulang:** ukuran/performa tidak memadai di perangkat menengah → fallback sql.js untuk SQL-001..006.

## Sumber

- PGlite: <https://github.com/electric-sql/pglite>
- PGlite docs: <https://pglite.dev/>
- sql.js: <https://github.com/sql-js/sql.js>
