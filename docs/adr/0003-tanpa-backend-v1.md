# ADR 0003: Jalankan v1 tanpa backend sendiri; simpan progress di localStorage

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Fitur akun, sinkronisasi, dan submit solusi butuh server, database, autentikasi, moderasi, dan kepatuhan UU PDP. Semua itu adalah pekerjaan besar dengan biaya operasional dan risiko keamanan. Di sisi lain, nilai inti v1 (materi, challenge, playground, autograder) bisa berjalan tanpa server.

## Keputusan

v1 adalah **situs statis**:
- Progress, XP, kartu ulasan, dan kode playground disimpan di **localStorage** dengan skema berversi + migrasi.
- Ada fitur **ekspor/impor JSON** supaya data tidak terkunci di satu browser.
- Penilaian challenge yang butuh server dijalankan di **GitHub Actions milik pelajar** ([ADR 0006](0006-autograder-github-actions.md)).
- Diskusi dan review sesama memakai **GitHub Discussions**.

Backend dibangun di v2 sebagai capstone resmi ([10-capstone](../10-capstone-end-to-end.md)).

**Cakupan "tanpa backend".** Yang tidak punya server adalah **situs Upskill**. Pelajar tetap belajar dan membangun backend di J7–J9, di laptop masing-masing atau di Codespaces. Hasil challenge dikirim lewat repo GitHub pelajar ([ADR 0006](0006-autograder-github-actions.md)), sehingga v1 tidak membutuhkan server, akun, atau database milik Upskill. Situs cukup di-host secara statis di GitHub Pages.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| BaaS (Supabase/Firebase) sejak v1 | Akun cepat tersedia | Data pribadi → kewajiban UU PDP, biaya, vendor lock-in sebelum produk terbukti | Ditunda ke v2 |
| Login dan unggah hasil challenge di situs Upskill sejak v1 | Hasil terkumpul di satu tempat, bisa dikomentari | Butuh server, database, akun, biaya bulanan, dan kewajiban UU PDP | Pengiriman lewat repo GitHub sudah cukup untuk v1. Fitur ini tetap di v2 (F24) |
| IndexedDB | Kapasitas besar | API lebih rumit | localStorage cukup untuk v1. Pindah ke IndexedDB jika data playground membesar |

## Konsekuensi

**Positif:** biaya nol, tidak menyimpan data pribadi (beban privasi minimal), dan permukaan serangan kecil.

**Negatif:** progress bisa hilang jika cache browser dibersihkan (dikurangi dengan pengingat untuk mencadangkan data), tidak ada sinkronisasi antarperangkat, dan klaim lencana tidak bisa diverifikasi oleh server.

**Pemicu evaluasi ulang:** permintaan sinkronisasi yang tinggi, atau kebutuhan verifikasi lencana untuk kemitraan.

## Sumber

- MDN, Web Storage API: <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API>
- MDN, Storage quotas and eviction criteria: <https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria>
