# ADR 0004: Bangun playground frontend dengan CodeMirror 6 + iframe sandbox

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12

## Konteks

Pelajar perlu menulis HTML/CSS/JS dan melihat hasilnya langsung di browser, lalu memeriksa jawabannya dengan tes. Kode pelajar adalah **kode yang tidak tepercaya**, sehingga tidak boleh bisa membaca data situs, seperti localStorage berisi progress.

## Keputusan

- **Editor:** CodeMirror 6 (MIT), modular dan ringan, dengan dukungan aksesibilitas keyboard.
- **Pratinjau:** `<iframe sandbox="allow-scripts allow-modals" srcdoc="…">` **tanpa** `allow-same-origin`, sehingga iframe mendapat origin unik (*opaque*) dan terisolasi dari situs.
- **Jembatan:** `postMessage` untuk console, error, dan hasil tes. Bentuk pesan divalidasi.
- **Tes:** runner mini disuntikkan ke iframe untuk menjalankan `tests.js` milik challenge.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Monaco Editor | Pengalaman setara VS Code | Bundle besar, kurang ramah ponsel | Terlalu berat untuk pemula di perangkat menengah |
| Embed CodePen/StackBlitz | Tanpa membangun sendiri | Bergantung pihak ketiga, tidak bisa menjalankan tes kita, ada isu privasi/iklan | Tidak terkendali |
| WebContainers | Node.js di browser | Penggunaan produksi komersial butuh lisensi. Berat | Tidak dibutuhkan untuk HTML/CSS/JS |

## Konsekuensi

**Positif:** aman secara default, ringan, tanpa server, dan hasil tes sama di browser maupun CI (runner yang sama dipakai di Playwright).

**Negatif:** iframe tanpa same-origin tidak bisa memakai localStorage di dalam kode pelajar. Challenge FE-012 dan FE-018 yang butuh localStorage dikerjakan dengan **shim localStorage di memori** yang disuntikkan ke iframe, dan perbedaannya dijelaskan ke pelajar. Kita juga harus merawat runner sendiri.

**Pemicu evaluasi ulang:** kebutuhan multi-file kompleks (modul ES, aset) → pertimbangkan *service worker* virtual file system.

## Sumber

- CodeMirror 6: <https://codemirror.net/>
- MDN, iframe `sandbox`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#sandbox>
- HTML Standard, sandboxing & opaque origin: <https://html.spec.whatwg.org/multipage/browsers.html#sandboxing>
- WebContainers, lisensi: <https://webcontainers.io/enterprise>
