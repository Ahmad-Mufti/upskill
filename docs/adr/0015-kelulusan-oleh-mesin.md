# ADR 0015: Putuskan kelulusan dengan mesin dan soal otomatis dari kode pelajar

- **Status:** Diusulkan
- **Tanggal:** 2026-12-25

## Konteks

Pemilik ingin pelajar menyerahkan bukti untuk mengajukan status lulus, tetapi tidak mungkin memeriksa karya setiap orang satu per satu. Keputusan harus dibuat mesin, dengan sedikit pertanyaan kepada pelajar.

Pengujian resmi ([ADR 0014](0014-pengujian-resmi-bertanda-tangan.md)) membuktikan bahwa kode lolos tes. Pengujian itu tidak membuktikan bahwa pelajar memahaminya. Solusi challenge terbuka untuk umum ([ADR 0007](0007-challenge-sebagai-folder.md)), dan kode juga bisa berasal dari teman atau AI.

## Keputusan

Kelulusan diputuskan **mesin, tanpa pemeriksa manusia dan tanpa AI**. Setelah kode lolos pengujian resmi, pelajar menjawab soal yang dibuat dari kodenya sendiri dan mengerjakan satu perubahan kecil.

### Tiga status

| Status | Diberikan oleh | Arti |
|---|---|---|
| **Siap diajukan** | Aplikasi di laptop | Semua syarat lolos di laptop. Bukan bukti |
| **Terverifikasi** | Pengujian resmi | Commit yang diajukan lolos tes resmi |
| **Lulus** | Pengujian resmi + soal + perubahan kecil | Semua syarat lencana terpenuhi |

Status Lulus diberikan **per lencana jalur** ([01-kurikulum](../01-kurikulum.md)), bukan per challenge, supaya pelajar tidak terus-menerus diuji.

### Soal otomatis

1. Workflow resmi memilih beberapa challenge dari lencana itu berdasarkan seed.
2. Mesin membuat perubahan kecil pada kode pelajar, misalnya menghapus satu baris atau membalik satu kondisi, lalu menjalankan tes.
3. Perubahan yang tidak mengubah hasil, atau hasilnya tidak konsisten saat diulang, dibuang.
4. Sisanya menjadi soal pilihan ganda, misalnya: "Kalau baris 14 dihapus, perilaku mana yang rusak?" Kunci jawabannya berasal dari hasil tes, bukan pendapat penilai.

Bila kode terlalu pendek untuk menghasilkan cukup soal, mesin memakai soal cadangan yang ditulis pembuat challenge. Soal menanyakan akibat dan alasan, bukan nama fungsi ([ADR 0002](0002-js-ts-end-to-end.md) aturan 6).

### Perubahan kecil

Pembuat challenge menyiapkan variasi kebutuhan beserta tesnya, misalnya "ubah batas maksimal dari 5 menjadi 8". Seed menentukan variasinya. Pelajar mengubah kode dan menulis jawaban soal dalam satu commit, lalu workflow resmi menilainya dan menandatangani hasil akhir.

### Aturan awal

Angka berikut adalah titik awal yang disesuaikan setelah uji coba:

- Lima soal, minimal empat benar, dan perubahan kecil wajib lolos.
- Batas waktu 24 jam sejak soal diminta, supaya listrik atau internet yang terputus tidak langsung menggagalkan pelajar.
- Bila belum lulus, pelajar bisa mengajukan lagi setelah 24 jam dengan soal baru. Tidak ada batas jumlah percobaan.

### Pencatatan

- Yang lulus dicatat di `upskill-lulusan`: username GitHub, lencana, tanggal, commit, versi tes, dan tautan ke bukti. Perekrut bisa memeriksanya di situs.
- Yang belum lulus **tidak masuk daftar**, dan pesannya menyebutkan bagian yang perlu diperbaiki. Issue pengajuannya tetap terbuka untuk umum, jadi balasannya hanya menulis "Belum, silakan perbaiki" tanpa rincian nilai.
- Versi tes dikunci. Tes yang diperbarui tidak membatalkan kelulusan lama.
- Kelulusan hanya dibatalkan bila buktinya terbukti dipalsukan, dan alasannya dicatat.
- Pelajar yang merasa penilaiannya keliru membuka issue dengan label `banding`. Yang diperiksa adalah **tesnya**, bukan karya pelajar satu per satu. Bila tesnya salah, tes diperbaiki dan pelajar terdampak bisa mengajukan ulang tanpa menunggu.
- Pelajar bisa meminta namanya dihapus dari daftar. Log transparansi publik tidak bisa dihapus (ADR 0014), dan hal ini dijelaskan sejak awal.

