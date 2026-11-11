/*
  Servidor de desenvolvimento do Escurividência.

  Compila escurividencia.twee para build/index.html usando o SugarCube que vem dentro do
  Twine instalado, abre o jogo no navegador e recarrega a página sozinho a cada vez que o
  .twee é salvo. Não precisa instalar nada além do Twine e do Node.

    node tools/dev.js            jogar (recarrega sozinho)
    node tools/dev.js --teste    mesmo, com o painel de depuração do SugarCube
    node tools/dev.js --uma-vez  só compila build/index.html e sai
*/
const fs = require('fs');
const path = require('path');
const http = require('http');
const { exec } = require('child_process');

const RAIZ = path.join(__dirname, '..');
const TWEE = path.join(RAIZ, 'escurividencia.twee');
const SAIDA = path.join(RAIZ, 'build', 'index.html');
const PORTA = 8000;
const TESTE = process.argv.includes('--teste');
const UMA_VEZ = process.argv.includes('--uma-vez');
const ASAR = path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Twine', 'resources', 'app.asar');

/* ---------- SugarCube de dentro do Twine (arquivo .asar = pacote do Electron) ---------- */
function lerDoAsar(arquivoAsar, caminhoInterno) {
  const fd = fs.openSync(arquivoAsar, 'r');
  try {
    const cab = Buffer.alloc(16);
    fs.readSync(fd, cab, 0, 16, 0);
    const tamPickle = cab.readUInt32LE(4), tamJson = cab.readUInt32LE(12);
    const json = Buffer.alloc(tamJson);
    fs.readSync(fd, json, 0, tamJson, 16);
    let no = JSON.parse(json.toString());
    for (const parte of caminhoInterno.split('/')) no = no && no.files && no.files[parte];
    if (!no || no.offset === undefined) return null;
    const dados = Buffer.alloc(no.size);
    fs.readSync(fd, dados, 0, no.size, 8 + tamPickle + Number(no.offset));
    return dados.toString('utf8');
  } finally { fs.closeSync(fd); }
}

function carregarFormato(versao) {
  if (!fs.existsSync(ASAR)) throw new Error('Twine não encontrado em ' + ASAR);
  const js = lerDoAsar(ASAR, 'electron-build/renderer/story-formats/sugarcube-' + versao + '/format.js');
  if (!js) throw new Error('SugarCube ' + versao + ' não encontrado dentro do Twine');
  let formato = null;
  new Function('window', js)({ storyFormat: function (f) { formato = f; } });
  return formato.source;
}

/* ---------- Twee 3 -> HTML do Twine ---------- */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function lerTwee(texto) {
  const passagens = [];
  for (const bloco of texto.replace(/\r\n/g, '\n').split(/^:: /m).slice(1)) {
    const quebra = bloco.indexOf('\n');
    const cabecalho = (quebra < 0 ? bloco : bloco.slice(0, quebra)).trim();
    const corpo = quebra < 0 ? '' : bloco.slice(quebra + 1).replace(/\s+$/, '');
    const m = cabecalho.match(/^(.*?)\s*(?:\[([^\]]*)\])?\s*(\{.*\})?$/);
    passagens.push({ nome: m[1], tags: (m[2] || '').trim(), meta: m[3] ? JSON.parse(m[3]) : {}, texto: corpo });
  }
  return passagens;
}

function compilar() {
  const passagens = lerTwee(fs.readFileSync(TWEE, 'utf8'));
  const achar = (n) => passagens.find((p) => p.nome === n);
  const dados = JSON.parse(achar('StoryData').texto);
  const titulo = achar('StoryTitle').texto.trim();
  const tem = (p, t) => p.tags.split(/\s+/).includes(t);

  const normais = passagens.filter((p) => !['StoryTitle', 'StoryData'].includes(p.nome) && !tem(p, 'script') && !tem(p, 'stylesheet'));
  const pid = (nome) => normais.findIndex((p) => p.nome === nome) + 1;
  if (!pid(dados.start)) throw new Error('Passagem inicial "' + dados.start + '" não existe');

  const js = passagens.filter((p) => tem(p, 'script')).map((p) => p.texto).join('\n');
  const css = passagens.filter((p) => tem(p, 'stylesheet')).map((p) => p.texto).join('\n');
  const html = normais.map((p, i) =>
    `<tw-passagedata pid="${i + 1}" name="${esc(p.nome)}" tags="${esc(p.tags)}" position="${(i % 8) * 125},${Math.floor(i / 8) * 125}" size="100,100">${esc(p.texto)}</tw-passagedata>`
  ).join('');

  const storyData =
    `<tw-storydata name="${esc(titulo)}" startnode="${pid(dados.start)}" creator="escurividencia-dev" creator-version="1" ` +
    `ifid="${esc(dados.ifid)}" zoom="1" format="SugarCube" format-version="${esc(dados['format-version'])}" options="${TESTE ? 'debug' : ''}" hidden>` +
    `<style role="stylesheet" id="twine-user-stylesheet" type="text/twine-css">${css}</style>` +
    `<script role="script" id="twine-user-script" type="text/twine-javascript">${js}</script>` +
    html + '</tw-storydata>';

  /* replace com função: evita que "$" no código do jogo seja lido como padrão especial */
  const fonte = carregarFormato(dados['format-version']);
  const pagina = fonte.replace('{{STORY_NAME}}', () => esc(titulo)).replace('{{STORY_DATA}}', () => storyData);
  fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
  fs.writeFileSync(SAIDA, pagina);
  return normais.length;
}

function compilarComAviso() {
  try {
    const n = compilar();
    console.log(new Date().toLocaleTimeString() + '  compilado: ' + n + ' passagens');
    return true;
  } catch (e) {
    console.error(new Date().toLocaleTimeString() + '  ERRO: ' + e.message);
    return false;
  }
}

if (UMA_VEZ) process.exit(compilarComAviso() ? 0 : 1);

/* ---------- servidor que recarrega a página ---------- */
const clientes = new Set();
const RECARGA = '<script>new EventSource("/__recarregar").onmessage=function(){location.reload()};</script>';

http.createServer((req, res) => {
  if (req.url === '/__recarregar') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write('\n');
    clientes.add(res);
    req.on('close', () => clientes.delete(res));
    return;
  }
  if (req.url !== '/' && req.url !== '/index.html') { res.writeHead(404); return res.end(); }
  const pagina = fs.existsSync(SAIDA) ? fs.readFileSync(SAIDA, 'utf8') : '<p>Ainda não compilado.</p>';
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(pagina.replace('</body>', () => RECARGA + '</body>'));
}).listen(PORTA, () => {
  compilarComAviso();
  console.log('Jogo em http://localhost:' + PORTA + (TESTE ? ' (modo teste)' : '') + '. Salve o .twee e a página recarrega. Ctrl+C para parar.');
  if (!process.env.SEM_NAVEGADOR) exec((process.platform === 'win32' ? 'start "" ' : 'open ') + 'http://localhost:' + PORTA);
});

/* editores salvam em várias etapas: espera o arquivo assentar antes de compilar */
let espera = null;
fs.watch(path.dirname(TWEE), (evento, arquivo) => {
  if (arquivo !== path.basename(TWEE)) return;
  clearTimeout(espera);
  espera = setTimeout(() => {
    if (compilarComAviso()) for (const c of clientes) c.write('data: recarregar\n\n');
  }, 150);
});
