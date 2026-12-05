/*
  Testa os caminhos do Ato 3 e dos finais num Chrome headless (sem instalar nada).
  Compile antes:  node tools/dev.js --uma-vez
  Depois rode:    node tools/testar-finais.mjs
*/
import { spawn } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import path from 'node:path';

const html = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'build', 'index.html');
const perfil = path.join(tmpdir(), 'escurividencia-teste-chrome');
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',
  ['--headless=new', '--remote-debugging-port=9333', '--user-data-dir=' + perfil, 'about:blank']);
const sleep = ms => new Promise(r => setTimeout(r, ms));
let alvo;
for (let i = 0; i < 40 && !alvo; i++) {
  await sleep(250);
  try { alvo = (await (await fetch('http://127.0.0.1:9333/json')).json()).find(t => t.type === 'page'); } catch {}
}
const ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const esp = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (esp[m.id]) { esp[m.id](m); delete esp[m.id]; } };
const cmd = (method, params = {}) => new Promise(r => { esp[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const ev = async expr0 => { const expr = "var State=SugarCube.State, Engine=SugarCube.Engine;" + expr0; const r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };

await cmd('Page.navigate', { url: pathToFileURL(html).href });
await sleep(2500);

// vai até a passagem com as variáveis dadas e devolve: erros, alvos dos links, $provas, $final
const ir = (passagem, vars) => ev(`(async () => {
  Object.assign(State.variables, ${JSON.stringify(vars)});
  Engine.play(${JSON.stringify(passagem)});
  await new Promise(r => setTimeout(r, 300));
  const p = document.querySelector('#passages');
  return {
    erros: [...p.querySelectorAll('.error-view, .error')].map(e => e.textContent).join(' | '),
    links: [...p.querySelectorAll('a[data-passage]')].map(a => a.dataset.passage),
    caixas: p.querySelectorAll('.prancheta li[data-i]').length,
    provas: State.variables.provas, final: State.variables.final,
    texto: p.textContent.slice(0, 0)
  };
})()`);

const tudo = { relogioForjado: true, janelaAberta: true, carroCelso: true, motivo: true, deslize: true, lamaCelso: true,
  prancheta: ['relogio_coroa', 'carro', 'celso_hora', 'motivo', 'lama', 'janela_aberta', 'corpo', 'avental'] };
const nada = { relogioForjado: false, janelaAberta: false, carroCelso: false, motivo: false, deslize: false, lamaCelso: false, prancheta: [] };
let falhas = 0;
const conf = (nome, cond, info) => { console.log((cond ? 'ok   ' : 'FALHA') + ' ' + nome + (cond ? '' : ' ' + JSON.stringify(info))); if (!cond) falhas++; };

let r;
r = await ir('SalaN', { interpretacoes: 1 }); conf('SalaN sem erro', !r.erros, r);
r = await ir('Reconstrucao', { ...tudo, interpretacoes: 1, desenhos: ['parede', 'relogio', 'tranca'] });
conf('Reconstrucao sem erro e leva à Acusacao', !r.erros && r.links.includes('Acusacao'), r);
r = await ir('Acusacao', {}); conf('Acusacao tem 4 saídas', r.links.length === 4, r);
r = await ir('Justificativa', tudo); conf('Justificativa: cada linha da prancheta é marcável', r.caixas === 8 && !r.erros, r);
r = await ir('Justificativa', nada); conf('Justificativa com prancheta vazia: nada para marcar', r.caixas === 0 && !r.erros, r);
r = await ir('Defesa', { ...tudo, citadas: ['relogio_coroa', 'carro', 'celso_hora'] }); conf('3 provas com a coroa → Verdade', r.provas === 3 && r.links[0] === 'FinalVerdade', r);
r = await ir('Defesa', { ...tudo, citadas: ['carro', 'celso_hora', 'motivo', 'lama', 'janela_aberta'] }); conf('4 provas sem a coroa → Sorte', r.provas === 4 && r.links[0] === 'FinalSorte', r);
r = await ir('Defesa', { ...tudo, citadas: ['relogio_coroa', 'carro', 'lama'] }); conf('lama sem citar a janela não conta → Sorte', r.provas === 2 && r.links[0] === 'FinalSorte', r);
r = await ir('Defesa', { ...tudo, deslize: false, citadas: ['relogio_coroa', 'carro', 'celso_hora'] }); conf('hora de Celso sem deslize não conta → Sorte', r.provas === 2 && r.links[0] === 'FinalSorte', r);
r = await ir('Defesa', { ...tudo, citadas: ['relogio_coroa', 'corpo', 'avental'] }); conf('linhas sem relação não contam → Sorte', r.provas === 1 && r.links[0] === 'FinalSorte' && !r.erros, r);
r = await ir('Defesa', { ...tudo, citadas: [] }); conf('nenhuma linha → Sorte', r.provas === 0 && r.links[0] === 'FinalSorte', r);
for (const [f, nome] of [['FinalVerdade', 'verdade'], ['FinalSorte', 'sorte'], ['FinalEngano', 'engano'], ['FinalDuvida', 'duvida']]) {
  r = await ir(f, { ...tudo, acusado: 'Lívia', cena: ['sala', 'tranca'] }); conf(f + ' marca $final e leva ao relatório', r.final === nome && r.links[0] === 'Relatorio' && !r.erros, r);
  r = await ir('Relatorio', {}); conf('Relatorio (' + nome + ') sem erro', !r.erros, r);
}
r = await ir('FinalDuvida', nada); conf('Dúvida com poucas provas sem erro', !r.erros, r);
const pistas = await ev(`Object.assign(State.variables, ${JSON.stringify({ ...nada, tintaFresca: false })}); Engine.play('Relatorio'); document.querySelectorAll('.relatorio p').length`);
conf('Relatorio lista as 7 pistas', pistas >= 7 + 4, pistas);
const verdadeCena = await ev(`Object.assign(State.variables, {cena: ['sala','tranca','rachadura','relogio'], firme: []}); Engine.play('FinalVerdade'); JSON.stringify([State.variables.cena, State.variables.firme])`);
conf('Verdade apaga tranca/rachadura e firma o resto', verdadeCena === '[["sala","relogio"],["sala","relogio"]]', verdadeCena);

r = await ev(`(async () => { Object.assign(State.variables, ${JSON.stringify(tudo)}); Engine.play('Justificativa'); await new Promise(r => setTimeout(r, 300));
  const li = [...document.querySelectorAll('.prancheta li[data-i]')];
  li[2].click(); li[0].click(); li[6].click(); li[6].click(); li[1].click();
  const riscos = document.querySelectorAll('.prancheta svg.risco').length;
  document.querySelector('.opcoes a').click(); await new Promise(r => setTimeout(r, 300));
  return JSON.stringify([riscos, State.variables.citadas, State.variables.provas, SugarCube.State.passage]); })()`);
conf('sublinhar linhas (e desmarcar uma) → citadas em ordem', r === '[3,["relogio_coroa","carro","celso_hora"],3,"Defesa"]', r);

// ---------- ateliê em paredes e prancheta ----------
const titulos = (await cmd('Runtime.evaluate', { expression: 'SugarCube.Story.lookupWith(p => /^(Atelie|Tocar|Cheirar|Ouvir|Quadro|Cavalete|Janela|Corpo|Relogio|Mesa|Avental)/.test(p.title)).map(p => p.title)', returnByValue: true })).result.result.value;
for (const t of titulos) {
  r = await ir(t, { prancheta: [], parede: 'AtelieN' });
  conf('passagem ' + t + ' sem erro', !r.erros, r);
}
const pr = async (vars, passo) => (await cmd('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(async () => {
  var State = SugarCube.State, Engine = SugarCube.Engine;
  Object.assign(State.variables, ${JSON.stringify(vars)});
  Engine.play(${JSON.stringify(passo)}); await new Promise(r => setTimeout(r, 300));
  const p = document.querySelector('#passages');
  return { erros: [...p.querySelectorAll('.error-view, .error')].map(e => e.textContent).join(' | '),
    prancheta: State.variables.prancheta.slice(), links: [...p.querySelectorAll('.opcoes a')].map(a => a.textContent),
    linhas: p.querySelectorAll('.prancheta li').length, cena: State.variables.cena.slice() };
})()` })).result.result.value;
r = await pr({ prancheta: [], notaNova: 'quadro', voltar: 'Quadro', apagar: -1 }, 'Anotar');
conf('anotar numa folha vazia', JSON.stringify(r.prancheta) === '["quadro"]' && r.linhas === 8 && !r.erros, r);
r = await pr({ prancheta: ['quadro'], notaNova: 'quadro', voltar: 'Quadro', apagar: -1 }, 'Anotar');
conf('anotar de novo não duplica', r.prancheta.length === 1, r);
const cheia = ['quadro','cavalete','corpo','mesa_marca','avental','silencio','corpo_frio','mesa_cheiro'];
r = await pr({ prancheta: cheia, notaNova: 'relogio_coroa', voltar: 'TocarRelogio', apagar: -1 }, 'Anotar');
conf('folha cheia: 8 linhas para apagar + desistir', r.prancheta.length === 8 && r.links.length === 9 && r.links[0].startsWith('Apagar:'), r);
r = await pr({ prancheta: cheia.slice(), notaNova: 'relogio_coroa', voltar: 'TocarRelogio', apagar: 2 }, 'Anotar');
conf('apagar a linha 3 e anotar no lugar', r.prancheta[2] === 'relogio_coroa' && r.prancheta.length === 8, r);
r = await pr({ prancheta: ['relogio_coroa'], notaNova: '', voltar: '', apagar: -1 }, 'TocarRelogio');
conf('nota já anotada não aparece como escolha', !r.links.some(l => l.startsWith('Anotar')), r);
r = await pr({ prancheta: [], desenhos: ['parede','janela','corpo','relogio','quadro'], cena: [] }, 'AtelieN');
conf('parede mostra só o que já foi descrito nela', JSON.stringify(r.cena.sort()) === '["parede","quadro"]', r);

// barra de navegação: clique na seta e tecla → giram para a parede vizinha
const girar = async (inicio, acao) => (await cmd('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(async () => {
  var State = SugarCube.State, Engine = SugarCube.Engine;
  Object.assign(State.variables, { desenhos: ['parede'] }); Engine.play('${inicio}'); Engine.play('${inicio}');
  await new Promise(r => setTimeout(r, 2500));
  const nome = document.querySelector('#navegacao .lugar') && document.querySelector('#navegacao .lugar').textContent;
  ${acao}
  await new Promise(r => setTimeout(r, 300));
  return nome + ' → ' + State.passage;
})()` })).result.result.value;
r = await girar('AtelieO', "$('#navegacao a').last().trigger('click');");
conf('seta ▶ da barra gira (esquerda → fundo)', r === 'ATELIÊ → AtelieN', r);
r = await girar('AtelieO', "document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));");
conf('tecla ← gira (esquerda → porta)', r === 'ATELIÊ → AtelieS', r);
r = await girar('Quadro', "");
conf('de perto de um objeto: barra só com o nome, sem setas', r === 'ATELIÊ → Quadro', r);
r = (await cmd('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(async () => {
  var State = SugarCube.State, Engine = SugarCube.Engine;
  Object.assign(State.variables, { desenhos: ['parede', 'mesa', 'corpo', 'relogio', 'coroa'] }); Engine.play('AtelieO'); Engine.play('Relogio');
  await new Promise(r => setTimeout(r, 900));
  const svg = document.getElementById('cena');
  return JSON.stringify({ perto: svg.getAttribute('viewBox') !== '0 0 800 420' && svg.classList.contains('perto'),
    visiveis: [...svg.querySelectorAll(':scope > g:not(.fora)')].map(g => g.dataset.el).sort(), setas: document.querySelectorAll('#navegacao a').length });
})()` })).result.result.value;
conf('selecionar o relógio: câmera se aproxima e só ele (e partes) fica à vista', r === '{"perto":true,"visiveis":["coroa","relogio"],"setas":0}', r);

// ---------- lacunas de lógica: nada se apoia no que o jogador ainda não conhece ----------
const ver = async (passo, vars) => (await cmd('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(async () => {
  var State = SugarCube.State, Engine = SugarCube.Engine;
  Object.assign(State.variables, ${JSON.stringify(vars)}); Engine.play(${JSON.stringify(passo)});
  await new Promise(r => setTimeout(r, 300));
  const p = document.querySelector('#passages');
  return { falas: [...p.querySelectorAll('.fala .texto')].map(e => e.dataset.texto).join(' / '),
    links: [...p.querySelectorAll('.opcoes a')].map(a => a.textContent).join(' / '), deslize: State.variables.deslize,
    erros: p.querySelectorAll('.error-view, .error').length };
})()` })).result.result.value;
const semRelogio = { desenhos: ['parede', 'quadro'], prancheta: [], parede: 'AtelieN', revelouHora: false, deslize: false };
const comRelogio = { ...semRelogio, desenhos: ['parede', 'relogio'] };
r = await ver('OuvirAtelie', semRelogio); conf('ouvir sem conhecer o relógio: sem tique-taque', !/tique/.test(r.falas + r.links) && !r.erros, r);
r = await ver('OuvirAtelie', comRelogio); conf('ouvir conhecendo o relógio: nenhum tique-taque', /tique/.test(r.falas), r);
// o relógio já foi visitado pelo laço acima: a pergunta da hora aparece (o caso sem relógio é testado depois do reinício)
r = await ver('FimAto1', comRelogio); conf('saída conhecendo a hora: pergunta da hora', /hora do relógio/.test(r.falas), r);
r = await ver('CelsoHora', comRelogio); conf('Celso diz a hora: Tomé não aponta nada', !/Ninguém disse/.test(r.falas) && !r.erros, r);
r = await ver('Reconstrucao', { ...comRelogio, revelouHora: false, deslize: false }); conf('reconstrução fecha o deslize (hora não contada, relógio visto)', r.deslize === true, r);
r = await ver('Reconstrucao', { ...comRelogio, revelouHora: true, deslize: false }); conf('hora contada por Bento: sem deslize', r.deslize === false, r);
r = await ver('Reconstrucao', { ...comRelogio, prancheta: ['quadro', 'peso', 'banco'], pesoBronze: true, recibos: true, carroCelso: true });
conf('reconstrução relê a prancheta toda, sem listar só as pistas', /Quadro: caverna com sombras\. \/ Peso de bronze.*\. \/ Banco de pedra/.test(r.falas) && !/recibos|carro do Celso/.test(r.falas), r);
r = await ver('CelsoPerto', comRelogio); conf('Tomé não deduz o jardim diante de Celso', !/jardim/.test(r.falas), r);
r = await ver('IracemaIrma', { ...comRelogio, carroCelso: false }); conf('Tomé não inocenta Iracema', !/não por culpa/.test(r.falas), r);
r = await ver('Reconstrucao', { ...semRelogio, relogioForjado: false, janelaAberta: false, interpretacoes: 0 });
conf('reconstrução não cita relógio nem janela desconhecidos', !/relógio|janela/i.test(r.falas) && !r.erros, r);

