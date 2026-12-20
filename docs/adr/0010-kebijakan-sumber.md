# ADR 0010: Terapkan kebijakan sumber: kutipan terbatas, parafrase bersuara Upskill, adaptasi sumber terbuka

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Pemilik mengusulkan agar materi **mengutip perkataan orang** alih-alih "mengarang kata-kata sendiri", supaya bahasanya teratur dan bisa dipertanggungjawabkan. Pemilik juga mengakui bahwa kutipan punya keterbatasan, yaitu perbedaan konteks, situasi, dan tujuan. Karena itu pemilik menawarkan alternatif: parafrase yang meniru struktur kalimat orang yang dikutip, dengan mengembangkan skill `perjelas-tulisan`.

Ada beberapa pertimbangan:

- Kutipan yang banyak dan panjang dari karya berhak cipta berisiko melewati batas penggunaan wajar (UU 28/2014 Pasal 44).
- Parafrase yang meniru struktur kalimat (*close paraphrasing*) tetap tergolong plagiat, dan bisa menimbulkan kesan bahwa tokoh itu yang berkata demikian.
- Materi dari puluhan sumber dengan gaya yang berbeda-beda akan terasa tidak konsisten bagi pemula.

## Keputusan

Kita mengambil **inti usulan** (setiap fakta bersumber, tidak mengarang) dan **menyesuaikan caranya**:

1. **Fakta teknis selalu bersumber** pada rujukan primer, dengan bagian "Sumber" wajib (divalidasi CI).
2. **Kutipan langsung terbatas:** pendek, dalam bahasa asli + terjemahan + atribusi, untuk definisi normatif atau pernyataan tokoh.
3. **Parafrase dengan suara Upskill yang konsisten:** fakta dipahami lalu dijelaskan ulang untuk konteks pelajar Indonesia, **tanpa meniru struktur kalimat penulis aslinya**.
4. **Sumber berlisensi terbuka** (MDN, OWASP, dan sejenisnya) boleh diadaptasi atau diterjemahkan lebih dekat, sesuai syarat atribusi dan share-alike.
5. Usulan "mengembangkan perjelas-tulisan" diwujudkan sebagai skill proyek **`parafrase-bersumber`** ([06 §6](../06-alur-kerja-ai.md#6-skill-parafrase-bersumber-rinci)). Skill ini memisahkan fakta dari gaya, menulis ulang, memilih kutipan, menyusun Sumber, mengecek kemiripan, lalu menjalankan `perjelas-tulisan`.
6. **Cek kemiripan dibagi menurut bahasa sumber**, karena materi Upskill berbahasa Indonesia sedangkan sebagian besar sumbernya berbahasa Inggris. Rangkaian kata yang identik hampir tidak pernah muncul antara dua bahasa, sehingga cek n-gram biasa tidak menangkap terjemahan yang terlalu dekat.
   - **CI (`check:similarity`)** menjalankan cek n-gram (≥ 8 kata identik berurutan di luar kutipan resmi) hanya untuk dua hal yang memang bisa ditangkapnya: kalimat sumber berbahasa Inggris yang tertempel tanpa diterjemahkan, dan kemiripan dengan sumber berbahasa Indonesia. Kegagalannya menahan merge.
   - **Skill `parafrase-bersumber`** memeriksa kemiripan lintas bahasa saat menulis: AI membuat terjemahan harfiah potongan sumber, lalu tulisan Upskill dibandingkan dengan terjemahan itu memakai ambang yang sama.
   - **Skill yang sama menghasilkan lembar banding** untuk reviewer manusia: per paragraf, potongan sumber di kiri dan paragraf Upskill di kanan, ditambah tiga pertanyaan cek, yaitu apakah urutan gagasan, contoh, atau metafora mengikuti sumber. Lembar ini dilampirkan di deskripsi PR dan tidak di-commit.
7. **Skill `parafrase-bersumber` dibuat di Fase 1**, bersama `tulis-artikel` yang memanggilnya, dan menjadi syarat selesai Fase 1 ([08](../08-roadmap-dan-rilis.md#fase-1--fondasi-situs)).

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Materi didominasi kutipan | Setiap kalimat "milik ahli" | Risiko hak cipta, konteks tidak cocok untuk pemula, bacaan terpotong-potong | Dipakai secukupnya saja |
| Parafrase meniru struktur kalimat sumber | Terasa "otentik" | Plagiat terselubung, menyesatkan, gaya tidak konsisten | Melanggar standar orisinalitas |
| Menulis bebas tanpa sumber | Cepat | Tidak bisa diverifikasi, rawan salah | Bertentangan dengan prinsip kepercayaan |
| Cek n-gram di CI terhadap semua sumber, apa adanya (rumusan awal) | Sederhana, otomatis | Teks Indonesia hampir tidak pernah identik dengan sumber Inggris, sehingga terjemahan yang terlalu dekat selalu lolos | Diganti cek yang dibagi menurut bahasa sumber |
| Terjemahan mesin di CI, lalu cek n-gram | Pemeriksaan lintas bahasa tetap otomatis | Butuh layanan pihak ketiga, API key, dan mungkin biaya. Hasil terjemahan berubah-ubah, sehingga CI bisa gagal atau lolos palsu. Potongan sumber dikirim ke pihak luar | Ketergantungan dan hasil yang tidak stabil |
| Kemiripan makna dengan model *embedding* multibahasa di CI | Menangkap kemiripan lintas bahasa | Model besar di CI, ambang sulit ditentukan, dan parafrase yang sah pun mirip maknanya karena faktanya sama | Terlalu banyak peringatan palsu |
| Tanpa cek otomatis, hanya review manusia | Paling sederhana | Tidak ada pengaman bahkan untuk kalimat Inggris yang tertempel utuh | Beban reviewer terlalu besar |

## Konsekuensi

**Positif:** materi bisa dipercaya dan diverifikasi, aman secara hukum, konsisten, dan tetap menghormati para ahli lewat atribusi.

**Negatif:** menulis jadi lebih lambat karena butuh riset dan cek sumber. Kelambatan ini dikurangi dengan Context7 dan skill proyek. Cek n-gram tidak menangkap kemiripan struktur, sehingga review manusia tetap wajib.

- Pemeriksaan kemiripan lintas bahasa tidak menjadi gerbang otomatis di CI. Hasilnya bergantung pada disiplin memakai skill dan membaca lembar banding. Untuk menjaganya, template PR ditambah butir "lembar banding dilampirkan" saat konten pertama ditulis di Fase 2, dan skill `review-konten` menandai PR konten yang tidak melampirkannya.
- Terjemahan harfiah oleh AI bisa berbeda setiap kali dijalankan, sehingga hasil cek lintas bahasa tidak bisa diulang persis. Hasil cek ini hanya menjadi petunjuk bagi reviewer, bukan bukti.
- Konten yang ditulis tanpa skill, misalnya oleh kontributor manusia, tetap lolos CI selama tidak menempelkan kalimat Inggris. Lembar bandingnya dibuat oleh reviewer dengan menjalankan skill pada draf itu.

**Yang harus dipantau (pemicu evaluasi ulang):** reviewer menemukan parafrase dekat yang lolos skill, atau lembar banding sering tidak dilampirkan.

## Sumber

- UU No. 28 Tahun 2014 tentang Hak Cipta: <https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014>
- Purdue OWL, Paraphrasing: <https://owl.purdue.edu/owl/research_and_citation/using_research/quoting_paraphrasing_and_summarizing/paraphrasing.html>
- MDN, Attribution and copyright licensing: <https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license>