### Bunyi klaim

Klaim resminya: **"Karya ini lolos uji resmi Upskill untuk Lencana X."** Klaim itu bukan ijazah atau sertifikat kompetensi, dan tidak menjamin siapa yang menulis kodenya.

Untuk karya yang tidak bisa dites mesin (PRD, studi kasus system design, dan rubrik), mesin hanya memeriksa kelengkapan bagian dan artefaknya. Status kelulusannya mencantumkan kalimat: "Isi dokumen tidak dinilai." Untuk capstone, review sesama di Discussions tetap dianjurkan, tetapi tidak lagi menjadi syarat lulus.

### Peran AI

AI tidak menentukan kelulusan. AI boleh dipertimbangkan nanti untuk memberi **masukan** pada dokumen, lewat ADR baru yang membahas biaya, server, dan privasi.

### Akibat pada dokumen lain bila ADR ini diterima

F07, F14, dan F16 di [03-fitur-platform](../03-fitur-platform.md), syarat lencana di [01-kurikulum](../01-kurikulum.md), penilaian di [10-capstone §4](../10-capstone-end-to-end.md#4-penilaian), dan template challenge perlu diselaraskan. Setiap challenge yang menjadi syarat lencana mendapat isi wajib baru: soal cadangan dan variasi beserta tesnya. `validate:challenges` memeriksa keduanya.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Manusia memeriksa setiap pengajuan | Paling mampu menilai pemahaman | Tidak sanggup dikerjakan pemilik saat pelajar bertambah | Ditolak pemilik |
| AI menilai dan memutuskan | Bisa membaca dokumen dan jawaban bebas | Ada biaya per pengajuan, butuh server untuk kunci API, hasilnya bisa berubah-ubah, dan kode pelajar bisa disisipi perintah untuk penilai | Terlalu berisiko sebagai penentu kelulusan |
| Tes saja, tanpa soal | Paling sederhana | Solusi yang disalin langsung lulus | Tidak ada pemeriksaan pemahaman sama sekali |
| Bank soal yang sama untuk semua orang | Mudah dibuat | Jawabannya cepat beredar | Hanya dipakai sebagai cadangan |

## Konsekuensi

**Positif:**
- Pemilik tidak memeriksa pelajar satu per satu.
- Soal berbeda untuk setiap orang karena berasal dari kodenya sendiri, dan jawabannya bisa diperiksa ulang.
- Mengerjakan soal ikut melatih pelajar membaca kodenya.

**Negatif / biaya:**
- **Kecurangan dipersulit, bukan dihilangkan.** Pelajar masih bisa bertanya kepada teman atau AI, atau meminta orang lain mengerjakan semuanya.
- Kunci jawaban tidak bisa dirahasiakan. Tes dan kodenya terbuka, sehingga pelajar bisa mencoba sendiri perubahan yang ditanyakan. Itu diterima, karena mencoba dan mengamati juga cara belajar.
- Pembuat challenge harus menulis soal cadangan dan variasi. Beban penulisan konten bertambah.
- Pembuat soal otomatis harus dibangun per jenis kode: HTML, CSS, JavaScript, dan SQL. Untuk OPS mungkin hanya soal cadangan yang bisa dipakai.
- Soal otomatis bisa membingungkan. Mutunya perlu dicek pada contoh nyata.
- Dokumen yang lengkap tetapi isinya lemah tetap bisa lolos.

**Yang harus dibuktikan dengan uji coba sebelum ADR ini diterima:**
- Soal dari satu challenge dicoba 3–5 anggota klub, ditambah satu orang yang memakai solusi salinan.
- Pelajar yang mengerjakan sendiri bisa menjawab tanpa merasa dijebak.
- Aturan nilai dan batas waktu disesuaikan dengan hasilnya.

**Yang harus dipantau (pemicu evaluasi ulang):**
- Banyak banding yang ternyata benar.
- Banyak pelajar berhenti di tahap soal.
- Kemitraan atau perekrut membutuhkan jaminan identitas. Itu butuh pengawasan manusia dan ADR baru.

## Sumber

- Kelulusan oleh mesin dengan sedikit pertanyaan, tanpa pemeriksaan satu per satu: keputusan pemilik, 2026-12-25.
- StrykerJS, kerangka *mutation testing* untuk JavaScript, sebagai rujukan teknik pembuatan soal: <https://github.com/stryker-mutator/stryker-js/blob/master/docs/introduction.md>
- OWASP, LLM01:2025 Prompt Injection: <https://github.com/OWASP/www-project-top-10-for-large-language-model-applications/blob/main/2_0_vulns/LLM01_PromptInjection.md>