// ---------- sala e entrada ----------
// antes do laço abaixo, que visita todas as passagens (visited() mudaria o resultado)
r = await ver('SalaN', { desenhos: ['parede'], prancheta: [] }); conf('antes de conversar: "quem", sem nome', /Quem está de pé/.test(r.links) && !/Celso/.test(r.falas + r.links), r);
r = await ver('Iracema', { desenhos: ['parede'], prancheta: [], janelaAberta: false, capaMolhada: true, carroCelso: false, parede: 'CozinhaL' });
conf('capa sentida abre "A senhora cheira a chuva"', /cheira a chuva/.test(r.links), r);
await ver('Bilhete', { desenhos: ['parede'], prancheta: [] });
r = await ver('Iracema', { desenhos: ['parede'], prancheta: [], janelaAberta: false, capaMolhada: false, carroCelso: false, parede: 'CozinhaL' });
conf('bilhete lido abre "Quem é Cida?"', /Quem é Cida/.test(r.links) && !/cheira a chuva/.test(r.links), r);
r = await ver('IracemaIrma', { desenhos: ['parede'], prancheta: [], carroCelso: false });
conf('pelo bilhete, Iracema conta do carro', /carro do seu Celso/.test(r.falas) && /Anotar: Iracema viu o carro/.test(r.links), r);
r = await ver('Iracema', { desenhos: ['parede'], prancheta: [], janelaAberta: true, carroCelso: true, parede: 'CozinhaL' });
conf('depois da confissão, as duas perguntas somem', !/Cida|cheira a chuva/.test(r.links), r);
r = await ver('SalaO', { desenhos: ['parede'], prancheta: [] }); conf('Iracema não está mais na sala', !/sentado|Iracema/.test(r.falas + r.links), r);
r = await ver('SalaL', { desenhos: ['parede'], prancheta: [] }); conf('sala → cozinha', /Ir para a cozinha/.test(r.links), r);
r = await ver('CozinhaS', { desenhos: ['parede'], prancheta: [] }); conf('cozinha → sala', /Ir para a sala/.test(r.links), r);
r = await ver('CozinhaO', { desenhos: ['parede'], prancheta: [] }); conf('porta dos fundos fechada: sem ir para o jardim', !/jardim/.test(r.links), r);
r = await ver('PortaFundos', { desenhos: ['parede'], prancheta: [] }); conf('porta dos fundos: dá para abrir', /Abrir/.test(r.links), r);
r = await ver('AbrirFundos', { desenhos: ['parede'], prancheta: [] }); conf('abrir leva ao jardim', /Sair para o jardim/.test(r.links), r);
r = await ver('CozinhaO', { desenhos: ['parede'], prancheta: [] }); conf('depois de aberta: ir para o jardim', /Ir para o jardim/.test(r.links), r);
r = await ver('TocarPortaFundos', { desenhos: ['parede'], prancheta: [] }); conf('aberta: não diz mais trancada', !/Trancada/.test(r.falas) && !/trancada/.test(r.links), r);
r = await ver('JardimS', { desenhos: ['parede'], prancheta: [] }); conf('jardim → cozinha', /Voltar para a cozinha/.test(r.links), r);
r = await ver('PesoAceito', { desenhos: ['parede'], prancheta: [], interpretacoes: 0 }); conf('aceitar "pedra" oferece a nota falsa', /Pedra no meio/.test(r.links), r);
r = await ver('TocarCanteiro', { desenhos: ['parede'], prancheta: [] }); conf('tocar o canteiro acha o peso', /Peso de bronze/.test(r.links), r);
r = await ver('SalaL', { desenhos: ['parede'], prancheta: [] }); conf('Lívia não está mais na sala', !/alguém|Lívia/.test(r.falas) && !/Quem está|Lívia/.test(r.links), r);
r = await ver('EntradaO', { desenhos: ['parede'], prancheta: [] }); conf('entrada → estúdio pela escada', /Subir a escada/.test(r.links), r);
r = await ver('TocarAvental', { desenhos: ['parede'], prancheta: [] }); conf('tocar o avental acha o papel', /Tirar o papel/.test(r.links), r);
r = await ver('BolsoAvental', { desenhos: ['parede'], prancheta: [] }); conf('o papel traz o segredo', /quatro, um, sete/.test(r.falas) && /4-1-7/.test(r.links), r);
r = await ver('TentarGaveta', { desenhos: ['parede', 'cadeado'], prancheta: [], rodas: [4, 1, 6], recibos: false }); conf('segredo errado: gaveta não abre', /não abre/.test(r.falas) && /Girar de novo/.test(r.links), r);
r = await ev("(async () => { Object.assign(State.variables, { rodas: [3, 1, 7], recibos: false }); Engine.play('Cadeado'); await new Promise(r => setTimeout(r, 300)); document.querySelector('#passages .opcoes a').click(); await new Promise(r => setTimeout(r, 300)); return JSON.stringify([State.variables.rodas, document.querySelector('#passages .opcoes a').textContent]); })()");
conf('girar a roda 1 avança um número', r === '[[4,1,7],"Girar a roda 1 (está no 4)"]', r);
r = await ver('TentarGaveta', { desenhos: ['parede', 'cadeado'], prancheta: [], rodas: [4, 1, 7], recibos: false });
const abriu = await ev('JSON.stringify([State.variables.recibos, State.variables.desenhos.includes("cadeado")])');
conf('segredo certo: abre, recibos e esboços', /Clique/.test(r.falas) && /C. Marinho/.test(r.falas) && /Anotar: Recibos/.test(r.links) && abriu === '[true,false]', [r, abriu]);
r = await ver('TentarGaveta', { desenhos: ['parede'], prancheta: [], rodas: [4, 1, 7] }); conf('voltar de uma anotação não repete o clique', !/Clique/.test(r.falas), r);
const titulos2 = (await cmd('Runtime.evaluate', { expression: 'SugarCube.Story.lookupWith(p => /^(Sala|Entrada|Ouvir|Lareira|Estante|Xicaras|Capacho|Capa|Guarda|Espelho|Escada|Iracema|Livia|Celso|Cozinha|Fogao|Bilhete|RelogioParede|Pia|PortaFundos|AbrirFundos|Jardim|Portao|Canteiro|Peso|OpcoesCanteiro|JanelaFora|Pegadas|Banco|Estudio|Gaveta|Cadeado|TentarGaveta|Recibos|TelaEstudio|Rolos|BolsoAvental|Tocar|Cheirar)/.test(p.title)).map(p => p.title)', returnByValue: true })).result.result.value;
for (const t of titulos2) {
  r = await ir(t, { prancheta: [], parede: 'SalaN' });
  conf('passagem ' + t + ' sem erro', !r.erros, r);
}
r = await ver('AtelieS', { desenhos: ['parede', 'porta'], prancheta: [] }); conf('ateliê → sala (primeira vez passa pela pergunta da hora)', /Ir para a sala/.test(r.links), r);
r = await ir('FimAto1', { desenhos: ['parede'] }); conf('fim do ateliê leva à sala', r.links.every(l => l === 'SalaN'), r);
r = await ver('SalaO', { desenhos: ['parede'], prancheta: [] }); conf('sala → entrada', /Ir para a entrada/.test(r.links), r);
r = await ver('EntradaS', { desenhos: ['parede'], prancheta: [] }); conf('entrada → sala', /Ir para a sala/.test(r.links), r);
r = await ver('Iracema', { desenhos: ['parede'], prancheta: [], janelaAberta: false, capaMolhada: false, carroCelso: false, parede: 'CozinhaL' });
conf('sem chuva sentida: sem "cheira a chuva"', !/cheira a chuva/.test(r.links), r);
r = await ir('Defesa', { ...tudo, citadas: ['guarda_seco', 'celso_galeria', 'relogio_coroa', 'carro'] }); conf('guarda-chuva seco + "chegou agora" conta', r.provas === 3 && r.links[0] === 'FinalVerdade', r);
r = await ir('Defesa', { ...tudo, citadas: ['guarda_seco', 'relogio_coroa', 'carro'] }); conf('guarda-chuva seco sozinho não conta', r.provas === 2, r);
r = await ver('GuardaAceito', { desenhos: ['parede'], prancheta: [], interpretacoes: 0 }); conf('aceitar "molhado" oferece a nota falsa', /molhado/.test(r.links), r);

