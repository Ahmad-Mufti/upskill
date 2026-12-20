(() => {
  const tests = [];
  window.$ = (s) => document.querySelector(s);
  window.test = (nama, fn, opsi = {}) => tests.push({ nama, fn, opsi });
  window.expect = (x) => ({
    toBe: (y) => { if (x !== y) throw new Error(`diharapkan ${y}, didapat ${x}`); },
    toBeTruthy: () => { if (!x) throw new Error(`diharapkan bernilai, didapat ${x}`); },
    toBeLessThanOrEqual: (y) => { if (!(x <= y)) throw new Error(`diharapkan ≤ ${y}, didapat ${x}`); },
  });
  window.__jalankan = async () => {
    const hasil = [];
    for (const t of tests) {
      if (t.opsi.hanya === 'ci') { hasil.push({ nama: t.nama, status: 'ci' }); continue; }
      try { await t.fn(); hasil.push({ nama: t.nama, status: 'lulus' }); }
      catch (e) { hasil.push({ nama: t.nama, status: 'gagal', pesan: e.message }); }
    }
    return hasil;
  };
})();
