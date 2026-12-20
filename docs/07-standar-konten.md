# 07 — Standar Konten

> Status: Draf v0.1 · Diperbarui 2026-12-12

Standar ini berlaku untuk **semua** konten Upskill: artikel, challenge, spesifikasi komponen, studi kasus, dan dokumen di `docs/`.

## 1. Tujuan

Pelajar harus bisa **memercayai** setiap kalimat di Upskill. Karena itu, setiap konten Upskill harus:

- **akurat**, karena bersumber pada rujukan primer;
- **orisinal**, karena ditulis dengan suara sendiri;
- **jelas** bagi pemula Indonesia;
- **aksesibel** dan **aman** sebagai contoh.

## 2. Kebijakan sumber, kutipan & parafrase

Kebijakan ini lahir dari usulan pemilik untuk mengutip perkataan orang, alih-alih "mengarang kata-kata sendiri". Usulan itu kemudian disempurnakan dengan mempertimbangkan perbedaan konteks, hak cipta, dan konsistensi gaya. Keputusan resminya ada di [ADR 0010](adr/0010-kebijakan-sumber.md).

### 2.1 Fakta teknis selalu bersumber

- Setiap klaim teknis yang bisa diverifikasi (perilaku API, nilai default, dukungan browser, angka, aturan WCAG) **wajib** merujuk ke sumber primer. Urutan prioritas sumbernya:
  1. Spesifikasi: WHATWG, W3C, ECMAScript, RFC IETF
  2. Dokumentasi resmi: MDN, dokumentasi pustaka/vendor, dokumentasi PostgreSQL
  3. Organisasi standar/riset: OWASP, WAI, web.dev
  4. Buku atau artikel ahli yang diakui (sebagai pendukung, bukan satu-satunya sumber)
- Setiap konten diakhiri dengan bagian **"Sumber"**. CI menolak konten tanpa bagian ini.
- Data yang cepat berubah, seperti dukungan browser, versi, dan harga, ditulis bersama **tanggal pengecekan**.

### 2.2 Kutipan langsung: secukupnya, beratribusi

- Kutipan langsung dipakai bila **redaksinya penting**: definisi normatif dari spesifikasi, prinsip yang terkenal, atau pernyataan tokoh.
- Formatnya: teks asli dalam bahasa aslinya (`<blockquote lang="en">`), terjemahan Upskill di bawahnya, lalu atribusi lengkap (nama, judul karya, URL).
- **Pendek dan sedikit.** Pedomannya maksimal 2–3 kutipan per artikel, masing-masing ≤ 3 kalimat. UU Hak Cipta No. 28 Tahun 2014 Pasal 44 ayat (1) membolehkan penggunaan ciptaan untuk pendidikan tanpa dianggap pelanggaran, **asalkan sumbernya disebutkan** dan **tidak merugikan kepentingan wajar pencipta**. Kutipan yang panjang atau banyak berisiko melewati batas kewajaran itu.
- Kutipan **tidak boleh** dipotong sampai maknanya bergeser dari konteks aslinya.

### 2.3 Parafrase: memakai suara Upskill, bukan meniru gaya penulis

Kita **tidak** meniru struktur kalimat penulis yang dirujuk. Alasannya:

1. **Plagiat tetap plagiat.** Parafrase yang hanya mengganti kata tapi mempertahankan struktur, urutan argumen, dan metafora penulis asli (*close paraphrasing*) tetap tergolong plagiat. Untuk karya berhak cipta, parafrase seperti itu bisa menjadi pelanggaran.
2. **Menyesatkan.** Meniru gaya bicara seseorang bisa menimbulkan kesan bahwa orang itu yang mengatakannya.
3. **Konteks berbeda.** Penulis aslinya menulis untuk audiens, situasi, dan tujuan yang berbeda. Pelajar Upskill butuh urutan dan contoh yang sesuai dengan titik belajar mereka.
4. **Konsistensi.** Puluhan sumber dengan gaya yang berbeda-beda akan membuat materi terasa tambal sulam.

Cara yang benar:

1. Pahami **fakta inti** dari sumber.
2. Tutup sumbernya, lalu jelaskan ulang dengan suara Upskill (§3) untuk pelajar di modul itu.
3. Cantumkan sumbernya.

