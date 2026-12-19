# Upskill

**Platform belajar berbahasa Indonesia untuk membangun website dan aplikasi secara end-to-end, dari nol, seorang diri.**

> Status: **Fase 0 — Blueprint.** Repository ini sengaja belum berisi kode. Semua rencana ditulis dulu dalam dokumen agar kurikulum, infrastruktur, dan alur pembuatannya bisa dipikirkan matang dan direview sebelum Fase 1 dimulai.

Upskill membawa pelajar dari HTML pertama sampai aplikasi yang benar-benar rilis:

```
ide → kebutuhan → desain UI → frontend → backend → database
    → keamanan → testing → deploy → operasional → rilis
```

Cara belajarnya terinspirasi dari platform terbaik dunia: latihan interaktif, design system yang terdokumentasi, artikel teknik yang mendalam, katalog challenge berlevel, dan proyek nyata lengkap dengan solusinya. Semua materi Upskill ditulis **orisinal** dalam Bahasa Indonesia.

## Peta dokumen

| No | Dokumen | Isi singkat |
|---|---|---|
| 00 | [Visi](docs/00-visi.md) | Masalah, persona, profil lulusan, prinsip, non-goals, metrik |
| 01 | [Kurikulum](docs/01-kurikulum.md) | 15 jalur belajar dari orientasi sampai rilis & operasional |
| 02 | [Katalog Challenge](docs/02-katalog-challenge.md) | 100+ challenge lintas jalur, format folder, cara penilaian |
| 03 | [Fitur Platform](docs/03-fitur-platform.md) | Spesifikasi fitur: user story, kriteria penerimaan, fase |
| 04 | [Arsitektur Teknis](docs/04-arsitektur-teknis.md) | Stack, struktur repo, playground, autograder, CI/CD, v2 |
| 05 | [Design System](docs/05-design-system.md) | Upskill UI: token, tema, aksesibilitas, konvensi |
| 06 | [Alur Kerja AI](docs/06-alur-kerja-ai.md) | Skills, MCP gratis, skill proyek, pipeline konten |
| 07 | [Standar Konten](docs/07-standar-konten.md) | Kebijakan sumber & kutipan, gaya bahasa, checklist kualitas |
| 08 | [Roadmap & Rilis](docs/08-roadmap-dan-rilis.md) | Fase pembangunan, Definition of Done, checklist rilis |
| 09 | [Inventaris Komponen](docs/09-inventaris-komponen.md) | ±60 komponen UI setara design system perusahaan papan atas |
| 10 | [Capstone End-to-End](docs/10-capstone-end-to-end.md) | Panduan membangun aplikasi nyata dari nol seorang diri |
| 11 | [Rujukan & Inspirasi](docs/11-rujukan-dan-inspirasi.md) | Peta sumber belajar dunia dan mekanisme yang diadopsi |

Dokumen pendukung:

- [`docs/komponen/`](docs/komponen/): spesifikasi per komponen UI
- [`docs/templates/`](docs/templates/): template challenge, artikel, komponen, PRD, ADR, dan studi kasus
- [`docs/adr/`](docs/adr/): Architecture Decision Records, yaitu catatan keputusan teknis beserta alasannya

## Cara memberi masukan

1. Baca dokumen dengan urutan 00 → 11.
2. Tulis masukan sebagai issue atau komentar di pull request.
3. Untuk mengubah keputusan teknis, buat ADR baru yang menggantikan ADR lama. ADR lama tidak dihapus, hanya diberi status *Digantikan oleh* (*Superseded*).

## Lisensi

Kode memakai lisensi MIT ([`LICENSE`](LICENSE)), sedangkan materi tulisan memakai CC BY-SA 4.0 ([`LICENSE-CONTENT`](LICENSE-CONTENT)). Lihat [ADR 0009](docs/adr/0009-lisensi.md).
