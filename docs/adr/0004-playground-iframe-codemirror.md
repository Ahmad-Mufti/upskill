# ADR 0004: Bangun playground frontend dengan CodeMirror 6 + iframe sandbox

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Pelajar perlu mencoba HTML/CSS/JS dengan cepat sambil membaca materi, lalu mendapat umpan balik dari tes. Challenge sendiri dikerjakan di laptop pelajar dan dinilai di repo mereka ([ADR 0002](0002-js-ts-end-to-end.md) aturan 4, [ADR 0006](0006-autograder-github-actions.md)). Kode pelajar adalah **kode yang tidak tepercaya**, sehingga tidak boleh bisa membaca data situs, seperti localStorage berisi progress.

## Keputusan

- **Editor:** CodeMirror 6 (MIT), modular dan ringan, dengan dukungan aksesibilitas keyboard.
- **Pratinjau:** `<iframe sandbox="allow-scripts allow-modals" srcdoc="…">` **tanpa** `allow-same-origin`, sehingga iframe mendapat origin unik (*opaque*) dan terisolasi dari situs.
- **Jembatan:** `postMessage` untuk console, error, dan hasil tes. Bentuk pesan divalidasi.
- **Tes:** runner mini disuntikkan ke iframe untuk menjalankan `tests.js` milik challenge.
- **Peran:** playground adalah tempat **mencoba cepat** dan memberi **umpan balik cepat**. Hasil resmi challenge berasal dari autograder di repo pelajar, yang memakai tes yang sama.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Monaco Editor | Pengalaman setara VS Code | Bundle besar, kurang ramah ponsel | Terlalu berat untuk pemula di perangkat menengah |
| Embed CodePen/StackBlitz | Tanpa membangun sendiri | Bergantung pihak ketiga, tidak bisa menjalankan tes kita, ada isu privasi/iklan | Tidak terkendali |
| WebContainers | Node.js di browser | Penggunaan produksi komersial butuh lisensi. Berat | Tidak dibutuhkan untuk HTML/CSS/JS |

## Konsekuensi

**Positif:** aman secara default, ringan, tanpa server, dan hasil tes sama di browser maupun CI (runner yang sama dipakai di Playwright).

**Negatif:** iframe tanpa same-origin tidak bisa memakai localStorage di dalam kode pelajar. Saat FE-012 dan FE-018 dicoba di playground, localStorage diganti **shim di memori** yang disuntikkan ke iframe, dan perbedaannya dijelaskan ke pelajar. Di laptop pelajar, localStorage asli bekerja seperti biasa. Kita juga harus merawat runner sendiri.

**Pemicu evaluasi ulang:** kebutuhan multi-file kompleks (modul ES, aset) → pertimbangkan *service worker* virtual file system.

## Sumber

- CodeMirror 6: <https://codemirror.net/>
- MDN, iframe `sandbox`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#sandbox>
- HTML Standard, sandboxing & opaque origin: <https://html.spec.whatwg.org/multipage/browsers.html#sandboxing>
- WebContainers, lisensi: <https://webcontainers.io/enterprise>
