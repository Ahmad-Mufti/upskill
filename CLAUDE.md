# CLAUDE.md — Konvensi Proyek Upskill

Dokumen ini wajib dibaca oleh setiap sesi AI (dan kontributor manusia) sebelum mengubah apa pun di repository ini.

## Tentang proyek

Upskill adalah platform belajar berbahasa Indonesia yang membawa pemula sampai mampu membangun aplikasi web end-to-end seorang diri. Sumber kebenaran rencananya ada di `docs/`. **Baca `docs/00-visi.md` dan dokumen yang relevan sebelum menulis kode atau konten.**

## Status saat ini

Fase 0 (Blueprint). Belum ada kode aplikasi. Kode baru boleh ditulis setelah pemilik menyetujui blueprint dan Fase 1 dimulai (lihat `docs/08-roadmap-dan-rilis.md`).

## Bahasa & gaya

- Konten ditulis dalam Bahasa Indonesia baku yang luwes, mengikuti EYD V dan KBBI. Sapa pembaca dengan "kamu".
- Istilah teknis tidak diterjemahkan jika terjemahannya tidak lazim, misalnya *flexbox*, *event listener*, *commit*, *deploy*, dan *state*. Saat pertama muncul, istilah ditulis miring, lalu dijelaskan singkat dan dicatat di glosarium.
- Ikuti `docs/07-standar-konten.md`, terutama **kebijakan sumber, kutipan & parafrase**:
  - Setiap fakta teknis wajib punya sumber primer, dan bagian "Sumber" ditulis di akhir konten.
  - Kutipan langsung harus pendek, beratribusi, dan ditulis dalam bahasa asli beserta terjemahannya.
  - Parafrase ditulis dengan suara Upskill, bukan dengan meniru struktur kalimat penulis aslinya.
- **Dilarang menyalin** teks, desain, aset, atau brief dari situs rujukan (Frontend Mentor, roadmap.sh, CSS-Tricks, Material, dan lainnya). Situs rujukan hanya jadi inspirasi dan tautan bacaan lanjutan.
- Logo dan aset merek perusahaan tidak boleh disalin, termasuk di challenge "Recreate 1:1".

## Struktur repository

```
README.md, CLAUDE.md, CONTRIBUTING.md
docs/                 # blueprint (sumber kebenaran rencana)
  00..11-*.md
  komponen/           # spesifikasi per komponen UI
  templates/          # template konten
  adr/                # keputusan teknis (ADR)
challenges/           # (Fase 2+) satu folder per challenge: <id>-<slug>/, misalnya fe-001-kartu-profil/
src/                  # (Fase 1+) situs Astro
```

## Keputusan teknis

- Semua keputusan arsitektur dicatat sebagai ADR di `docs/adr/`.
- Untuk mengubah keputusan, buat ADR baru yang menggantikan ADR lama, lalu beri ADR lama status *Digantikan oleh* (*Superseded*).
- Jangan menambah dependensi atau layanan pihak ketiga tanpa ADR atau persetujuan pemilik.

## Git

- Pesan commit ditulis dalam Bahasa Indonesia, berbentuk kalimat perintah yang ringkas. Contoh: `Tambah spesifikasi komponen Dialog`.
- Satu commit untuk satu kelompok perubahan yang logis.
- Jangan membuat pull request kecuali diminta.
- Skema branch, PR, dan merge ada di [`CONTRIBUTING.md`](CONTRIBUTING.md). `main` adalah satu-satunya branch jangka panjang. Jangan commit langsung ke `main`.

## Kualitas

- Konten baru harus lolos checklist di `docs/07-standar-konten.md`.
- Kode solusi challenge harus semantik, aksesibel (lolos axe tanpa pelanggaran serius), aman, dan lulus `tests` miliknya sendiri.
- Gunakan skill yang tercantum di `docs/06-alur-kerja-ai.md` sesuai tahapnya. Contohnya: `perjelas-tulisan` untuk merapikan bahasa, `ui-review` untuk tampilan, dan `security-review` untuk kode backend.
