// Servidor ONLINE do jogo (para Render/Railway etc.): entrega o jogo (jogo.html) e repassa as mensagens entre os jogadores.
// Não precisa instalar nada além do Node.js.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');

const PORTA = parseInt(process.env.PORT, 10) || 3000;
const ARQUIVO_JOGO = path.join(__dirname, 'jogo.html');
const clientes = new Set();
// Etapa 160: limites de segurança (ninguém derruba o servidor nem se passa por outro jogador)
const LIMITES = {
  conexoes: 300,            // jogadores conectados ao mesmo tempo, no total
  porIp: 16,                // conexões vindas do mesmo endereço (uma casa com vários jogadores cabe com folga)
  frame: 1024 * 1024,       // tamanho máximo de uma mensagem (o mundo vai em pedaços de 30 KB)
  msgsPorSeg: 400,          // mensagens por segundo de uma conexão (o envio do mundo usa ~250/s por poucos segundos)
  bytesPorSeg: 4 * 1024 * 1024,
  trocaSalaMs: 3000,        // só pode trocar de sala a cada 3 s (impede "chutar" códigos de sala em sequência)
};
const porIp = new Map();     // ip -> quantas conexões abertas
const donosDoId = new Map(); // id do jogador -> conexão (um id só pode ser usado por uma conexão)

// ---------- página do jogo ----------
const zlib = require('zlib');
let pagina = null;   // { mtime, html, gz, etag }: preparada uma vez e refeita só quando o jogo.html muda
function paginaPronta() {
  const mtime = fs.statSync(ARQUIVO_JOGO).mtimeMs;
  if (pagina && pagina.mtime === mtime) return pagina;
  const html = Buffer.from(fs.readFileSync(ARQUIVO_JOGO, 'utf8').replace('<head>', '<head><script>window.MODO_LAN = true;</script>'));   // avisa o jogo que ele está no modo LAN
  pagina = { mtime, html, gz: zlib.gzipSync(html, { level: 9 }), etag: '"' + crypto.createHash('sha1').update(html).digest('hex').slice(0, 16) + '"' };
  return pagina;
}
// Etapa 160: cabeçalhos de segurança. O jogo só pode falar com este servidor (connect-src 'self'),
// não carrega scripts de outros sites e não envia o endereço da página para ninguém.
const SEGURANCA = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'none'",
};
const servidor = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { 'Allow': 'GET, HEAD' }); res.end(); return; }   // Etapa 160: só leitura
  if (url === '/saude') { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('ok'); return; }   // o Render usa isto para saber que o servidor está vivo
  if (url === '/' || url === '/index.html' || url === '/jogo.html') {
    // Etapa 121: a página vai compactada (gzip, ~metade do tamanho) e o navegador guarda uma cópia:
    // ao recarregar, só baixa de novo se o jogo.html mudou (ETag); senão responde "304" na hora.
    let pg; try { pg = paginaPronta(); } catch (erro) { console.log('Erro ao ler o jogo.html: ' + erro.message); res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('O jogo está indisponível no momento.'); return; }
    const cab = Object.assign({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', 'ETag': pg.etag, 'Vary': 'Accept-Encoding' }, SEGURANCA);
    if (req.headers['if-none-match'] === pg.etag) { res.writeHead(304, cab); res.end(); return; }
    if (/\bgzip\b/.test(req.headers['accept-encoding'] || '')) { res.writeHead(200, Object.assign(cab, { 'Content-Encoding': 'gzip', 'Content-Length': pg.gz.length })); res.end(pg.gz); }
    else { res.writeHead(200, Object.assign(cab, { 'Content-Length': pg.html.length })); res.end(pg.html); }
  } else { res.writeHead(404, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, SEGURANCA)); res.end('Página não encontrada'); }
});

