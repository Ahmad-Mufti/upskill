# ADR 0004: Bangun playground frontend dengan CodeMirror 6 + iframe sandbox

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Pelajar perlu mencoba HTML/CSS/JS dengan cepat sambil membaca materi, lalu mendapat umpan balik dari tes. Challenge sendiri dikerjakan di laptop pelajar dan dinilai di repo mereka ([ADR 0002](0002-js-ts-end-to-end.md) aturan 4, [ADR 0006](0006-autograder-github-actions.md)). Kode pelajar adalah **kode yang tidak tepercaya**, sehingga tidak boleh bisa membaca data situs, seperti localStorage berisi progress.

## Keputusan

- **Editor:** CodeMirror 6 (MIT), modular dan ringan, dengan dukungan aksesibilitas keyboard.
- **Pratinjau:** `<iframe sandbox="allow-scripts allow-modals" srcdoc="…">` **tanpa** `allow-same-origin`, sehingga iframe mendapat origin unik (*opaque*) dan terisolasi dari situs.
- **Jembatan:** `postMessage` untuk console, error, dan hasil tes. Bentuk pesan divalidasi.
- **Tes:** satu berkas `tests.js` per challenge FE/KMP, ditulis dengan API mini (`test`, `expect`, helper DOM), dijalankan oleh **runner yang sama** di tiga tempat:
  - di playground, runner disuntikkan ke iframe;
  - di laptop pelajar, perintah `npm run cek` di repo latihan menyalakan server kecil dengan modul bawaan Node.js lalu menampilkan hasilnya di browser, tanpa mengunduh Playwright;
  - di GitHub Actions, Playwright membuka halaman pelajar lalu menyuntikkan runner dan `tests.js` yang sama. Tes tidak ditulis ulang dalam sintaks Playwright.
- **Tes khusus GitHub:** tes yang butuh keyboard sungguhan (misalnya urutan fokus dengan Tab), perbandingan gambar, atau pemeriksaan jaringan ditandai khusus GitHub. Kode JavaScript di halaman tidak bisa meniru tombol keyboard sungguhan, jadi tes ini hanya berjalan di Playwright. Di playground dan laptop, tes bertanda ini tampil sebagai "⏳ diperiksa di GitHub", bukan ❌.
- **Peran:** playground adalah tempat **mencoba cepat** dan memberi **umpan balik cepat**. Hasil resmi challenge berasal dari autograder di repo pelajar, yang memakai tes yang sama.

### Uji coba `npm run cek` (2026-12-20)

Prototipe sekitar 40 baris dibuat hanya dengan modul bawaan Node.js 22 (`node:http`, `node:fs`, `node:path`) dan diuji di Linux. Alurnya:

1. Server kecil menyajikan folder challenge di `127.0.0.1` dengan port acak, lalu mencetak alamatnya di terminal.
2. Saat `index.html` diminta, server menyisipkan runner dan `tests.js` sebelum `</body>`.
3. Setelah tes selesai, halaman mengirim hasilnya ke server. Server mencetak ✅, ❌, atau ⏳ di terminal, lalu berhenti.

Prototipe ini berhasil: tiga tes lulus dan tes bertanda khusus GitHub tampil sebagai ⏳. Yang masih harus diselesaikan di Fase 2:

- **Membuka browser otomatis** butuh perintah yang berbeda di setiap sistem operasi (`start`, `open`, `xdg-open`). Bila gagal, pelajar cukup membuka alamat yang dicetak di terminal.
- **Pemeriksaan path** harus diuji di Windows, karena pemisah folder di sana berbeda. Server hanya boleh menyajikan berkas di dalam folder challenge.
- **Hasil juga ditampilkan di halaman**, bukan hanya di terminal, supaya pelajar tidak perlu berpindah jendela.


| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Monaco Editor | Pengalaman setara VS Code | Bundle besar, kurang ramah ponsel | Terlalu berat untuk pemula di perangkat menengah |
| Embed CodePen/StackBlitz | Tanpa membangun sendiri | Bergantung pihak ketiga, tidak bisa menjalankan tes kita, ada isu privasi/iklan | Tidak terkendali |
| Dua set tes: versi mini untuk playground, Playwright penuh untuk CI | Setiap tempat memakai alat terbaiknya | Tes ditulis dua kali dan lama-lama berbeda isi | Satu berkas tes dan satu runner untuk semua tempat |
| Tes ditulis dengan Playwright lalu diterjemahkan untuk playground | Tes CI memakai alat standar | API Playwright tidak bisa berjalan di iframe, penerjemahnya rumit dan tidak lengkap | Sama seperti di atas |
| WebContainers | Node.js di browser | Penggunaan produksi komersial butuh lisensi. Berat | Tidak dibutuhkan untuk HTML/CSS/JS |

## Konsekuensi

**Positif:** aman secara default, ringan, tanpa server, dan hasil tes sama di playground, laptop, dan CI untuk semua tes yang tidak bertanda khusus GitHub, karena berkas tes dan runnernya sama.

**Negatif:** iframe tanpa same-origin tidak bisa memakai localStorage di dalam kode pelajar. Saat FE-012 dan FE-018 dicoba di playground, localStorage diganti **shim di memori** yang disuntikkan ke iframe, dan perbedaannya dijelaskan ke pelajar. Di laptop pelajar, localStorage asli bekerja seperti biasa. Kita juga harus merawat runner sendiri, dan runner itu harus berperilaku sama di iframe, di `npm run cek`, dan di Playwright. Penulis tes harus disiplin memberi penanda khusus GitHub; bila lupa, tes keyboard akan gagal palsu di playground. Pelajar tetap bisa lulus di playground lalu gagal di GitHub karena tes bertanda ⏳, meskipun sudah diberi tahu sebelumnya. `npm run cek` baru dibuktikan di Linux (lihat **Uji coba `npm run cek`**). Windows dan macOS diuji saat template `upskill-frontend` dibuat di Fase 2.

**Pemicu evaluasi ulang:** kebutuhan multi-file kompleks (modul ES, aset) → pertimbangkan *service worker* virtual file system; atau banyak laporan hasil playground yang berbeda dari GitHub.

## Sumber

- CodeMirror 6: <https://codemirror.net/>
- MDN, iframe `sandbox`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#sandbox>
- HTML Standard, sandboxing & opaque origin: <https://html.spec.whatwg.org/multipage/browsers.html#sandboxing>
- WebContainers, lisensi: <https://webcontainers.io/enterprise>
