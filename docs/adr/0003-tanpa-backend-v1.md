# ADR 0003: Jalankan v1 tanpa backend sendiri; simpan progress di localStorage

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Fitur akun, sinkronisasi, dan submit solusi butuh server, database, autentikasi, moderasi, dan kepatuhan UU PDP. Semua itu adalah pekerjaan besar dengan biaya operasional dan risiko keamanan. Di sisi lain, nilai inti v1 (materi, challenge, playground, autograder) bisa berjalan tanpa server.

## Keputusan

v1 adalah **situs statis**:
- Progress, XP, kartu ulasan, dan kode playground disimpan di **localStorage** dengan skema berversi + migrasi.
- Progress dijaga dengan tiga lapis (lihat **Menjaga progress** di bawah), supaya data tidak terkunci di satu browser.
- Penilaian challenge yang butuh server dijalankan di **GitHub Actions milik pelajar** ([ADR 0006](0006-autograder-github-actions.md)).
- Diskusi dan review sesama memakai **GitHub Discussions**.

Backend dibangun di v2 sebagai capstone resmi ([10-capstone](../10-capstone-end-to-end.md)).

**Cakupan "tanpa backend".** Yang tidak punya server adalah **situs Upskill**. Pelajar tetap belajar dan membangun backend di J7–J9, di laptop masing-masing atau di Codespaces. Hasil challenge dikirim lewat repo GitHub pelajar ([ADR 0006](0006-autograder-github-actions.md)), sehingga v1 tidak membutuhkan server, akun, atau database milik Upskill. Situs cukup di-host secara statis di GitHub Pages.

### Menjaga progress

Perjalanan seluruh jalur bisa memakan hampir dua tahun, sehingga progress yang hanya ada di satu browser terlalu rapuh. v1 memakai tiga lapis:

- **B. Lindungi data di browser.** Situs meminta penyimpanan persisten (`navigator.storage.persist()`) supaya data tidak dihapus browser saat ruang penyimpanan penuh.
- **C. Repo pelajar adalah sumber kebenaran hasil challenge.** Hasil challenge bisa dibangun ulang dari hasil tes di repo GitHub pelajar. Browser hanya menyimpan salinannya.
- **D. Cadangan lengkap di repo pelajar (pilihan).** Situs membuat berkas `upskill-progress.json`, lalu pelajar meng-commit-nya ke repo latihan. Berkas ini memulihkan data yang tidak bisa diambil dari hasil tes: modul, kartu ulasan, XP, dan pengaturan.

Empat aturan menjaga agar tiga lapis ini tidak membingungkan pelajar:

1. **Satu tombol simpan, satu tombol pulihkan.** Pelajar hanya melihat tombol **Cadangkan**, yang mengunduh berkas cadangan beserta petunjuk singkat untuk meng-commit-nya, dan tombol **Pulihkan**, yang cukup meminta username GitHub lalu membaca hasil tes (C) dan berkas cadangan (D) bila ada.
2. **Hasil challenge selalu berasal dari hasil tes**, tidak pernah dari berkas cadangan. Bila keduanya bertentangan, hasil tes yang menang.
3. **Berkas cadangan berisi data seminimal mungkin:** tanggal tanpa jam, dan tanpa kode playground. Sebelum meng-commit, pelajar diberi tahu bahwa berkas ini bisa dibaca siapa saja di repo publik.
4. **Cadangan bersifat pilihan.** Situs mengingatkan pelajar pada momen yang wajar, misalnya setelah mendapat lencana, dan menampilkan tanggal cadangan terakhir. Tidak ada pop-up berkala.

Lapis C bergantung pada bentuk repo. Karena latihan kecil dikumpulkan dalam satu repo per domain ([ADR 0006](0006-autograder-github-actions.md)), pemulihan cukup membaca beberapa repo, bukan ratusan.

### Hasil verifikasi (2026-12-20)

