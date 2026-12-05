# Escurividência — Registro de progresso

Prompts relacionados à progressão do jogo e o que foi feito em cada um (resumido).

## Sessão 1 — 2026-11-10

- **Contexto e ideia inicial:** disciplina LUDESCOLA, ficção interativa no Twine com teor filosófico, escolhas que mudam o enredo e algo para ensinar. Detetive cego, com um auxiliar, que "vê" a cena do crime na mente; estética preto e branco com rabiscos brancos; diálogos e vozes como em Undertale; cena estática que ganha elementos.

Três decisões tomadas: só feedback por enquanto, formato SugarCube e tema percepção e verdade. O feedback cobriu os pontos fortes (a mecânica já carrega o tema, o preto e branco se justifica por Locke), os riscos e sugestões (aprender errando, outros sentidos como forma de checar, desconfiar do auxiliar, silhuetas como preconceito, problema de Molyneux, escopo) e a viabilidade técnica no SugarCube.

- **faça o roteiro com as ramificações**

Roteiro criado com premissa, personagens (Tomé, Bento, Iracema, Lívia, Celso como assassino), sistema de pistas e variáveis, mapa das ramificações em diagrama, os Atos 1, 2 e 3, quatro finais (Verdade, Sorte, Engano, Dúvida) e notas de produção.

- **o desenrolar passará por alterações, mas nada que mude a história por completo. O jogo terá relatórios finais mostrando a filosofia por trás.**

Roteiro atualizado com os relatórios finais e a nota de "roteiro vivo". Sugestão: montar os relatórios a partir das variáveis do jogo.

- **por onde começamos?** / **twine no navegador, pode.**

Protótipo do Ato 1 criado em `.twee`: rabiscos em SVG, falas com bipes, as armadilhas da janela e do relógio, 3 usos de sentidos e uma prévia do relatório.

- **vamos debater o nome do jogo. pensei em algo que fosse paradoxal**

Sugestões de nomes paradoxais em três grupos (ver sem olhos, conhecimento, visual). Recomendados: "Ver para Crer" e "Sombras Brancas".

- **pensei em coisas que misturam palavras... ajude-me**

Sugestões de palavras-valise: Escurividente, Trevidência, Ouvidência, Olhouvido, Rabiscena, Sombrança, VERdade.

- **e vidência sombria? ou escura-vidência**

Comparação: "(E)vidência Sombria" tem leitura dupla, mas só na escrita; "Escuravidência" é o avesso de clarividência e fica melhor sem hífen.

- **vidência vem de vidente, não de evidência. faz sentido?**

Confirmado: vidência vem de vidente, evidência vem de *evidentia*, e as duas têm a mesma raiz latina, *videre* ("ver").

- **melhor "escurividencia" pra representar o avesso de clari...** / **sim, troque nos dois**

Nome definido: **Escurividência**, porque "escuri-" espelha "clari-". Título trocado no jogo e no roteiro.

- **como testo? aproveite os espaços para deixar breves dicas do que fazer e/ou de como usar o twine**

Passo a passo de teste no Twine, comentários "DICA" nas passagens e README com instruções e cuidados.

- **importei e as arestas estão praticamente todas sobrepostas. isso pode dar problema?**

A sobreposição é só visual e fica para as últimas etapas. Foram corrigidos dois links quebrados reais, causados por exemplos de link dentro dos comentários.

- **primeiras impressões: o jogo cria uma página rolável... falas anteriores ao rolar para cima, novas direto no centro, caixas minimizadas empilhando no máximo 4.**

Tela refeita sem rolagem: a cena fica em cima e a caixa de diálogo fica fixa embaixo. As falas anteriores viram até 4 folhas empilhadas, que podem ser relidas rolando para cima, com a seta ↑, deslizando o dedo ou clicando numa folha. As opções ficaram em duas colunas.

## Sessão 2 — 2026-11-11

- **vamos para o próximo passo**

