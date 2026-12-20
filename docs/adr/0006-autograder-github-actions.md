# ADR 0006: Nilai semua challenge dengan template repo + GitHub Actions + Codespaces

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Pemilik ingin pelajar belajar di Upskill, mengerjakan challenge di laptop sendiri, lalu mengirim hasilnya ke Upskill ([ADR 0002](0002-js-ts-end-to-end.md) aturan 4). Challenge FW, BE, OPS, SEC, TST, dan BYO juga butuh lingkungan sungguhan: Node.js, database, Docker, dan jaringan. Kebutuhan ini tidak bisa (atau tidak sepatutnya) dijalankan di browser. Di sisi lain, v1 tidak punya server ([ADR 0003](0003-tanpa-backend-v1.md)).

## Keputusan

- **Semua challenge**, di semua domain (FE, KMP, SQL, FW, BE, OPS, SEC, TST, BYO), punya **template repository** berisi starter, `tests/` resmi, checksum tes, dan workflow `upskill-grade.yml`. Domain yang butuh lingkungan server (FW, BE, OPS, SEC, TST, BYO) juga dilengkapi devcontainer.
- Pelajar memakai "Use this template" dan mengerjakannya di **laptop sendiri** atau di **GitHub Codespaces** (kuota gratis bulanan untuk akun personal).
- Penilaian berjalan di **GitHub Actions di repo pelajar**, dengan hasil di job summary + badge. Tes memeriksa perilaku, bukan alat yang dipakai ([ADR 0002](0002-js-ts-end-to-end.md) aturan 5).
- Playground di browser ([ADR 0004](0004-playground-iframe-codemirror.md), [ADR 0005](0005-sql-playground-browser.md)) menjalankan tes yang sama sebagai umpan balik cepat. Hasil resminya tetap dari repo pelajar.
- **Sumber template:**
  - Untuk FE, KMP, dan SQL, template dibangkitkan otomatis dari `challenges/<id>-<slug>/` (starter dan tes) saat rilis.
  - Untuk FW, BE, OPS, SEC, TST, dan BYO, template berasal dari folder `templates/` di root repo utama ([04 §5](../04-arsitektur-teknis.md#5-autograder)).
  - Keduanya disinkronkan otomatis ke repo template terpisah.
  - Folder `templates/` di root berbeda dari `docs/templates/`. Yang pertama berisi template repo autograder. Yang kedua berisi template konten (artikel, ADR, dan lainnya).

### Klaim hasil dan batas API GitHub

Pelajar menempelkan URL repo di situs, lalu browser membaca status workflow `upskill-grade` terakhir lewat GitHub REST API tanpa login. API ini membatasi jumlah permintaan per jam untuk **setiap alamat IP**. Pelajar yang memakai jaringan bersama, misalnya Wi-Fi kampus atau kantor, keluar ke internet lewat alamat yang sama sehingga berbagi satu jatah. Karena itu:

- Situs memeriksa **satu kali**, hanya saat pelajar menekan "Klaim selesai", lalu menyimpan hasilnya di browser. Tidak ada pemeriksaan berulang di latar belakang.
- Bila jatah habis, situs menampilkan **pesan yang ramah** beserta perkiraan waktu coba lagi, dan menegaskan bahwa hasil tes tetap aman di repo pelajar.
- Angka batas yang pasti dicek di dokumentasi resmi GitHub sebelum Fase 2, lalu dicatat di [04 §5](../04-arsitektur-teknis.md#5-autograder).

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| GitHub Classroom | Dibuat untuk tugas, ada dasbor pengajar | Berorientasi kelas/pengajar, kurang cocok untuk belajar mandiri terbuka | Pola autograder-nya kita adopsi tanpa ketergantungan |
| WebContainers di browser | Tanpa instalasi | Lisensi produksi komersial, tidak mendukung Postgres/Docker | Tidak mencakup kebutuhan DB/DevOps |
| Runner server sendiri | Kontrol penuh, verifikasi tepercaya | Butuh backend + sandbox yang aman | Dijadwalkan di v2 |
| Penilaian resmi FE dan SQL di playground browser | Umpan balik instan, tanpa Git | Pelajar tidak terbiasa bekerja di laptop dan repo sendiri | Playground tetap dipakai sebagai umpan balik cepat |

## Konsekuensi

**Positif:**
- Pelajar terbiasa dengan alur kerja nyata (laptop sendiri, Git, CI, repo publik sebagai portofolio).
- Satu alur penilaian untuk semua challenge, sehingga lebih sederhana dirawat.
- Biaya Upskill nol.

**Negatif / biaya:**
- Pelajar butuh akun GitHub dan harus memahami Git dasar sebelum challenge pertama. J0.4 mengajarkannya lebih dulu.
- Umpan balik resmi lebih lambat daripada playground, karena menunggu GitHub Actions selesai. Ini dikurangi dengan umpan balik cepat di playground.
- Kuota Actions/Codespaces bisa habis (repo publik umumnya mendapat menit Actions gratis, tetapi cek kebijakan terkini).
- Klaim hasil bisa gagal sementara di jaringan bersama karena batas API GitHub.
- Tes bisa diakali dengan memodifikasi workflow. Checksum mengurangi risiko ini, tetapi tidak menghapusnya. Lencana v1 adalah bukti personal, bukan sertifikasi.

**Yang harus dipantau (pemicu evaluasi ulang):**
- Perubahan kebijakan kuota atau batas API GitHub.
- Banyak laporan klaim gagal karena batas API.
- Kebutuhan verifikasi tepercaya (v2).

## Sumber

- GitHub, About billing for GitHub Actions: <https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions>
- GitHub, Rate limits for the REST API: <https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api>
- GitHub Codespaces, billing: <https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-codespaces/about-billing-for-github-codespaces>
- Creating a template repository: <https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository>
- Workflow job summaries: <https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/workflow-commands-for-github-actions#adding-a-job-summary>
- Dev Containers: <https://containers.dev/>
