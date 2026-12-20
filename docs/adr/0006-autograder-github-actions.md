# ADR 0006: Nilai semua challenge dengan template repo + GitHub Actions + Codespaces

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Pemilik ingin pelajar belajar di Upskill, mengerjakan challenge di laptop sendiri, lalu mengirim hasilnya ke Upskill ([ADR 0002](0002-js-ts-end-to-end.md) aturan 4). Challenge FW, BE, OPS, SEC, TST, dan BYO juga butuh lingkungan sungguhan: Node.js, database, Docker, dan jaringan. Kebutuhan ini tidak bisa (atau tidak sepatutnya) dijalankan di browser. Di sisi lain, v1 tidak punya server ([ADR 0003](0003-tanpa-backend-v1.md)).

## Keputusan

### Dua bentuk repo

Pelajar mengerjakan challenge di repo GitHub miliknya, dalam dua bentuk:

- **Repo latihan per domain.** Latihan kecil yang lingkungan tesnya sama dikumpulkan dalam satu repo, dengan satu folder untuk setiap challenge (`<id>-<slug>/`). Contohnya `upskill-frontend` untuk FE dan KMP, serta `upskill-sql` untuk SQL. Pelajar membuat repo ini sekali dari template, lalu menambahkan challenge baru ke dalamnya.
- **Repo proyek.** Satu repo untuk satu challenge, hanya bila challenge itu memenuhi salah satu kriteria berikut:
  - hasilnya layak dipamerkan sebagai portofolio, misalnya BYO dan capstone, atau
  - butuh lingkungan khusus, misalnya GitHub Pages (ORI-001), pull request (ORI-002), workflow buatan pelajar di root repo, URL live, *secret* repo, riwayat Git yang menjadi bahan latihan, atau service di luar lingkungan bersama repo latihan domainnya.
- **Repo proyek berlanjut** (jenis khusus repo proyek). Satu repo proyek untuk **rangkaian** challenge yang mengolah aplikasi yang sama tahap demi tahap. Saat ini hanya satu: rangkaian OPS-002 sampai OPS-012, yang dimulai dari aplikasi BE-003 milik pelajar (atau solusi referensi Upskill bila BE-003 pelajar belum lulus). Setiap tahap dinilai sebagai satu job, seperti repo latihan. Tes tahap lama tetap dijalankan, sehingga perubahan di tahap baru tidak boleh merusak tahap sebelumnya. Rangkaian baru hanya boleh dibuat bila semua challenge di dalamnya mengolah aplikasi yang sama.

Lingkungan bersama setiap repo latihan:

| Repo latihan | Domain | Lingkungan tes |
|---|---|---|
| `upskill-frontend` | FE, KMP | Node.js + Playwright |
| `upskill-sql` | SQL | Node.js + PGlite, lalu PostgreSQL mulai SQL-005 |
| `upskill-framework` | FW | Node.js + Playwright, satu `package.json` per folder |
| `upskill-backend` | BE | Node.js + PostgreSQL + Redis |
| `upskill-security` | SEC | Node.js + PostgreSQL |
| `upskill-testing` | TST | Node.js + PostgreSQL + Playwright, ditambah k6 untuk TST-005 |
| `upskill-ops` | OPS | Shell Linux (Ubuntu) |

Pembagian setiap challenge dicatat sebagai kolom "Repo" di [02-katalog-challenge](../02-katalog-challenge.md).

### Mengerjakan dan menilai

- Pelajar mengerjakan challenge di **laptop sendiri** atau di **GitHub Codespaces** (kuota gratis bulanan untuk akun personal). Repo yang butuh lingkungan server dilengkapi devcontainer.
- **Challenge baru di repo latihan** diambil dengan tombol **Unduh starter** (.zip), lalu foldernya disalin ke repo latihan. Menarik challenge dari repo Upskill dengan `git pull upstream` diajarkan belakangan sebagai cara lanjutan.
- **Tes resmi diambil dari repo Upskill** setiap kali workflow `upskill-grade.yml` berjalan, dengan versi tes yang dikunci per challenge. Salinan `tests/` di repo pelajar hanya untuk dijalankan di laptop dan tidak dipakai untuk menilai. Cara ini menggantikan checksum, yang tidak bisa mencegah pelajar mengubah tes sekaligus checksum-nya.
- Di repo latihan, workflow menjalankan tes **setiap folder challenge** pada setiap push, dengan satu job untuk setiap challenge. Dengan begitu, status semua challenge bisa dibaca dari commit terakhir.
- Hasilnya ditulis di job summary dan badge. Tes memeriksa perilaku, bukan alat yang dipakai ([ADR 0002](0002-js-ts-end-to-end.md) aturan 5).
- Playground di browser ([ADR 0004](0004-playground-iframe-codemirror.md), [ADR 0005](0005-sql-playground-browser.md)) menjalankan tes yang sama sebagai umpan balik cepat. Hasil resminya tetap dari repo pelajar.