Ato 2 criado: hub da sala e entrevistas com Iracema, Lívia e Celso, cada um com voz própria (altura e velocidade). A silhueta imaginada pela voz aparece e é apagada quando Bento corrige. Pistas: carro de Celso (só com a janela sentida), motivo (só com empatia), deslize da hora (só se a hora foi guardada) e lama nos sapatos (o sentido único do Ato 2). O relatório de prévia cobre os dois atos e cita os ídolos da tribo de Bacon nas silhuetas.

- **próximo passo.**

Ato 3 e finais criados. Na reconstrução, o ateliê volta e os rabiscos aceitos sem verificar piscam. Na acusação há quatro opções; contra Celso, o jogador marca as provas coletadas e duas iscas, e Celso responde a cada uma. Verdade exige 3 provas com o relógio; o resto vira Sorte; acusar Lívia ou Iracema dá Engano; não acusar dá Dúvida, em duas variantes. O relatório final explica a filosofia do final e das escolhas (Teeteto, Gettier e o relógio parado de Russell, caverna, Descartes e Pirro, Locke, Bacon, vidência e evidência) e lista as pistas encontradas e as que faltaram, com dicas. Um teste em Chrome headless (`tools/testar-finais.mjs`) confere os caminhos.

- **narração entre "------" e pensamentos de Tomé em nuvem**

A narração ficou entre duas linhas tracejadas, e os pensamentos de Tomé (`<<fala "pensa" ...>>`) ganharam um balão de nuvem desenhado em SVG.

- **polimento: falas de Tomé exageradas, filosóficas demais ou explicando a mecânica**

Revisão de 39 falas: Tomé fala como detetive, curto e prático; reflexões viraram pensamento ou foram cortadas; a reconstrução do Ato 3 e as lições dos finais ficaram em pensamento. Nas armadilhas da janela e do relógio, a frase do narrador e a escolha genérica deram lugar a um pensamento de dúvida e a perguntas concretas ("Você chegou a ver a tranca?", "O vidro trincou?"). Depois de aceitar, Tomé completa a cena sozinho ("Fechada e trancada", "Vidro estilhaçado") em vez de o narrador apontar o erro.

- **jogo fácil e linear; redesenho para exploração por cômodos (estilo escape room)** / **8 linhas. pode começar pelo ateliê**

Decisões: cômodos como cubos de 4 paredes; uma prancheta de 8 linhas onde Bento anota o que Tomé pede (o jogador decide o que vale anotar); sentidos livres; poucos quebra-cabeças; Tomé reage de forma imparcial, sem dizer o que é útil; personagens aparecem na parede onde estão. Mapa aprovado: ateliê, jardim, cozinha, entrada, sala e estúdio de Lívia.

Feito o ateliê: 4 paredes vistas de frente (fundo, direita, porta, esquerda), cada elemento com tocar, cheirar e uma nota possível, distrações com o mesmo peso das pistas, armadilhas da janela e do relógio e a prancheta sempre à vista. Por enquanto a porta leva ao Ato 2 antigo, e a escolha sobre a hora deixou de entregar o truque.

- **ajustes de tela e lógica do ateliê** (vários pedidos)

Pensamentos e narração fora da pilha, da releitura e do contador; barra ◀ CÔMODO ▶ acima da cena (setas do teclado giram); primeira visita a cada parede com tela preta; rabiscos antigos não reiniciam o tremido; paredes nomeadas pelo que têm; laço vermelho no elemento selecionado; escolhas no centro quando não há cena; nada é citado antes de o jogador conhecer (ex.: "tique-taque" só depois do relógio).

- **sem losango nas anotações; marcar provas = sublinhar em vermelho, impreciso**

A acusação passou a usar a prancheta: na Justificativa, as linhas viram caixas de marcar e tocar sublinha com um risco vermelho torto. Só dá para citar o que foi anotado; Celso responde a cada linha. As pistas do Ato 2 viraram anotações opcionais, e o contador de sentidos do Ato 2 acabou (sentidos livres).

## Sessão 3 — 2026-11-12

- **próximo passo** / **pode começar pela sala e entrada**

