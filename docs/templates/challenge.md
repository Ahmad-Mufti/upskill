---
# Template README challenge. Salin ke challenges/<id>-<slug>/README.md
# Skema final ditetapkan di Fase 2 (lihat docs/04-arsitektur-teknis.md §4.2).
id: FE-000
judul: "Judul Challenge"
domain: FE            # ORI | FE | KMP | FW | SQL | BE | OPS | SEC | TST | SD | UX | PRD | BYO
level: 1              # 1 Pemula · 2 Junior · 3 Menengah · 4 Mahir · 5 Pro
tipe: halaman         # komponen | halaman | aplikasi | bug-hunt | hack-patch | dokumen | bangun-sendiri
jalur: ["J1.3"]
skill: ["HTML semantik"]
estimasiJam: 2
prasyarat: []         # slug artikel
penilaian: tests-js   # tests-js | playwright-visual | sql-expected | autograder | rubrik
komponenTerkait: []
hints:
  - "Arah umum: …"
  - "Konsep yang dibutuhkan: …"
  - "Langkah konkret: …"
  - "Potongan kode kecil: …"
bacaanLanjut:
  - judul: "…"
    url: "https://…"
sumber:
  - judul: "…"
    url: "https://…"
    lisensi: "…"
status: draf          # draf | v1 | lanjut
---

# {judul}

## Cerita

<!-- 2–4 kalimat konteks fiktif yang dekat dengan keseharian Indonesia. Siapa yang butuh ini dan kenapa. -->

## Tujuan

<!-- Apa yang dibangun, satu paragraf. -->

## User stories

- Sebagai **…**, saya ingin **…**, supaya **…**.

## Spesifikasi desain

<!-- FE/KMP saja -->

| Token | Nilai |
|---|---|
| Warna utama | `--…` |
| Font | … |
| Breakpoint | 375px (mobile), 1440px (desktop) |

![Desain desktop](design/desktop.png)
![Desain mobile](design/mobile.png)

## Kriteria penerimaan

<!-- Setiap butir dipetakan ke satu tes otomatis (sebut nama tes) atau satu butir rubrik. -->

| # | Kriteria | Dicek oleh |
|---|---|---|
| 1 | … | `tests.js` → "…" |

## Batasan

- Tanpa pustaka/framework (kecuali disebut).
- …

## Cara mengerjakan

1. Klik **Buka di Playground**, atau unduh starter / pakai template repo.
2. Kerjakan sampai semua kriteria lulus.
3. Buka hint satu per satu hanya jika buntu.
4. Bandingkan hasilmu dengan solusi setelah selesai, lalu baca SOLUSI.md.
5. Pamerkan hasilmu di Discussions dan minta review.

## Checklist code review

- [ ] HTML lolos validator, landmark dan heading tepat.
- [ ] Bisa dipakai sepenuhnya dengan keyboard, dan fokus terlihat.
- [ ] Tidak ada scroll horizontal di lebar 320px.
- [ ] Nama variabel/kelas jelas. Tidak ada kode mati.
- [ ] …

## Bacaan lanjut

<!-- dirender dari frontmatter -->

## Sumber

<!-- dirender dari frontmatter -->