// ---------- WebSocket (feito à mão, sem bibliotecas) ----------
function enviarFrame(socket, opcode, dados) {
  const n = dados.length; let cab;
  if (n < 126) cab = Buffer.from([0x80 | opcode, n]);
  else if (n < 65536) { cab = Buffer.alloc(4); cab[0] = 0x80 | opcode; cab[1] = 126; cab.writeUInt16BE(n, 2); }
  else { cab = Buffer.alloc(10); cab[0] = 0x80 | opcode; cab[1] = 127; cab.writeBigUInt64BE(BigInt(n), 2); }
  if (!socket.destroyed) socket.write(Buffer.concat([cab, dados]));
}
const LIMITE_FILA = 2 * 1024 * 1024;   // Etapa 143: se um jogador não consegue receber (internet lenta), não acumula mais que 2 MB na memória do servidor
function repassar(origem, mensagem, sala) {   // manda para os outros jogadores DA MESMA SALA (antes ia para todo mundo conectado, de todas as salas)
  if (!sala) return;   // Etapa 160: mensagem sem sala não vai para ninguém (antes ia para todos os conectados)
  for (const c of clientes) {
    if (c === origem || c.sala !== sala) continue;
    if (c.socket.writableLength > LIMITE_FILA) { console.log('Jogador com conexão travada (' + c.ip + '): desconectado para não pesar no servidor'); c.socket.destroy(); continue; }
    enviarFrame(c.socket, 1, mensagem);
  }
}
function lerFrames(c) {
  for (;;) {
    const b = c.buf;
    if (b.length < 2) return;
    const fim = !!(b[0] & 0x80), opcode = b[0] & 0x0f, mascara = !!(b[1] & 0x80);
    let tam = b[1] & 0x7f, pos = 2;
    if (tam === 126) { if (b.length < 4) return; tam = b.readUInt16BE(2); pos = 4; }
    else if (tam === 127) { if (b.length < 10) return; tam = Number(b.readBigUInt64BE(2)); pos = 10; }
    if (tam > LIMITES.frame || !mascara) { c.socket.destroy(); return; }   // Etapa 160: mensagem grande demais ou fora do padrão (o navegador sempre mascara)
    const total = pos + (mascara ? 4 : 0) + tam;
    if (b.length < total) return;
    let dados = b.subarray(pos + (mascara ? 4 : 0), total);
    if (mascara) { const m = b.subarray(pos, pos + 4); dados = Buffer.from(dados); for (let i = 0; i < dados.length; i++) dados[i] ^= m[i & 3]; }
    c.buf = b.subarray(total);
    if (opcode === 8) { c.socket.end(); return; }            // fechar
    if (opcode === 9) { enviarFrame(c.socket, 10, dados); continue; }   // ping -> pong
    if (opcode === 10) continue;
    if (opcode !== 0 && opcode !== 1 && opcode !== 2) { c.socket.destroy(); return; }
    // Etapa 160: limite de ritmo (mensagens e bytes por segundo) e de tamanho somando os pedaços
    const agora = Date.now(); if (agora - c.janela >= 1000) { c.janela = agora; c.nJan = 0; c.bJan = 0; }
    c.nJan++; c.bJan += dados.length;
    if (c.nJan > LIMITES.msgsPorSeg || c.bJan > LIMITES.bytesPorSeg) { console.log('Conexão mandando mensagens demais (' + c.ip + '): desconectada'); c.socket.destroy(); return; }
    c.partes.push(dados); c.tamPartes += dados.length;
    if (c.tamPartes > LIMITES.frame) { c.socket.destroy(); return; }
    if (fim) {
      const msg = Buffer.concat(c.partes); c.partes = []; c.tamPartes = 0;
      if (msg.length < 60 && msg.includes('"png"')) continue;   // sinal de vida do jogo: não repassa
      let j; try { j = JSON.parse(msg.toString()); } catch (e) { continue; }   // Etapa 160: só repassa JSON válido
      if (!j || typeof j !== 'object' || typeof j.t !== 'string' || !j.d || typeof j.d !== 'object' || typeof j.d.c !== 'string') continue;
      // Etapa 160: cada conexão tem UM id de jogador. O primeiro id que ela usa fica dela; mensagens com outro id
      // (alguém tentando se passar pelo anfitrião ou por outro jogador) são descartadas.
      const id = String(j.p || '');
      if (!/^[a-z0-9]{4,20}$/.test(id)) continue;
      if (!c.peer) {
        const dono = donosDoId.get(id);
        if (dono && dono !== c) {
          if (dono.ip !== c.ip) continue;                 // outro endereço tentando usar um id que já tem dono: descarta
          dono.peer = ''; dono.socket.destroy();          // o mesmo jogador reconectou (internet caiu e voltou): a conexão velha sai sem avisar "saiu"
        }
        c.peer = id; donosDoId.set(id, c);
      }
      else if (id !== c.peer) continue;
      const sala = j.d.c.slice(0, 12);
      if (!/^[A-Z0-9]{3,12}$/.test(sala)) continue;
      if (sala !== c.sala) {   // Etapa 160: trocar de sala tem intervalo mínimo (ninguém testa milhares de códigos)
        if (c.sala && agora - c.salaEm < LIMITES.trocaSalaMs) continue;
        c.sala = sala; c.salaEm = agora;
      }
      if (j.t === 'mpj' && (j.d.k === 'oi' || j.d.k === 'ola')) console.log('Pedido de entrada numa sala, de ' + c.ip);
      c.msgs++; repassar(c, msg, sala);
    }
  }
}
servidor.on('upgrade', (req, socket) => {
  const chave = req.headers['sec-websocket-key'];
  if (!chave || String(req.headers.upgrade || '').toLowerCase() !== 'websocket') { socket.destroy(); return; }
  // Etapa 160: só aceita conexões vindas da própria página do jogo (outro site não pode usar o servidor)
  const origem = req.headers.origin;
  if (origem) { let h = ''; try { h = new URL(origem).host; } catch (e) { } if (h !== req.headers.host) { socket.destroy(); return; } }
  const ip = String(req.headers['x-forwarded-for'] || socket.remoteAddress || '?').split(',')[0].trim().replace('::ffff:', '');
  if (clientes.size >= LIMITES.conexoes || (porIp.get(ip) || 0) >= LIMITES.porIp) { socket.end('HTTP/1.1 503 Service Unavailable\r\n\r\n'); return; }
  const aceite = crypto.createHash('sha1').update(chave + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + aceite + '\r\n\r\n');
  socket.setNoDelay(true);
  const c = { socket, buf: Buffer.alloc(0), partes: [], tamPartes: 0, msgs: 0, ip, janela: Date.now(), nJan: 0, bJan: 0, sala: null, salaEm: 0, peer: '' };
  porIp.set(ip, (porIp.get(ip) || 0) + 1);
  socket.setKeepAlive(true, 15000);
  clientes.add(c);
  console.log('Jogador conectou (' + c.ip + '). Conectados agora: ' + clientes.size);
  socket.on('data', d => { c.buf = c.buf.length ? Buffer.concat([c.buf, d]) : d; if (c.buf.length > LIMITES.frame + 16) { lerFrames(c); if (c.buf.length > LIMITES.frame + 16) socket.destroy(); return; } lerFrames(c); });
  const sair = () => {
    if (!clientes.delete(c)) return;
    const n = (porIp.get(c.ip) || 1) - 1; if (n > 0) porIp.set(c.ip, n); else porIp.delete(c.ip);
    if (c.peer && donosDoId.get(c.peer) === c) donosDoId.delete(c.peer);
    console.log('Jogador saiu (' + c.ip + ', ' + c.msgs + ' mensagens enviadas). Conectados agora: ' + clientes.size);
    if (c.sala && c.peer) repassar(c, Buffer.from(JSON.stringify({ t: 'mpj', d: { k: 'saiu', c: c.sala, p: c.peer }, p: 'servidor' })), c.sala);   // avisa a sala que ele saiu (a aba fechou ou a internet caiu)
  };
  socket.on('close', sair);
  socket.on('error', () => { sair(); socket.destroy(); });
});

process.on('uncaughtException', e => { console.log('Erro inesperado (o servidor continua ligado): ' + (e && e.stack || e)); });   // Etapa 143: um erro solto não derruba todos os jogadores
process.on('unhandledRejection', e => { console.log('Promessa rejeitada (o servidor continua ligado): ' + (e && e.stack || e)); });
setInterval(() => { const m = process.memoryUsage(); console.log('Estado: ' + clientes.size + ' conectados · memória ' + Math.round(m.rss / 1048576) + ' MB'); }, 10 * 60 * 1000).unref();   // a cada 10 min no log do Render
servidor.on('error', e => {
  if (e.code === 'EADDRINUSE') console.log('\nA porta ' + PORTA + ' já está em uso. Feche o outro servidor (ou outra janela preta) e tente de novo.');
  else console.log('\nErro: ' + e.message);
  process.exit(1);
});
servidor.listen(PORTA, '0.0.0.0', () => {
  console.log('==============================================');
  console.log('  SERVIDOR DO JOGO LIGADO!');
  console.log('==============================================');
  console.log('\nOuvindo na porta ' + PORTA + '. No Render, abra o endereço https://....onrender.com que ele mostra no painel.');
  console.log('\n');
});