A sala virou um cômodo de 4 paredes (lareira, estante, xícaras e as portas do ateliê e da entrada). Cada morador fica numa parede, e Bento só diz "alguém" antes da conversa, para Tomé imaginar a pessoa pela voz. Depois da conversa, a silhueta fica na parede, e conversar aproxima a câmera da pessoa. Por enquanto, Iracema e Lívia esperam na sala até a cozinha e o estúdio existirem.

A entrada também tem 4 paredes: a porta da rua com o capacho, o cabideiro com a capa, o porta-guarda-chuvas, o espelho e a escada. O guarda-chuva com as iniciais C. M. é uma nova armadilha: Bento diz "molhado" sem tocar, mas tocado ou cheirado ele está seco. Na acusação, ele só conta junto com a versão de Celso ("chegou agora"). A capa é curta e ainda está molhada; senti-la abre "A senhora cheira a chuva" com Iracema, como a janela do ateliê.

Ir e voltar entre o ateliê, a sala e a entrada é livre. A pergunta sobre a hora aparece só na primeira saída do ateliê, e a reconstrução usa tudo o que o jogador conheceu na parede do corpo. Os testes cobrem as passagens novas, as ligações entre cômodos e a prova do guarda-chuva.

- **pode seguir para a cozinha**

A cozinha também tem 4 paredes: o fogão com uma panela fria que cheira a cebola, a mesa com o bilhete, o relógio de parede (que funciona e marca 22h40), a pia e a porta dos fundos, trancada por dentro com a chave na fechadura. A porta da cozinha fica na parede da estante da sala. Iracema saiu da sala e agora espera sentada à mesa da cozinha.

Tomé pede e Bento lê o bilhete em voz alta: "Ira, a febre piorou. Vem hoje, nem que seja rapidinho. Cida." Ler o bilhete abre "Quem é Cida, dona Iracema?", um terceiro caminho até a confissão do carro, além da janela e da capa. A confissão virou uma passagem só, usada pelos dois caminhos.

- **pode seguir para o jardim**

O jardim também tem 4 lados. Tomé chega a ele abrindo a porta dos fundos da cozinha: ele gira a chave que estava por dentro. Depois disso, a cozinha mostra "Ir para o jardim", e tocar a porta deixa de dizer "trancada". Os lados são:

- **Muro:** um portão de ferro com o trinco aberto.
- **Canteiro:** a quarta armadilha. Bento diz "uma pedra" sem ter chegado perto. Ao toque, é o peso de bronze, com a base do tamanho de uma mão aberta; o cheiro é de sangue.
- **Casa:** a porta da cozinha, a janela do ateliê vista de fora (entreaberta, com lama e riscos no parapeito; tocá-la também confirma a janela aberta) e as pegadas fundas, de pé grande e sapato social.
- **Árvore:** um banco de pedra, como distração.

Na acusação, o peso conta junto com a marca da mesa do ateliê. As pegadas contam junto com a lama nos sapatos de Celso, e a lama passa a valer também com as pegadas ou com o parapeito. O relatório ganhou duas pistas: a arma e as pegadas.

- **continue** (estúdio de Lívia)

Último cômodo do mapa: o estúdio, no andar de cima, subindo a escada da entrada. Lívia saiu da sala e fica na parede das telas enroladas. As paredes são:

- **Cavalete:** uma tela pela metade, com tinta azul ainda mole.
- **Escrivaninha:** a gaveta trancada com um cadeado de 3 rodas, o único quebra-cabeça de trava. Cada roda é um link que avança um número.
- **Escada:** a porta por onde se desce para a entrada.
- **Telas enroladas:** umas dez, de lona nova, cheirando a verniz.

O segredo vem do ateliê: ao tocar o avental, Tomé acha um papel no bolso, e Bento lê "gaveta da L., quatro, um, sete". Guardar o segredo na prancheta custa uma linha.

Com o cadeado aberto, a gaveta mostra recibos de cópias vendidas como originais, assinados "C. Marinho", e esboços a lápis. Os recibos contam como prova sozinhos, como o motivo, e o relatório ganhou a pista correspondente. Se Lívia já conversou com Tomé, ela comenta os papéis.

