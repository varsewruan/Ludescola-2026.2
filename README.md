# Escurividência

Ficção interativa em Twine (SugarCube) para a disciplina LUDESCOLA. Um detetive cego monta a cena do crime na mente a partir do que os outros lhe contam.

## Como testar (recarrega sozinho)

Precisa do Twine instalado (o SugarCube é lido de dentro dele) e do Node.js.

1. Dê dois cliques em `jogar.cmd`. O jogo abre no navegador em <http://localhost:8000>.
2. Edite e salve `escurividencia.twee`: a página recarrega sozinha em menos de 1 segundo.
3. Para ver as variáveis mudando, rode `jogar.cmd --teste` (painel de depuração do SugarCube).
4. Para parar, feche a janela preta do terminal ou aperte Ctrl+C nela.
5. Para conferir os finais sem jogar tudo: `node tools/dev.js --uma-vez` e depois `node tools/testar-finais.mjs` (usa o Chrome instalado, sem janela).

O `.twee` é a fonte do jogo. O Twine serve para ver o mapa das passagens: importe o `.twee` quando quiser olhar o mapa, mas edite sempre o `.twee` (ou, se editar no Twine, exporte como Twee e substitua o arquivo).

**Sem Twine instalado:** em <https://twinery.org>, **Use it online** > **Importar** > `escurividencia.twee` > **Jogar**.

## Controles

1. Avance as falas clicando, ou com Enter, Espaço ou Z. Para reler falas antigas, role para cima (roda do mouse, seta ↑ ou deslizando o dedo) ou clique numa das folhas empilhadas. Jogue com o som ligado.

## Dicas de Twine

- **O Twine no navegador guarda tudo no próprio navegador.** Limpar os dados do site ou usar uma aba anônima apaga as histórias. Faça backup em **Biblioteca > Arquivar** (Library > Archive).
- **Editar no Twine não altera o `.twee`.** Para trazer as mudanças de volta ao repositório: **Construir > Exportar como Twee** (Build > Export As Twee) e substitua o arquivo.
- **Reimportar** um `.twee` com o mesmo nome substitui a história que está na Biblioteca. Exporte antes, se tiver mudado algo lá.
- **Formato:** confira em **História > Detalhes** (Story > Details) se está como SugarCube 2.
- **Testar a partir de qualquer ponto:** selecione uma passagem e use **Testar a partir daqui** (Test From Here). As variáveis começam como definidas em `StoryInit`.
- **Comentários `/* DICA: ... */`** dentro das passagens explicam como cada parte funciona. Eles não aparecem no jogo.

## O que testar no jogo

- O traço dos rabiscos e o tremor do que ainda não foi confirmado.
- O ritmo do texto e o som dos bipes.
- As duas armadilhas: aceitar ou questionar Bento na janela e no relógio.
- O ateliê em 4 paredes: girar, examinar cada elemento, tocar e cheirar à vontade, ouvir a sala.
- A sala e a entrada em 4 paredes, indo e voltando pelas portas; moradores que só são descritos depois de falarem.
- A cozinha: Iracema à mesa e o bilhete da irmã, que abre outra pergunta na conversa com ela.
- O jardim: abrir a porta dos fundos, a armadilha do canteiro ("uma pedra"), o peso de bronze, as pegadas e a janela do ateliê vista de fora.
- O estúdio de Lívia (escada da entrada): o segredo no bolso do avental do ateliê e o cadeado de 3 rodas da gaveta.
- A armadilha do guarda-chuva na entrada ("molhado, claro") e a capa que leva à chuva de Iracema.
- A prancheta de Bento (8 linhas): anotar, folha cheia, apagar uma linha para anotar outra.
- As anotações das conversas do Ato 2 (opcionais, como no ateliê).
- As silhuetas imaginadas pela voz e a correção de Bento.
- As pistas condicionais: o cheiro de chuva em Iracema (só com a janela sentida), o tom com Lívia e o deslize de Celso (só se a hora foi guardada).
- A reconstrução: rabiscos que vieram de conclusões aceitas piscam.
- A acusação pela prancheta: sublinhar em vermelho as linhas que Tomé vai citar; Celso responde a cada uma.
- Os quatro finais (Verdade, Sorte, Engano, Dúvida) e o relatório com as pistas encontradas e as que faltaram.

Roteiro completo: documento "Escurividência — Roteiro" no Claude.