r = await ir('Defesa', { ...tudo, citadas: ['relogio_coroa', 'peso', 'marca_tamanho', 'carro'] }); conf('peso + marca da mesa conta', r.provas === 3 && r.links[0] === 'FinalVerdade', r);
r = await ir('Defesa', { ...tudo, citadas: ['relogio_coroa', 'peso', 'carro'] }); conf('peso sem a marca não conta', r.provas === 2, r);
r = await ir('Defesa', { ...tudo, citadas: ['relogio_coroa', 'pegadas_fundas', 'lama'] }); conf('pegadas + lama: as duas contam', r.provas === 3, r);

r = await ir('Defesa', { ...tudo, citadas: ['relogio_coroa', 'recibos', 'carro'] }); conf('recibos contam sozinhos', r.provas === 3, r);

// ---------- reiniciar com confirmação ----------
const reini = async acao => (await cmd('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(async () => {
  var State = SugarCube.State, Engine = SugarCube.Engine;
  Object.assign(State.variables, { prancheta: ['quadro'], desenhos: ['parede'] }); Engine.play('AtelieN');
  await new Promise(r => setTimeout(r, 300));
  document.getElementById('reiniciar').click();
  const aberto = !document.getElementById('confirmar').hidden;
  ${acao}
  await new Promise(r => setTimeout(r, 300));
  return JSON.stringify({ aberto, fechado: document.getElementById('confirmar') ? document.getElementById('confirmar').hidden : null, passagem: State.passage });
})()` })).result.result.value;
r = await reini("document.querySelector('#confirmar .nao').click();");
conf('reiniciar → Não: fecha e continua na partida', r === '{"aberto":true,"fechado":true,"passagem":"AtelieN"}', r);
r = await reini("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));");
conf('reiniciar → Esc: fecha e continua na partida', r === '{"aberto":true,"fechado":true,"passagem":"AtelieN"}', r);
await ev("document.getElementById('reiniciar').click(); document.querySelector('#confirmar .sim').click();");
await sleep(2500);
r = await ev("JSON.stringify([State.passage, State.variables.prancheta.length])");
conf('reiniciar → Sim: volta ao início com a prancheta vazia', r === '["Inicio",0]', r);


// ---------- relatório (depois do reinício: histórico limpo) ----------
const rel = async (antes, vars) => (await cmd('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(async () => {
  var State = SugarCube.State, Engine = SugarCube.Engine;
  for (const p of ${JSON.stringify(antes)}) Engine.play(p);
  Object.assign(State.variables, ${JSON.stringify(vars)}); Engine.play('Relatorio');
  await new Promise(r => setTimeout(r, 300));
  const p = document.querySelector('#passages');
  return { texto: p.querySelector('.relatorio').textContent, erros: p.querySelectorAll('.error-view, .error').length };
})()` })).result.result.value;
r = await ver('AtelieO', { desenhos: [], prancheta: [] }); r = await ver('FimAto1', { desenhos: ['parede', 'relogio'], prancheta: [] });
conf('relógio visto mas hora não ouvida: não pergunta da hora', !/hora/.test(r.falas) && r.links === 'Ir até a sala', r);
r = await ver('Acusacao', { carroCelso: false });
conf('acusação sem ter conhecido ninguém: só papéis', r.links === 'A filha. / A governanta. / O marchand. / Não vou acusar ninguém esta noite.', r);
r = await ver('FinalEngano', { acusado: 'Iracema', carroCelso: false, motivo: false });
conf('engano sem conhecer Iracema nem a irmã', /A governanta é presa/.test(r.falas) && !/irmã|Celso/.test(r.falas), r);
r = await ver('Reconstrucao', { prancheta: [], interpretacoes: 0 }); conf('reconstrução: quadro não visto, sem caverna; folha em branco', !/caverna/.test(r.falas) && /em branco/.test(r.falas), r);
r = await rel([], { final: 'duvida', prancheta: ['quadro', 'corpo_frio'] });
conf('relatório sem armadilhas nem conversas: não fala delas', !/Ver e concluir|silhuetas|Iracema\./.test(r.texto) && /Linhas usadas: 2 de 8\. Vindas dos sentidos de Tomé: 1\./.test(r.texto) && !r.erros, r);
r = await rel(['JanelaAceita', 'RelogioDescrito', 'Iracema'], { final: 'sorte', acusado: 'Celso', citadas: ['carro', 'avental'], provas: 1, janelaAberta: true, carroCelso: true, prancheta: ['carro', 'avental'] });
conf('relatório: armadilha aceita e conferida, armadilha perguntada, silhueta só de quem falou, Iracema, acusação',
  /você aceitou "Está fechada\. Ninguém saiu por ali\."\. Na verdade, estava encostada.*conferiu com os sentidos/.test(r.texto) && /◆ O relógio: você perguntou/.test(r.texto)
  && !/guarda-chuva:|canteiro:/.test(r.texto) && /Iracema, pela voz grave/.test(r.texto) && !/Lívia, pela voz/.test(r.texto)
  && /Hume/.test(r.texto) && /Linhas sublinhadas: 2\. Que se sustentaram diante de Celso: 1\./.test(r.texto) && !r.erros, r.texto);

