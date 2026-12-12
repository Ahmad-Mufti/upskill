# ADR 0003: Jalankan v1 tanpa backend sendiri; simpan progress di localStorage

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12

## Konteks

Fitur akun, sinkronisasi, dan submit solusi butuh server, database, autentikasi, moderasi, dan kepatuhan UU PDP. Semua itu adalah pekerjaan besar dengan biaya operasional dan risiko keamanan. Di sisi lain, nilai inti v1 (materi, challenge, playground, autograder) bisa berjalan tanpa server.

## Keputusan

v1 adalah **situs statis**:
- Progress, XP, kartu ulasan, dan kode playground disimpan di **localStorage** dengan skema berversi + migrasi.
- Ada fitur **ekspor/impor JSON** supaya data tidak terkunci di satu browser.
- Penilaian challenge yang butuh server dijalankan di **GitHub Actions milik pelajar** ([ADR 0006](0006-autograder-github-actions.md)).
- Diskusi dan review sesama memakai **GitHub Discussions**.

Backend dibangun di v2 sebagai capstone resmi ([10-capstone](../10-capstone-end-to-end.md)).

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| BaaS (Supabase/Firebase) sejak v1 | Akun cepat tersedia | Data pribadi → kewajiban UU PDP, biaya, vendor lock-in sebelum produk terbukti | Ditunda ke v2 |
| IndexedDB | Kapasitas besar | API lebih rumit | localStorage cukup untuk v1. Pindah ke IndexedDB jika data playground membesar |

## Konsekuensi

**Positif:** biaya nol, tidak menyimpan data pribadi (beban privasi minimal), dan permukaan serangan kecil.

**Negatif:** progress bisa hilang jika cache browser dibersihkan (dikurangi dengan pengingat untuk mencadangkan data), tidak ada sinkronisasi antarperangkat, dan klaim lencana tidak bisa diverifikasi oleh server.

**Pemicu evaluasi ulang:** permintaan sinkronisasi yang tinggi, atau kebutuhan verifikasi lencana untuk kemitraan.

## Sumber

- MDN, Web Storage API: <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API>
- MDN, Storage quotas and eviction criteria: <https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria>
