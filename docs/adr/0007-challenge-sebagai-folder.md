# ADR 0007: Simpan setiap challenge sebagai satu folder di `challenges/`

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12

## Konteks

Satu challenge terdiri dari brief, starter, solusi, walkthrough, tes, dan desain. Kita ingin challenge bisa:

1. dirender di situs,
2. **dibaca dan dikerjakan langsung dari GitHub** tanpa membuka situs,
3. divalidasi otomatis, dan
4. ditambahkan kontributor dengan satu PR.

## Keputusan

Setiap challenge berada di `challenges/<id-huruf-kecil>-<slug>/`, misalnya `challenges/fe-001-kartu-profil/`, dengan struktur tetap:

- `README.md`: frontmatter + brief. Satu sumber untuk situs dan GitHub.
- `starter/`, `solution/`, `SOLUSI.md`, `tests/`, `design/`

Situs memuat README lewat content collection `glob()` dengan base `challenges/`, dan memuat file lain dengan `import.meta.glob(..., { query: '?raw' })`.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Konten di `src/content/`, aset di `public/` | Pola Astro standar | Satu challenge tersebar di beberapa tempat, sulit dibaca di GitHub | Merepotkan kontributor |
| Repo terpisah per challenge | Isolasi penuh | Ratusan repo, sulit menjaga konsistensi | Sumber tetap di sini. Repo terpisah hanya hasil sinkronisasi template: satu per domain untuk repo latihan dan satu per challenge untuk repo proyek ([ADR 0006](0006-autograder-github-actions.md)) |

## Konsekuensi

**Positif:** satu PR = satu challenge, mudah divalidasi, dan bisa dijelajahi di GitHub.

**Negatif:** solusi terlihat publik di repo. Ini tidak bisa dicegah di proyek open source, jadi solusi "terkunci" di situs bersifat **dorongan perilaku**, bukan pengamanan. Keterbatasan ini disampaikan terus terang ke pelajar.

## Sumber

- Astro, `glob()` loader: <https://docs.astro.build/en/reference/content-loader-reference/#glob-loader>
- Vite, `import.meta.glob`: <https://vite.dev/guide/features.html#glob-import>
