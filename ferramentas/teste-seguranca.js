// Etapa 160: teste de segurança do servidor online. Ligue o servidor (PORT=3123 node servidor.js) e rode:
//   node ferramentas/teste-seguranca.js 3123
// Cada linha deve sair OK. Usa só o Node (sem Playwright): conecta "na mão" para simular um atacante.
const net = require('net'), crypto = require('crypto');
const espera = ms => new Promise(r => setTimeout(r, ms));
function conectar(porta, { origin = 'http://localhost:' + porta, ip = '1.1.1.1' } = {}) {
  return new Promise(res => {
    const s = net.connect(porta, '127.0.0.1'); const c = { s, msgs: [], fechou: false, ok: false, buf: Buffer.alloc(0) };
    s.on('close', () => { c.fechou = true; }); s.on('error', () => {});
    s.on('data', d => { c.buf = Buffer.concat([c.buf, d]); if (!c.ok) { const i = c.buf.indexOf('\r\n\r\n'); if (i < 0) return; c.ok = c.buf.slice(0, i).toString().startsWith('HTTP/1.1 101'); c.buf = c.buf.slice(i + 4); res(c); }
      while (c.buf.length >= 2) { let n = c.buf[1] & 127, p = 2; if (n === 126) { n = c.buf.readUInt16BE(2); p = 4; } else if (n === 127) { n = Number(c.buf.readBigUInt64BE(2)); p = 10; } if (c.buf.length < p + n) break; c.msgs.push(c.buf.slice(p, p + n).toString()); c.buf = c.buf.slice(p + n); } });
    s.on('close', () => res(c));
    s.write('GET / HTTP/1.1\r\nHost: localhost:' + porta + '\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ' + crypto.randomBytes(16).toString('base64') + '\r\nSec-WebSocket-Version: 13\r\n' + (origin ? 'Origin: ' + origin + '\r\n' : '') + 'X-Forwarded-For: ' + ip + '\r\n\r\n');
  });
}
function frame(txt, { mascara = true, tam } = {}) { const d = Buffer.from(txt); const n = tam ?? d.length; let cab; if (n < 126) cab = Buffer.from([0x81, (mascara ? 128 : 0) | n]); else if (n < 65536) { cab = Buffer.alloc(4); cab[0] = 0x81; cab[1] = (mascara ? 128 : 0) | 126; cab.writeUInt16BE(n, 2); } else { cab = Buffer.alloc(10); cab[0] = 0x81; cab[1] = (mascara ? 128 : 0) | 127; cab.writeBigUInt64BE(BigInt(n), 2); }
  if (!mascara) return Buffer.concat([cab, d]); const m = crypto.randomBytes(4), x = Buffer.from(d); for (let i = 0; i < x.length; i++) x[i] ^= m[i & 3]; return Buffer.concat([cab, m, x]); }
const msg = (t, d, p) => JSON.stringify({ t, d, p });
(async () => {
  const P = +process.argv[2]; const R = (nome, ok) => console.log((ok ? 'OK   ' : 'FALHA') + ' ' + nome);
  // 1) outro site não conecta
  R('site estranho (Origin) é recusado', !(await conectar(P, { origin: 'https://site-malicioso.com' })).ok);
  // 2) anfitrião, convidado e atacante (outro IP) na sala ABCDE
  const host = await conectar(P, { ip: '10.0.0.1' }), conv = await conectar(P, { ip: '10.0.0.2' }), atk = await conectar(P, { ip: '10.0.0.9' });
  host.s.write(frame(msg('mpj', { k: 'x', c: 'ABCDE' }, 'hostid01'))); conv.s.write(frame(msg('mpj', { k: 'oi', c: 'ABCDE' }, 'convid01'))); await espera(200);
  R('convidado recebe mensagem do anfitrião', host.msgs.some(m => m.includes('convid01')));
  // atacante entra na sala e tenta se passar pelo anfitrião
  atk.s.write(frame(msg('mpj', { k: 'fechou', c: 'ABCDE' }, 'hostid01'))); await espera(200);
  R('atacante NÃO consegue usar o id do anfitrião', !conv.msgs.some(m => m.includes('fechou')));
  atk.s.write(frame(msg('mpj', { k: 'oi', c: 'ABCDE' }, 'atkid001'))); await espera(100);
  atk.s.write(frame(msg('mpj', { k: 'fechou', c: 'ABCDE' }, 'hostid01'))); await espera(200);
  R('depois de ter id próprio, também não troca para o do anfitrião', !conv.msgs.some(m => m.includes('fechou')));
  // 3) mensagem sem sala não vai a ninguém
  const n0 = conv.msgs.length + host.msgs.length; atk.s.write(frame(msg('mpj', { k: 'spam' }, 'atkid001'))); await espera(200);
  R('mensagem sem sala não é repassada', conv.msgs.length + host.msgs.length === n0);
  // 4) chutar códigos de sala em sequência
  const chut = await conectar(P, { ip: '10.0.0.7' }); for (let i = 0; i < 30; i++) chut.s.write(frame(msg('mpj', { k: 'oi', c: 'ZZ' + String(i).padStart(3, '0') }, 'chute001')));
  chut.s.write(frame(msg('mpj', { k: 'oi', c: 'ABCDE' }, 'chute001'))); await espera(300);
  R('chutar códigos: só o 1º vale, o resto é ignorado por 3 s', !host.msgs.some(m => m.includes('chute001')));
  // 5) enxurrada de mensagens derruba só o atacante
  const flood = await conectar(P, { ip: '10.0.0.8' }); const lote = []; for (let i = 0; i < 1000; i++) lote.push(frame(msg('mpe', { c: 'QQQQQ' }, 'flood001'))); flood.s.write(Buffer.concat(lote)); await espera(400);
  R('enxurrada (1000 msgs) desconecta o atacante', flood.fechou);
  // 6) mensagem gigante e sem máscara
  const big = await conectar(P, { ip: '10.0.0.6' }); big.s.write(frame('x', { tam: 50 * 1024 * 1024 }).slice(0, 14)); await espera(300); R('mensagem de 50 MB é recusada', big.fechou);
  const sm = await conectar(P, { ip: '10.0.0.5' }); sm.s.write(frame(msg('mpj', { c: 'ABCDE' }, 'semmasc1'), { mascara: false })); await espera(300); R('mensagem sem máscara é recusada', sm.fechou);
  // 7) muitas conexões do mesmo IP
  const lista = []; for (let i = 0; i < 20; i++) lista.push(await conectar(P, { ip: '10.0.0.4' })); R('limite de 16 conexões por endereço', lista.filter(c => c.ok).length === 16);
  // 8) reconexão do mesmo jogador (mesmo IP) retoma o id e NÃO avisa "saiu"
  const conv2 = await conectar(P, { ip: '10.0.0.2' }); const n1 = host.msgs.length; conv2.s.write(frame(msg('mpj', { k: 'voltei', c: 'ABCDE' }, 'convid01'))); await espera(300);
  R('reconexão do mesmo jogador funciona', host.msgs.slice(n1).some(m => m.includes('voltei')) && conv.fechou);
  R('reconexão não manda "saiu" para a sala', !host.msgs.slice(n1).some(m => m.includes('"saiu"')));
  // 9) servidor continua vivo
  const vivo = await conectar(P, { ip: '10.0.0.3' }); R('servidor continua respondendo', vivo.ok);
  process.exit(0);
})();