r = await ev(`(async () => { Engine.play('Janela'); Engine.play('JanelaDescrita'); Engine.play('Janela'); await new Promise(r => setTimeout(r, 300));
  return [...document.querySelectorAll('#passages .opcoes a')].map(a => a.textContent).join(' / '); })()`);
conf('armadilha respondida não se repete ao voltar', !/Certo\. Fechada/.test(r) && /Tocar/.test(r), r);
r = await ev(`(async () => { Object.assign(State.variables, { desenhos: ['parede'] }); Engine.play('Celso'); Engine.play('SalaN'); await new Promise(r => setTimeout(r, 300));
  return [...document.querySelectorAll('#passages .opcoes a')].map(a => a.textContent).join(' / '); })()`);
conf('encerrar com uma conversa só: ainda não libera', /Encerrar a investigação/.test(r), r);
r = await ir('SalaN', {}); conf('progresso incompleto: encerrar leva ao aviso de Bento', r.links.includes('AindaNao') && !r.links.includes('Reconstrucao'), r);
r = await ver('AindaNao', {}); conf('aviso fala de cômodos e de gente, sem pistas', /cômodos que não vimos/.test(r.falas) && /gente/.test(r.falas), r);
r = await ev(`(async () => { for (const p of ['SalaN', 'EntradaN', 'CozinhaN', 'JardimN', 'EstudioN', 'Iracema', 'Livia', 'Celso', 'SalaN']) Engine.play(p);
  await new Promise(r => setTimeout(r, 300));
  return JSON.stringify([SugarCube.setup.progresso(), [...document.querySelectorAll('#passages a[data-passage]')].map(a => a.dataset.passage).includes('Reconstrucao')]); })()`);
conf('6 cômodos e 3 moradores: encerrar libera', r === '[{"comodos":6,"moradores":3,"ok":true},true]', r);

console.log(falhas ? falhas + ' falha(s)' : 'tudo certo');
chrome.kill();
process.exit(falhas ? 1 : 0);
