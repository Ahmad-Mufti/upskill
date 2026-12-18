# ADR 0006: Nilai challenge backend/DevOps dengan template repo + GitHub Actions + Codespaces

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12

## Konteks

Challenge FW, BE, OPS, SEC, TST, dan BYO butuh lingkungan sungguhan: Node.js, database, Docker, dan jaringan. Kebutuhan ini tidak bisa (atau tidak sepatutnya) dijalankan di browser. Di sisi lain, v1 tidak punya server ([ADR 0003](0003-tanpa-backend-v1.md)).

## Keputusan

- Setiap challenge punya **template repository** berisi starter, `tests/` resmi, checksum tes, devcontainer, dan workflow `upskill-grade.yml`.
- Pelajar memakai "Use this template" dan mengerjakannya di **lokal** atau **GitHub Codespaces** (kuota gratis bulanan untuk akun personal).
- Penilaian berjalan di **GitHub Actions di repo pelajar**, dengan hasil di job summary + badge.
- Situs membaca status workflow terakhir lewat GitHub REST API publik saat pelajar mengklaim penyelesaian.
- Sumber kebenaran template ada di `templates/` repo utama dan disinkronkan otomatis ke repo template terpisah.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| GitHub Classroom | Dibuat untuk tugas, ada dasbor pengajar | Berorientasi kelas/pengajar, kurang cocok untuk belajar mandiri terbuka | Pola autograder-nya kita adopsi tanpa ketergantungan |
| WebContainers di browser | Tanpa instalasi | Lisensi produksi komersial, tidak mendukung Postgres/Docker | Tidak mencakup kebutuhan DB/DevOps |
| Runner server sendiri | Kontrol penuh, verifikasi tepercaya | Butuh backend + sandbox yang aman | Dijadwalkan di v2 |

## Konsekuensi

**Positif:** pelajar terbiasa dengan alur kerja nyata (Git, CI, repo publik sebagai portofolio), dan biaya Upskill nol.

**Negatif:**
- Pelajar butuh akun GitHub.
- Kuota Actions/Codespaces bisa habis (repo publik umumnya mendapat menit Actions gratis, tetapi cek kebijakan terkini).
- Tes bisa diakali dengan memodifikasi workflow. Checksum mengurangi risiko ini, tetapi tidak menghapusnya. Lencana v1 adalah bukti personal, bukan sertifikasi.

**Pemicu evaluasi ulang:** perubahan kebijakan kuota GitHub, atau kebutuhan verifikasi tepercaya (v2).

## Sumber

- GitHub, About billing for GitHub Actions: <https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions>
- GitHub Codespaces, billing: <https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-codespaces/about-billing-for-github-codespaces>
- Creating a template repository: <https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository>
- Workflow job summaries: <https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/workflow-commands-for-github-actions#adding-a-job-summary>
- Dev Containers: <https://containers.dev/>