### Sumber template

- Template repo latihan dibangkitkan otomatis dari folder `challenges/<id>-<slug>/` saat rilis.
- Template repo proyek berasal dari folder `templates/` di root repo utama ([04 §5](../04-arsitektur-teknis.md#5-autograder)).
- Keduanya disinkronkan otomatis ke repo template terpisah: `upskill-<domain>` untuk repo latihan dan `upskill-<id>` untuk repo proyek. Repo proyek berlanjut memakai id challenge pertamanya, misalnya `upskill-ops-002`.
- Folder `templates/` di root berbeda dari `docs/templates/`. Yang pertama berisi template repo proyek. Yang kedua berisi template konten (artikel, ADR, dan lainnya).

### Klaim hasil dan batas API GitHub

Pelajar menempelkan URL repo di situs, lalu browser membaca status workflow `upskill-grade` terakhir lewat GitHub REST API tanpa login. Untuk repo latihan, satu pemeriksaan membaca status semua challenge di repo itu sekaligus. Pemulihan progress ([ADR 0003](0003-tanpa-backend-v1.md), lapis C) memakai cara yang sama. API ini membatasi jumlah permintaan per jam untuk **setiap alamat IP**. Pelajar yang memakai jaringan bersama, misalnya Wi-Fi kampus atau kantor, keluar ke internet lewat alamat yang sama sehingga berbagi satu jatah. Karena itu:

- Situs memeriksa **satu kali**, hanya saat pelajar menekan "Klaim selesai", lalu menyimpan hasilnya di browser. Tidak ada pemeriksaan berulang di latar belakang.
- Bila jatah habis, situs menampilkan **pesan yang ramah** beserta perkiraan waktu coba lagi, dan menegaskan bahwa hasil tes tetap aman di repo pelajar.
- **Angka batasnya (dicek 2026-12-20): 60 permintaan per jam per alamat IP** untuk permintaan tanpa login. Endpoint daftar workflow run dan daftar job boleh dipanggil tanpa login untuk repo publik, dan `api.github.com` mengizinkan dipanggil dari browser (CORS). Satu klaim butuh **dua permintaan**: run `upskill-grade` terakhir di branch utama, lalu daftar job run itu, yang berisi status setiap challenge. Satu Wi-Fi bersama karena itu cukup untuk sekitar 30 klaim per jam.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| GitHub Classroom | Dibuat untuk tugas, ada dasbor pengajar | Berorientasi kelas/pengajar, kurang cocok untuk belajar mandiri terbuka | Pola autograder-nya kita adopsi tanpa ketergantungan |
| WebContainers di browser | Tanpa instalasi | Lisensi produksi komersial, tidak mendukung Postgres/Docker | Tidak mencakup kebutuhan DB/DevOps |
| Runner server sendiri | Kontrol penuh, verifikasi tepercaya | Butuh backend + sandbox yang aman | Dijadwalkan di v2 |
| Satu repo untuk setiap challenge | Setiap challenge terisolasi, workflow sederhana | Lebih dari 100 repo per pelajar, langkah yang sama diulang terus, profil GitHub penuh latihan kecil, pemulihan progress butuh ratusan permintaan API, dan Upskill merawat lebih dari 100 template | Diganti dua bentuk repo |
| Satu repo untuk semua challenge | Paling sedikit repo | FE, SQL, dan backend butuh lingkungan tes yang berbeda, sehingga satu workflow menjadi rumit. Challenge seperti ORI-001 dan ORI-002 tetap butuh repo sendiri | Dikumpulkan per domain saja |
| Satu repo per jalur | Mengikuti urutan belajar | Satu challenge bisa dipakai di beberapa jalur, dan satu jalur bisa memuat beberapa domain dengan lingkungan tes berbeda | Domain lebih stabil sebagai pengelompok |
| Satu repo proyek untuk setiap challenge OPS-002 sampai OPS-012 | Sesuai aturan satu repo proyek untuk satu challenge | Lebih dari sepuluh repo yang semuanya menyalin aplikasi BE-003, langkah setup diulang, portofolio terpecah | Diganti repo proyek berlanjut |
| OPS dalam repo latihan `upskill-ops` | Repo lebih sedikit | Workflow OPS-004 harus berada di root repo, dan OPS-005/006 butuh URL live, sehingga tidak cocok dengan pola satu folder per challenge | Hanya OPS-001 yang masuk repo latihan |
| Penilaian resmi FE dan SQL di playground browser | Umpan balik instan, tanpa Git | Pelajar tidak terbiasa bekerja di laptop dan repo sendiri | Playground tetap dipakai sebagai umpan balik cepat |

## Konsekuensi

**Positif:**
- Pelajar terbiasa dengan alur kerja nyata (laptop sendiri, Git, CI, repo publik sebagai portofolio).
- Pelajar hanya membuat beberapa repo latihan dan sejumlah kecil repo proyek. Profil GitHub-nya menonjolkan proyek yang layak dipamerkan.
- Tes resmi tidak bergantung pada salinan di repo pelajar.
- Biaya Upskill nol.

**Negatif / biaya:**
- Pelajar butuh akun GitHub dan harus memahami Git dasar sebelum challenge pertama. J0.4 mengajarkannya lebih dulu.
- Umpan balik resmi lebih lambat daripada playground, karena menunggu GitHub Actions selesai. Ini dikurangi dengan umpan balik cepat di playground.
- Kuota Actions/Codespaces bisa habis (repo publik umumnya mendapat menit Actions gratis, tetapi cek kebijakan terkini).
- Klaim hasil bisa gagal sementara di jaringan bersama karena batas API GitHub.
- Ada dua pola repo yang harus dipahami pelajar. Keduanya dijelaskan di J0.4. Repo proyek berlanjut dijelaskan di awal OPS-002.
- Di repo proyek berlanjut, tahap yang rusak bisa ikut menggagalkan tahap berikutnya, dan tes harus ditulis supaya tahap lama tetap lulus saat aplikasinya berkembang. Penulis tes menguji perilaku yang bertahan antartahap, misalnya health endpoint, bukan isi berkas tertentu.
- Pemeriksaan URL live (OPS-005, OPS-006) bergantung pada server yang masih hidup. Pelajar wajar mematikan servernya setelah selesai, terutama VPS berbayar. Usulan: setelah klaim berhasil, pelajar menandai tahap itu "diarsipkan" di `upskill.json`, lalu workflow melewati pemeriksaan live-nya dan pemulihan memakai run terakhir yang lulus untuk tahap itu. Usulan ini dirinci di Fase 2, saat template rangkaian OPS dibuat.
- Mengambil challenge baru lewat .zip adalah langkah manual, dan pelajar bisa salah meletakkan folder. Workflow memberi pesan yang jelas bila struktur folder tidak dikenali.
- Workflow repo latihan lebih rumit karena melaporkan hasil per challenge. Durasinya bertambah seiring jumlah challenge. Bila terlalu lama, workflow diubah agar hanya menilai folder yang berubah, lewat ADR baru.
- Penilaian bergantung pada repo Upskill yang harus selalu bisa diakses. Tes yang diperbarui tidak mengubah hasil lama karena versinya dikunci per challenge.
- Tes tetap bisa diakali dengan memodifikasi workflow. Lencana v1 adalah bukti personal, bukan sertifikasi.

**Yang harus dipantau (pemicu evaluasi ulang):**
- Perubahan kebijakan kuota atau batas API GitHub.
- Banyak laporan klaim gagal karena batas API.
- Kebutuhan verifikasi tepercaya (v2).
- Durasi workflow repo latihan yang terlalu lama.

## Sumber

- GitHub, About billing for GitHub Actions: <https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions>
- GitHub, Rate limits for the REST API: <https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api>
- GitHub Codespaces, billing: <https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-codespaces/about-billing-for-github-codespaces>
- Creating a template repository: <https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository>
- Workflow job summaries: <https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/workflow-commands-for-github-actions#adding-a-job-summary>
- Dev Containers: <https://containers.dev/>