- **`navigator.storage.persist()`** didukung Chrome 55+, Firefox 57+, dan Safari 15.2+. Firefox menampilkan pop-up izin kepada pengguna. Chrome, Edge, dan Safari memutuskan sendiri tanpa pop-up, berdasarkan riwayat interaksi pengguna dengan situs. Karena itu situs **tidak** memanggilnya pada kunjungan pertama, tetapi pada momen yang bermakna, yaitu saat pelajar menyelesaikan modul pertamanya. Dengan begitu pelajar Firefox tidak disambut pop-up, dan Chrome lebih mungkin menyetujuinya.
- **Penyimpanan persisten hanya melindungi dari penghapusan saat ruang disk penuh.** Data tetap terhapus bila pelajar membersihkan data browser sendiri.
- **Safari menghapus data buatan skrip**, termasuk localStorage, bila situs tidak disentuh (klik atau ketuk) selama tujuh hari pemakaian browser dan pencegahan pelacakan aktif. **`persist()` tidak mencegah penghapusan ini.** Di kode sumber WebKit, `persist()` hanya menjawab `true` bila situs sudah masuk daftar pengecualian milik Safari, dan memanggilnya tidak menambahkan situs ke daftar itu. Daftar itu diisi oleh Safari sendiri (aplikasi web yang dipasang ke layar utama, domain yang dikelola perangkat, atau situs yang dipilih Safari dengan aturan yang tidak dipublikasikan). Uji di Safari 27.2 (macOS 26.7) cocok dengan temuan ini: `persist()` menjawab `false`. Karena itu kita anggap pelajar Safari yang tidak membuka Upskill selama tujuh hari pemakaian browser **bisa kehilangan data browser**. Lapis C memulihkan hasil challenge-nya, dan lapis D memulihkan sisanya bila ia pernah mencadangkan.

### Browser kerja: Chrome, Firefox, atau Edge (diputuskan pemilik 2026-12-20)

Pengingat yang muncul saat pelajar membuka situs tidak menolong, karena data justru hilang saat pelajar *tidak* membukanya. Perlindungannya harus sudah ada sebelum jeda. Karena itu:

1. **J0.3 menyarankan Chrome, Firefox, atau Edge sebagai browser kerja** di laptop, dipasang bersama editor, Node.js, dan Git ([ADR 0002](0002-js-ts-end-to-end.md) aturan 4). Ketiganya tidak punya aturan tujuh hari, dan DevTools-nya dipakai sepanjang materi.
2. **Pelajar yang membuka Upskill di Safari mendapat penjelasan satu kali, pada kunjungan pertama**, sebelum ada progress yang bisa hilang. Penjelasan itu menyebut risikonya, menyarankan pindah browser, dan menyebut tombol Cadangkan bagi yang tetap memakai Safari. Situs tidak menghalangi Safari dan tidak mengulang penjelasan itu.
3. Safari tetap didukung: semua fitur situs tetap berjalan di Safari, hanya penyimpanannya yang berisiko.
- **Membaca berkas mentah di repo GitHub publik** dari browser diperbolehkan: `raw.githubusercontent.com` mengirim `Access-Control-Allow-Origin: *` (dicoba langsung). Berkasnya di-cache sampai 5 menit (`max-age=300`), jadi Pulihkan tepat setelah commit bisa membaca versi lama. Pesan di tombol Pulihkan menyebut hal ini.
- **Batas GitHub REST API tanpa login** adalah **60 permintaan per jam per alamat IP**. `api.github.com` juga mengizinkan dibaca dari browser (CORS) dan mengirim sisa jatah lewat header `X-RateLimit-Remaining`. Satu repo butuh dua permintaan (run terakhir lalu daftar job-nya, [ADR 0006](0006-autograder-github-actions.md)). Pemulihan sekitar 15 repo memakan kira-kira 31 permintaan, separuh jatah sejam. Karena itu Pulihkan membaca sisa jatah sebelum setiap repo, berhenti dengan rapi bila jatah tidak cukup, menyimpan repo yang sudah terbaca, lalu melanjutkan sisanya saat tombol ditekan lagi.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| BaaS (Supabase/Firebase) sejak v1 | Akun cepat tersedia | Data pribadi → kewajiban UU PDP, biaya, vendor lock-in sebelum produk terbukti | Ditunda ke v2 |
| Login dan unggah hasil challenge di situs Upskill sejak v1 | Hasil terkumpul di satu tempat, bisa dikomentari | Butuh server, database, akun, biaya bulanan, dan kewajiban UU PDP | Pengiriman lewat repo GitHub sudah cukup untuk v1. Fitur ini tetap di v2 (F24) |
| Hanya localStorage + ekspor/impor JSON manual | Paling sederhana | Pemula jarang ingat mengekspor. Satu kali membersihkan data browser menghapus semuanya | Diganti tiga lapis B, C, dan D |
| Akun dan server untuk sinkronisasi sejak v1 | Sinkronisasi otomatis antarperangkat | Biaya bulanan (sekitar US$6–35 per Desember 2026), Upskill menjadi pengendali data pribadi menurut UU PDP, permukaan serangan baru, perawatan server, dan rilis pertama mundur | Ditunda ke v2. Capstone v2 tetap membangunnya |
| Pengingat khusus Safari pada momen wajar, misalnya setelah mendapat lencana | Murah, tidak mengubah alat pelajar | Pengingat hanya muncul saat situs dibuka, padahal data hilang saat situs tidak dibuka selama tujuh hari | Datang terlambat. Diganti penjelasan sekali di kunjungan pertama + saran browser kerja |
| Aplikasi web yang dipasang ke layar utama atau Dock | Menurut kode WebKit dikecualikan dari aturan tujuh hari, juga di iPhone | Belum terbukti di perangkat sungguhan, fitur baru yang butuh ADR, pelajar harus memasangnya sendiri | Disimpan sebagai pilihan berikutnya (pemicu evaluasi ulang) |
| Menerima risiko Safari tanpa tindakan tambahan | Tanpa kerja tambahan | Pelajar Safari yang libur seminggu tanpa mencadangkan kehilangan modul, kartu ulasan, dan XP tanpa peringatan | Kerugiannya terlalu besar untuk perjalanan hampir dua tahun |
| IndexedDB | Kapasitas besar | API lebih rumit | localStorage cukup untuk v1. Pindah ke IndexedDB jika data playground membesar |

