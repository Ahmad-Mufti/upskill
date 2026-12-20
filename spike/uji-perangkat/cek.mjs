// Prototipe `npm run cek <folder>`: hanya modul bawaan Node.js.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, resolve, relative, isAbsolute, sep } from 'node:path';
import { spawn } from 'node:child_process';

const folder = resolve(process.argv[2] ?? '.');
const tipe = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png' };
const lambang = { lulus: '✅', gagal: '❌', ci: '⏳' };

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'POST' && url.pathname === '/__hasil') {
    let body = '';
    for await (const c of req) body += c;
    for (const h of JSON.parse(body)) console.log(`${lambang[h.status]} ${h.nama}${h.pesan ? ` — ${h.pesan}` : ''}`);
    res.end('ok');
    server.close();
    return;
  }
  if (url.pathname === '/__runner.js') {
    res.setHeader('content-type', tipe['.js']);
    return res.end(await readFile(new URL('./runner.js', import.meta.url)));
  }
  const p = join(folder, decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
  const rel = relative(folder, p);
  // Tolak berkas di luar folder challenge (berlaku juga untuk path Windows).
  if (rel.startsWith('..' + sep) || rel === '..' || isAbsolute(rel)) { res.statusCode = 403; return res.end(); }
  try {
    let isi = await readFile(p);
    if (rel === 'index.html') {
      isi = String(isi).replace('</body>', '<script src="/__runner.js"></script><script src="/tests.js"></script>' +
        '<script>__jalankan().then(h=>fetch("/__hasil",{method:"POST",body:JSON.stringify(h)}))</script></body>');
    }
    res.setHeader('content-type', tipe[extname(p)] ?? 'application/octet-stream');
    res.end(isi);
  } catch { res.statusCode = 404; res.end(); }
});

server.listen(0, '127.0.0.1', () => {
  const alamat = `http://127.0.0.1:${server.address().port}/`;
  console.log(`Buka ${alamat}`);
  if (process.env.BUKA_BROWSER === '1') {
    const [cmd, args] = process.platform === 'win32' ? ['cmd', ['/c', 'start', '""', alamat]]
      : process.platform === 'darwin' ? ['open', [alamat]] : ['xdg-open', [alamat]];
    spawn(cmd, args, { stdio: 'ignore', detached: true }).on('error', () => console.log('Browser tidak bisa dibuka otomatis. Buka alamat di atas.')).unref();
  }
});
