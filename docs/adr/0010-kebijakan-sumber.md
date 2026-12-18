# ADR 0010: Terapkan kebijakan sumber: kutipan terbatas, parafrase bersuara Upskill, adaptasi sumber terbuka

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12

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
6. CI menjalankan **cek kemiripan n-gram** (ambang ≥ 8 kata identik berurutan di luar kutipan resmi).

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Materi didominasi kutipan | Setiap kalimat "milik ahli" | Risiko hak cipta, konteks tidak cocok untuk pemula, bacaan terpotong-potong | Dipakai secukupnya saja |
| Parafrase meniru struktur kalimat sumber | Terasa "otentik" | Plagiat terselubung, menyesatkan, gaya tidak konsisten | Melanggar standar orisinalitas |
| Menulis bebas tanpa sumber | Cepat | Tidak bisa diverifikasi, rawan salah | Bertentangan dengan prinsip kepercayaan |

## Konsekuensi

**Positif:** materi bisa dipercaya dan diverifikasi, aman secara hukum, konsisten, dan tetap menghormati para ahli lewat atribusi.

**Negatif:** menulis jadi lebih lambat karena butuh riset dan cek sumber. Kelambatan ini dikurangi dengan Context7 dan skill proyek. Cek n-gram juga tidak menangkap kemiripan struktur, sehingga review manusia tetap wajib.

## Sumber

- UU No. 28 Tahun 2014 tentang Hak Cipta: <https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014>
- Purdue OWL, Paraphrasing: <https://owl.purdue.edu/owl/research_and_citation/using_research/quoting_paraphrasing_and_summarizing/paraphrasing.html>
- MDN, Attribution and copyright licensing: <https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license>
