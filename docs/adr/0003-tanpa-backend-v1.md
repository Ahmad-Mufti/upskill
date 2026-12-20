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

Lapis C bergantung pada bentuk repo latihan. Jika setiap challenge punya repo sendiri, pemulihan butuh ratusan permintaan ke GitHub API dan mudah terkena batasnya. Keputusan bentuk repo (ADR 0006) harus memperhitungkan hal ini.

**Belum diverifikasi (dicek sebelum ADR ini diterima):**
- dukungan dan perilaku `navigator.storage.persist()` di browser utama,
- apakah browser boleh membaca berkas mentah di repo GitHub publik secara langsung (CORS), dan
- angka batas GitHub REST API tanpa autentikasi.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| BaaS (Supabase/Firebase) sejak v1 | Akun cepat tersedia | Data pribadi → kewajiban UU PDP, biaya, vendor lock-in sebelum produk terbukti | Ditunda ke v2 |
| Login dan unggah hasil challenge di situs Upskill sejak v1 | Hasil terkumpul di satu tempat, bisa dikomentari | Butuh server, database, akun, biaya bulanan, dan kewajiban UU PDP | Pengiriman lewat repo GitHub sudah cukup untuk v1. Fitur ini tetap di v2 (F24) |
| Hanya localStorage + ekspor/impor JSON manual | Paling sederhana | Pemula jarang ingat mengekspor. Satu kali membersihkan data browser menghapus semuanya | Diganti tiga lapis B, C, dan D |
| Akun dan server untuk sinkronisasi sejak v1 | Sinkronisasi otomatis antarperangkat | Biaya bulanan (sekitar US$6–35 per Desember 2026), Upskill menjadi pengendali data pribadi menurut UU PDP, permukaan serangan baru, perawatan server, dan rilis pertama mundur | Ditunda ke v2. Capstone v2 tetap membangunnya |
| IndexedDB | Kapasitas besar | API lebih rumit | localStorage cukup untuk v1. Pindah ke IndexedDB jika data playground membesar |

## Konsekuensi

**Positif:** biaya nol, tidak menyimpan data pribadi (beban privasi minimal), dan permukaan serangan kecil.

**Negatif:**
- Pelajar yang tidak pernah mencadangkan lalu membersihkan data browser tetap kehilangan modul, kartu ulasan, dan XP. Hasil challenge-nya bisa dipulihkan dari GitHub.
- Pindah perangkat butuh langkah Pulihkan, tidak otomatis.
- Berkas cadangan di repo publik bisa dibaca orang lain.
- Pemulihan bisa gagal sementara karena batas API GitHub.
- Klaim lencana tidak bisa diverifikasi oleh server.

**Pemicu evaluasi ulang:** banyak laporan progress yang hilang, permintaan sinkronisasi yang tinggi, atau kebutuhan verifikasi lencana untuk kemitraan.

## Sumber

- MDN, Web Storage API: <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API>
- MDN, `StorageManager.persist()`: <https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist>
- GitHub, Rate limits for the REST API: <https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api>
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi: <https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022>
- Supabase, Pricing: <https://supabase.com/pricing>
- MDN, Storage quotas and eviction criteria: <https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria>
