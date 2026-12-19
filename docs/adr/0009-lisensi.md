# ADR 0009: Lisensikan kode dengan MIT dan materi dengan CC BY-SA 4.0

- **Status:** Diterima (2026-12-19)
- **Tanggal:** 2026-12-12

## Konteks

Upskill ingin terbuka: pelajar bebas memakai kode solusi di proyek mereka, dan pengajar lain bebas memakai materi. Materi Upskill juga akan **mengadaptasi** sumber CC BY-SA (MDN, OWASP). Lisensi share-alike mewajibkan hasil adaptasinya memakai lisensi yang kompatibel.

## Keputusan

- **Kode** (situs, starter, solusi, tes, skrip): **MIT**, di berkas `LICENSE`.
- **Materi** (artikel, brief, spesifikasi, dokumen): **CC BY-SA 4.0**, di berkas `LICENSE-CONTENT`.
- Aset pihak ketiga tetap memakai lisensi aslinya dan dicatat di `NOTICE.md`.
- Kontribusi diterima dengan pernyataan DCO (`Signed-off-by`), bukan CLA.

## Alternatif yang dipertimbangkan

| Opsi | Alasan tidak dipilih |
|---|---|
| CC BY-NC-SA untuk materi | Melarang penggunaan komersial, sehingga bootcamp atau guru les tidak bisa memakainya. Juga tidak kompatibel untuk mengadaptasi MDN |
| CC BY 4.0 untuk materi | Tidak bisa dipakai untuk adaptasi dari sumber CC BY-SA |
| Apache-2.0 untuk kode | Lebih panjang. MIT lebih mudah dipahami pemula |

## Konsekuensi

**Positif:** terbuka, kompatibel dengan MDN/OWASP, dan sederhana.

**Negatif:** pihak lain boleh memakai materi secara komersial, asalkan memberi atribusi dan memakai lisensi yang sama.

## Sumber

- CC BY-SA 4.0: <https://creativecommons.org/licenses/by-sa/4.0/>
- Kompatibilitas CC BY-SA: <https://creativecommons.org/share-your-work/licensing-considerations/compatible-licenses/>
- MIT License: <https://opensource.org/license/mit>
- Developer Certificate of Origin: <https://developercertificate.org/>
