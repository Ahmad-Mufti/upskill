// Membaca isi issue pengajuan. Semua isinya dianggap berbahaya: hanya nilai yang
// cocok dengan pola ketat yang diteruskan, dan sisanya ditolak tanpa ditampilkan ulang.
export const POLA = {
  repo: /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/[A-Za-z0-9._-]{1,100}$/,
  commit: /^[0-9a-f]{40}$/,
  challenge: /^[a-z]{2,4}-[0-9]{3}$/,
};

export function bacaPengajuan(isi, pengirim) {
  if (typeof isi !== 'string' || isi.length > 5000) return { sah: false, alasan: 'isi tidak wajar' };
  const nilai = {};
  for (const bagian of isi.replace(/\r\n/g, '\n').split(/^### /m).slice(1)) {
    const [judul, ...sisa] = bagian.split('\n');
    const kunci = judul.trim().toLowerCase();
    if (!Object.hasOwn(POLA, kunci)) continue;
    if (Object.hasOwn(nilai, kunci)) return { sah: false, alasan: `${kunci} ditulis dua kali` };
    nilai[kunci] = sisa.join('\n').trim();
  }
  for (const [kunci, pola] of Object.entries(POLA)) {
    if (!pola.test(nilai[kunci] ?? '')) return { sah: false, alasan: `${kunci} tidak sah` };
  }
  const pemilik = nilai.repo.split('/')[0];
  if (pemilik.toLowerCase() !== String(pengirim).toLowerCase()) return { sah: false, alasan: 'repo bukan milik pengirim' };
  return { sah: true, ...nilai };
}
