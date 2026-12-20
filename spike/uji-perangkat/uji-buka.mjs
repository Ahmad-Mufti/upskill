// Menguji pembukaan browser otomatis (BUKA_BROWSER=1) di mesin yang punya browser bawaan.
import { spawn } from 'node:child_process';
const cek = spawn(process.execPath, ['cek.mjs', 'fe-001-kartu-profil'], { env: { ...process.env, BUKA_BROWSER: '1' } });
let keluaran = '';
cek.stdout.on('data', (d) => { keluaran += d; });
const t = setTimeout(() => { cek.kill(); console.log(keluaran); console.log(`Browser bawaan TIDAK menyelesaikan tes dalam 60 detik di ${process.platform}`); process.exit(1); }, 60000);
cek.on('exit', () => { clearTimeout(t); console.log(keluaran); console.log(`Browser bawaan membuka halaman dan mengirim hasil di ${process.platform}`); });