## Konsekuensi

**Positif:** biaya nol, tidak menyimpan data pribadi (beban privasi minimal), dan permukaan serangan kecil.

**Negatif:**
- Pelajar yang tidak pernah mencadangkan lalu membersihkan data browser tetap kehilangan modul, kartu ulasan, dan XP. Hasil challenge-nya bisa dipulihkan dari GitHub.
- Pindah perangkat butuh langkah Pulihkan, tidak otomatis.
- Berkas cadangan di repo publik bisa dibaca orang lain.
- Pemulihan bisa gagal sementara karena batas API GitHub. Pemulihan banyak repo di jaringan bersama bisa butuh lebih dari satu jam.
- Pelajar yang tetap memakai Safari bisa kehilangan data browser setelah tujuh hari pemakaian browser tanpa membuka Upskill. `persist()` tidak mencegahnya.
- Di iPhone dan iPad, browser lain kemungkinan juga memakai mesin WebKit, jadi saran pindah browser belum tentu menolong di sana. Ini belum diverifikasi. Tempat kerja utama pelajar adalah laptop, tetapi pelajar yang sering membaca di ponsel tetap berisiko.
- J0.3 bertambah satu langkah, padahal di titik itu pemula paling mudah berhenti.
- Klaim lencana tidak bisa diverifikasi oleh server.

**Pemicu evaluasi ulang:** banyak laporan progress yang hilang (terutama dari Safari, iPhone, atau iPad; aplikasi web yang dipasang ke layar utama menjadi pilihan berikutnya karena kode WebKit mengecualikannya dari aturan tujuh hari), permintaan sinkronisasi yang tinggi, atau kebutuhan verifikasi lencana untuk kemitraan.

## Sumber

- MDN, Web Storage API: <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API>
- MDN, `StorageManager.persist()`: <https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist>
- GitHub, Rate limits for the REST API: <https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api>
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi: <https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022>
- Supabase, Pricing: <https://supabase.com/pricing>
- MDN, Storage quotas and eviction criteria: <https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria> (dibaca lewat repo `mdn/content`, 2026-12-20)
- WebKit, `NetworkStorageManager::persist` dan `ResourceLoadStatisticsStore::domainsExemptFromWebsiteDataDeletion` (commit `aa9be125`, 2026-12-20): <https://github.com/WebKit/WebKit/blob/main/Source/WebKit/NetworkProcess/storage/NetworkStorageManager.cpp>, <https://github.com/WebKit/WebKit/blob/main/Source/WebKit/NetworkProcess/Classifier/ResourceLoadStatisticsStore.cpp>
- MDN browser-compat-data, `StorageManager.persist`: <https://github.com/mdn/browser-compat-data/blob/main/api/StorageManager.json>
- GitHub REST API, workflow runs dan workflow jobs ("Anyone with read access to the repository can use this endpoint"): <https://docs.github.com/en/rest/actions/workflow-runs>, <https://docs.github.com/en/rest/actions/workflow-jobs>
