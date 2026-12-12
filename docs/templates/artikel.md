---
# Template artikel. Salin ke content/artikel/<jalur>/<slug>.mdx
judul: "Judul Artikel"
ringkasan: "Satu kalimat: apa yang akan dipelajari."
modul: "J2.3"
prasyarat: []
estimasiMenit: 15
kartuUlasan:
  - t: "Pertanyaan singkat?"
    j: "Jawaban singkat."
sumber:
  - judul: "…"
    url: "https://…"
    lisensi: "…"
    diakses: 2026-12-12
status: draf
---

<!--
Aturan menulis (lihat docs/07-standar-konten.md):
- Sapa dengan "kamu". Kalimat pendek dan aktif.
- Fakta teknis → sumber primer. Kutipan langsung pendek + bahasa asli + terjemahan.
- Parafrase dengan suara Upskill (skill parafrase-bersumber), jangan meniru struktur kalimat sumber.
-->

## Yang akan kamu pelajari

- …
- …

## Sebelum mulai

<!-- Prasyarat dalam satu-dua kalimat + tautan. -->

## <Bagian 1: masalah yang dipecahkan>

<!-- Mulai dari masalah konkret, bukan definisi. -->

<LiveDemo
  html={`…`}
  css={`…`}
  kontrol={[{ properti: "gap", min: 0, max: 48, satuan: "px" }]}
/>

## <Bagian 2: konsep inti>

<Callout jenis="catatan">…</Callout>

## <Bagian 3: penerapan>

<CodeTabs>…</CodeTabs>

## Jebakan umum

<Callout jenis="jebakan">
❌ … → ✅ …
</Callout>

## Uji pemahaman

<Quiz soal={[
  { tanya: "…", pilihan: ["…","…","…"], benar: 1, penjelasan: ["…","…","…"] }
]} />

## Latihan

- Challenge terkait: [FE-0xx](…)

## Bacaan lanjut

- …

## Sumber

<!-- dirender dari frontmatter; wajib ada -->