A sala agora tem só Celso. Assim, cada morador tem o seu cômodo e o mapa aprovado está completo.

- **pode seguir com a revisão do relatório**

O relatório passou a cobrir o jogo inteiro:

- **Ver e concluir:** lista as quatro armadilhas (janela, relógio, guarda-chuva e canteiro). Para cada uma que o jogador encontrou, diz se aceitou a conclusão de Bento (mostrando a frase e o que era de fato, e se depois conferiu com os sentidos) ou se perguntou.
- **A prancheta (novo):** mostra quantas linhas foram usadas, quantas vieram dos sentidos e quantas serviam como prova contra Celso. Cita William James: a experiência é aquilo a que aceitamos prestar atenção.
- **A acusação (novo, quando acusa Celso):** mostra quantas linhas foram sublinhadas e quantas se sustentaram, e explica que uma linha só vira prova quando se liga às outras.
- **As silhuetas:** citam só as pessoas com quem Tomé falou, cada uma com o palpite e a correção.
- **Iracema (novo):** quem mente sobre si pode dizer a verdade sobre o resto. Cita Hume: o sábio proporciona a crença às evidências.
- **Lívia:** os recibos da gaveta confirmam o que ela contou ou dizem o que ela calou.

**Bug corrigido:** no SugarCube, `visited("A", "B")` devolve a menor contagem, e não "visitou algum dos dois". Por isso as quatro armadilhas reapareciam a cada volta ao objeto, e "Encerrar a investigação" só surgia depois de falar com os três moradores. Agora as quatro armadilhas e o "Encerrar" usam `visited("A") or visited("B")`, e o relatório soma as visitas. Há testes para os dois casos.

- **"conto pra eles a hora do relógio?" aparece sem o player saber a hora; procure mais erros de sequência** / **faz os 12 passos + erros menores**

Fiz uma varredura passagem por passagem e corrigi o que estava fora de ordem:

- **A hora do relógio:** a pergunta "Conto a hora?" e a reconstrução dependem de o jogador ter ouvido a hora (aberto o relógio), e não só de ver o relógio desenhado. O deslize de Celso passou a ser calculado na reconstrução, em qualquer ordem: Celso disse a hora, Bento não a contou e o jogador viu o relógio.
- **A acusação e o final Engano:** quem não foi conhecido aparece pelo papel ("A filha", "A governanta", "O marchand"). As justificativas ("Ela mentiu…", "A tinta, a briga…"), a irmã de Iracema e o nome de Celso só aparecem se o jogador já sabe deles.
- **Tomé não julga nem deduz:** saíram "Mentiu por medo do emprego, não por culpa", "Fácil demais", "Então o Celso tinha muito a perder" e "Terra, só no jardim dos fundos".
- **A reconstrução não entrega mais as pistas:** Bento relê a prancheta inteira, linha por linha e sem comentar, no lugar da lista que só trazia as pistas verdadeiras. Se a folha está vazia, ele diz que está em branco.
- **Continuidade:** Iracema, que está sentada, ouve "Não precisa se levantar". Bento já chama o estúdio de "o estúdio da filha", e Lívia diz que "subiu para cá" depois da briga. A caverna só é citada se o quadro foi visto, e a cozinha ouve a respiração de Iracema.

- **dá para ir direto à sala e encerrar a investigação sem jogar; crie um parâmetro que analise o progresso do player**

Criei `setup.progresso()`, que conta os cômodos em que o jogador entrou (qualquer parede de cada um, de 6) e os moradores com quem falou (de 3). "Encerrar a investigação" só leva à reconstrução com os 6 cômodos e as 3 conversas. Antes disso, a opção leva a um aviso neutro de Bento ("Ainda tem cômodos que não vimos, detetive.", "Ainda tem gente na casa que não ouvimos"), que fala só do progresso, nunca de pistas. Nada novo aparece na tela. O progresso não mede pistas: dá para encerrar sem achar nenhuma e errar.

## Pendências para as últimas etapas

- Organizar o mapa de passagens no Twine (setas sobrepostas).
- Mover o projeto para fora do OneDrive.
