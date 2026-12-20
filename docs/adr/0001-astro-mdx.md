# ADR 0001: Gunakan Astro + MDX sebagai fondasi situs

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Situs Upskill akan berisi ratusan halaman: artikel, challenge, komponen, dan jalur. Sebagian halaman punya bagian interaktif (LiveDemo, Quiz, Playground). Kebutuhan kita:

- Hasil akhirnya **HTML/CSS/JS biasa**, cepat, dan bisa di-host statis gratis.
- Konten ditulis dalam Markdown oleh kontributor non-ahli, dan **divalidasi** saat build.
- Kode platform bisa **dibaca pelajar** sebagai contoh.
- Interaktivitas hanya dimuat di bagian yang membutuhkannya.

## Keputusan

Kita memakai **Astro** (garis rilis terkini, 7.x per Desember 2026) dengan **MDX** dan **content collections** (skema Zod). Komponen interaktif ditulis sebagai *island* dengan vanilla TypeScript atau web component kecil, tanpa framework UI.

Pengalaman belajar menjadi bagian dari keputusan ini:

- Setiap halaman wajib memenuhi target performa di [03 §Persyaratan non-fungsional](../03-fitur-platform.md#persyaratan-non-fungsional-semua-fitur) dan [08 §3.4](../08-roadmap-dan-rilis.md#34-performa). Target itu diperiksa di CI (Lighthouse CI).
- Bagian yang berat (playground dan SQL playground) wajib menampilkan indikator muat yang menjelaskan apa yang sedang terjadi, misalnya "Menyiapkan database… 60%". Layar tidak boleh diam tanpa keterangan.
- Animasi menghormati `prefers-reduced-motion` ([05](../05-design-system.md)).
- Di akhir Fase 1, situs diuji coba oleh 3–5 pemula. Temuan yang membuat mereka bingung, bosan, atau terganggu diperbaiki sebelum Fase 2.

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

**Pemicu evaluasi ulang:** kebutuhan render di server untuk v2 (Astro tetap bisa memakai adapter), perubahan lisensi/arah proyek Astro, atau hasil uji coba pemula menunjukkan bahwa situs terasa lambat atau mengganggu.

## Sumber

- Astro, Content Collections: <https://docs.astro.build/en/guides/content-collections/>
- Astro, Islands architecture: <https://docs.astro.build/en/concepts/islands/>
- Blog rilis Astro: <https://astro.build/blog/>