Alat bantu: skill [`parafrase-bersumber`](06-alur-kerja-ai.md#6-skill-parafrase-bersumber-rinci).

### 2.4 Sumber berlisensi terbuka boleh diadaptasi lebih dekat

| Sumber | Lisensi | Yang boleh |
|---|---|---|
| MDN Web Docs (prosa) | CC BY-SA 2.5 atau versi yang lebih baru | Terjemahan/adaptasi dengan atribusi "Mozilla Contributors" + tautan + lisensi. Hasil adaptasi memakai lisensi kompatibel (CC BY-SA 4.0) |
| Contoh kode MDN (sejak 20-08-2010) | CC0 | Dipakai bebas. Tetap ditautkan sebagai praktik baik |
| OWASP (Cheat Sheets, Top 10) | CC BY-SA 4.0 | Adaptasi dengan atribusi + share-alike |
| Spesifikasi W3C | W3C Document License | Kutipan dan rujukan dengan atribusi. Penerjemahan mengikuti kebijakan terjemahan W3C |
| Dokumentasi pustaka dengan lisensi MIT/Apache | Sesuai lisensi | Dipakai sesuai syarat lisensinya (biasanya mencantumkan pemberitahuan hak cipta) |
| Situs rujukan (CSS-Tricks, Frontend Mentor, roadmap.sh, m3.material.io, dll.) | Hak cipta penuh | **Hanya** rujukan, tautan, dan kutipan pendek. Isi, desain, dan brief tidak disalin |

Lisensi setiap sumber dicatat di [11-rujukan-dan-inspirasi](11-rujukan-dan-inspirasi.md).

### 2.5 Cek kemiripan otomatis

- Setiap konten mendaftarkan URL sumbernya di frontmatter (`sumber: […]`).
- **Ambang:** rangkaian ≥ 8 kata berurutan yang identik di luar blok kutipan resmi dianggap gagal dan harus ditulis ulang. Pengecualian berlaku untuk istilah baku, nama API, dan kode.
- Cek dibagi menurut bahasa sumber ([ADR 0010](adr/0010-kebijakan-sumber.md)):

| Pemeriksaan | Di mana | Yang ditangkap | Menahan merge? |
|---|---|---|---|
| n-gram terhadap cuplikan sumber yang di-cache (cuplikan, bukan seluruh halaman) | CI (`check:similarity`) | Kalimat sumber berbahasa Inggris yang tertempel tanpa diterjemahkan, dan kemiripan dengan sumber berbahasa Indonesia | Ya |
| n-gram terhadap terjemahan harfiah potongan sumber, dibuat oleh AI | Skill `parafrase-bersumber`, saat menulis | Terjemahan yang terlalu dekat dengan sumber berbahasa Inggris | Tidak. Hasilnya petunjuk bagi reviewer |
| Lembar banding: potongan sumber di kiri, paragraf Upskill di kanan | Skill `parafrase-bersumber`, dilampirkan di deskripsi PR | Kemiripan struktur: urutan gagasan, contoh, dan metafora | Reviewer manusia yang memutuskan |

- Hasil cek otomatis tidak menggantikan review manusia, karena kemiripan struktur tidak bisa dideteksi dengan n-gram saja.

## 3. Suara Upskill (gaya bahasa)

| Aspek | Pedoman | Contoh |
|---|---|---|
| Sapaan | "kamu" (akrab tapi sopan) | "Coba ubah nilai `gap`, lalu perhatikan…" |
| Kalimat | Aktif, pendek, satu gagasan per kalimat | ✅ "Browser membaca HTML dari atas ke bawah." ❌ "HTML dibaca oleh browser secara berurutan dari bagian atas hingga bawah dokumen." |
| Ejaan | EYD V dan KBBI | "di mana" tidak dipakai sebagai kata penghubung; pakai "tempat", "yang", atau susun ulang kalimatnya |
| Istilah teknis | Bahasa Inggris dicetak miring saat pertama muncul + penjelasan singkat + entri glosarium. Setelah itu ditulis biasa | "*event listener* (fungsi yang menunggu suatu kejadian)" |
| Istilah dengan padanan lazim | Pakai padanannya | tautan (link), berkas (file) → keduanya boleh; konsisten dalam satu artikel |
| Contoh | Dekat dengan keseharian Indonesia | Patungan makan, ojek, warung, toko daring, booking lapangan futsal |
| Nada | Menyemangati tanpa menggurui. Akui bila sesuatu memang sulit | "Bagian ini memang membingungkan di awal. Wajar kalau perlu dibaca dua kali." |
| Humor | Secukupnya dan tidak menyinggung | — |
| Inklusif | Contoh nama dan peran beragam. Tidak ada stereotip gender, suku, atau agama | — |

## 4. Struktur wajib per jenis konten

| Jenis | Bagian wajib | Template |
|---|---|---|
| Artikel | Ringkasan "Yang akan kamu pelajari", prasyarat, isi dengan LiveDemo bila relevan, "Jebakan umum", Kuis, kartu ulasan, Bacaan lanjut, Sumber | [templates/artikel.md](templates/artikel.md) |
| Challenge | Lihat [02 §5](02-katalog-challenge.md#5-isi-wajib-setiap-challenge) | [templates/challenge.md](templates/challenge.md) |
| Komponen | Anatomi, varian, state, keyboard & ARIA, token, responsif, "Bagaimana perusahaan melakukannya", jebakan umum, Recreate, Sumber | [templates/komponen.md](templates/komponen.md) |
| Studi kasus | Kebutuhan, estimasi, API, data, arsitektur, trade-off, skala ×10, keamanan, observability, Sumber | [templates/studi-kasus.md](templates/studi-kasus.md) |
| PRD | Masalah, pengguna, tujuan & metrik, ruang lingkup, non-goals, user story, risiko | [templates/prd.md](templates/prd.md) |
| ADR | Konteks, keputusan, alternatif, konsekuensi, status | [templates/adr.md](templates/adr.md) |

## 5. Standar kode (contoh, starter, solusi)

1. **HTML semantik dulu**, ARIA hanya bila perlu, dan pola interaktif mengikuti WAI-ARIA APG.
2. **Aksesibel**: lolos axe tanpa pelanggaran serius/kritis, bisa dioperasikan dengan keyboard, kontras sesuai [05 §2.2](05-design-system.md#22-color-roles-lapis-sistem).
3. **Aman**:
   - tidak memakai `innerHTML` untuk data pengguna (pakai `textContent` atau sanitasi)
   - query DB memakai parameter
   - tidak ada secret di kode
   - ada validasi input di server
4. **Tanpa dependensi** untuk challenge FE L1–L4. Dependensi di challenge lain harus disebutkan dan beralasan.
5. **Komentar edukatif**: menjelaskan *mengapa*, bukan *apa*. Komentar ditulis dalam Bahasa Indonesia, sedangkan nama variabel dan fungsi dalam Bahasa Inggris (konvensi industri).
6. **Format**: Prettier (default) dan ESLint (rekomendasi). Indentasi 2 spasi.
7. **Teruji**: solusi lulus 100% tes miliknya, dan starter gagal minimal satu tes.
8. **Modern tapi realistis**: fitur web yang dipakai minimal berstatus *Baseline Newly available*. Fitur yang belum Baseline diberi catatan dukungan browser dan fallback.

## 6. Orisinalitas aset

- Gambar, ilustrasi, dan ikon: buatan sendiri, berlisensi terbuka (dengan atribusi), atau dari layanan foto bebas pakai yang lisensinya dicatat.
- Desain challenge dirancang sendiri dengan Upskill UI atau gaya khusus challenge, dan tidak meniru desain challenge situs lain.
- **Recreate 1:1** adalah pengecualian yang disengaja: referensi visualnya di-render dari **paket open source resmi** berlisensi permisif, dengan atribusi. Logo, merek dagang, dan aset brand tidak pernah disalin. Lihat [ADR 0008](adr/0008-recreate-1-1-visual-regression.md).
- Data contoh bersifat fiktif. Kemiripan dengan orang atau usaha nyata tidak disengaja dan dihindari.

## 7. Checklist kualitas sebelum merge

**Isi**
- [ ] Tujuan belajar jelas, dan prasyarat ditautkan.
- [ ] Semua fakta teknis bersumber primer, ada bagian "Sumber", dan data volatil diberi tanggal.
- [ ] Kutipan langsung pendek, beratribusi, dalam bahasa asli + terjemahan.
- [ ] Tidak ada parafrase dekat dari sumber berhak cipta (lolos `check:similarity`, lembar banding dilampirkan, dan sudah dibaca reviewer).
- [ ] Contoh dan nama inklusif, tidak ada stereotip.

**Bahasa**
- [ ] Lolos `perjelas-tulisan` dan sesuai §3.
- [ ] Istilah baru masuk glosarium.

**Kode & a11y**
- [ ] Kode lulus lint, tes, dan axe.
- [ ] Demo bisa dioperasikan dengan keyboard dan punya versi reduced-motion.
- [ ] Gambar punya `alt` yang bermakna (atau `alt=""` untuk dekorasi). Diagram punya deskripsi teks.

**Keamanan**
- [ ] Tidak ada secret, data pribadi, atau pola tidak aman yang tidak diberi peringatan.
- [ ] Konten SEC/BE sudah melalui `security-review`.

**Teknis**
- [ ] Frontmatter valid, tautan internal hidup, build hijau.

## Sumber

- UU No. 28 Tahun 2014 tentang Hak Cipta, Pasal 44: <https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014>
- MDN, Attribution and copyright licensing: <https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license>
- OWASP, lisensi proyek (CC BY-SA 4.0), misalnya Cheat Sheet Series: <https://github.com/OWASP/CheatSheetSeries/blob/master/LICENSE.md>
- W3C Document License: <https://www.w3.org/copyright/document-license-2023/>
- Creative Commons BY-SA 4.0: <https://creativecommons.org/licenses/by-sa/4.0/>
- EYD Edisi V (Badan Bahasa): <https://ejaan.kemdikbud.go.id/>
- Baseline (web.dev): <https://web.dev/baseline>
- Tentang *close paraphrasing* sebagai bentuk plagiarisme: Purdue OWL, "Paraphrasing", <https://owl.purdue.edu/owl/research_and_citation/using_research/quoting_paraphrasing_and_summarizing/paraphrasing.html>
