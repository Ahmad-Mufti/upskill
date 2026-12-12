# ADR 0001: Gunakan Astro + MDX sebagai fondasi situs

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12

## Konteks

Situs Upskill akan berisi ratusan halaman: artikel, challenge, komponen, dan jalur. Sebagian halaman punya bagian interaktif (LiveDemo, Quiz, Playground). Kebutuhan kita:

- Hasil akhirnya **HTML/CSS/JS biasa**, cepat, dan bisa di-host statis gratis.
- Konten ditulis dalam Markdown oleh kontributor non-ahli, dan **divalidasi** saat build.
- Kode platform bisa **dibaca pelajar** sebagai contoh.
- Interaktivitas hanya dimuat di bagian yang membutuhkannya.

## Keputusan

Kita memakai **Astro** (garis rilis terkini, 7.x per Desember 2026) dengan **MDX** dan **content collections** (skema Zod). Komponen interaktif ditulis sebagai *island* dengan vanilla TypeScript atau web component kecil, tanpa framework UI.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| HTML/CSS/JS murni | Paling sederhana dipahami | Header/nav diulang di ratusan file, tidak ada validasi konten | Tidak bisa dirawat di skala ini |
| Next.js | Ekosistem besar, cocok untuk v2 | JS runtime lebih berat untuk situs yang sebagian besar konten | Berlebihan untuk v1 yang statis |
| Eleventy (11ty) | Sangat ringan, HTML-first | Validasi skema konten dan islands tidak bawaan | Astro memberi keduanya tanpa banyak tambahan |
| Docusaurus / Starlight | Siap pakai untuk dokumentasi | Kustomisasi besar untuk katalog, playground, dan galeri | Starlight (berbasis Astro) bisa dievaluasi untuk bagian dokumentasi saja |

## Konsekuensi

**Positif:** output statis yang cepat, validasi frontmatter saat build, MDX untuk komponen di dalam artikel, dan biaya hosting nol.

**Negatif:** kontributor perlu sedikit memahami MDX. Versi mayor Astro berganti kira-kira setahun sekali, sehingga ada biaya upgrade.

**Pemicu evaluasi ulang:** kebutuhan render di server untuk v2 (Astro tetap bisa memakai adapter), atau perubahan lisensi/arah proyek Astro.

## Sumber

- Astro, Content Collections: <https://docs.astro.build/en/guides/content-collections/>
- Astro, Islands architecture: <https://docs.astro.build/en/concepts/islands/>
- Blog rilis Astro: <https://astro.build/blog/>
