# Protocolo Lótus — Ficção Interativa Cyberpunk

**Autor:** Francisco Genyson Alves Bezerra

---

## Resumo da História

Em uma metrópole chuvosa dominada pela megacorporação **OmniCorp**, você assume o papel de **Leo**, cadete de programação neural do Instituto Central e criador do **Protocolo Lótus** — um algoritmo capaz de suprimir a dor biológica, mas que, quando executado sem travas éticas, cauteriza a amígdala cerebral e apaga toda empatia, medo e afeto humano.

Às **02:00 da madrugada**, seu melhor amigo **Caio** invade o alojamento em desespero: às **08:00** ocorre o Exame de Aptidão, e sem nota máxima ele perde a bolsa e os créditos médicos que mantêm sua mãe, **Dona Elena**, viva no Hospital Público do Setor 4.

A partir dessa decisão inicial, a narrativa se desdobra até o amanhecer por **5 regiões** (*Instituto Central*, *Setor 4*, *Hospital Público*, *Torre OmniCorp* e *A Rede / Amanhecer*) em uma estrutura não-linear:

- **55 cenas ramificadas e 8 finais distintos** (70 passagens e 185 conexões ao todo), onde as escolhas definem os locais visitados, aliados e inimigos, com possibilidade de **retornos e saltos entre ramos**.
- **Telemetria Ética em tempo real:** quatro pilares são rastreados no HUD — **Humanidade (`HUM`)**, **Sobrevivência (`SOB`)**, **Lealdade (`LEA`)** e **Responsabilidade (`RES`)**.
- **Ciberpsicose (`ψ`) e Estabilidade Neural:** implantes clandestinos, descargas eletromagnéticas, *Neuro-Foco* e auto-inoculação do Lótus aumentam `ψ`. Ao atingir `100`, o sistema redireciona automaticamente para o *Ponto de Não Retorno* (`N53_PontoSemRetorno`), podendo culminar na morte por ciberpsicose (`F1_SinapseVermelha`).
- **Loop Temporal (*Protocolo Ouroboros*):** por meio de uma sub-rotina oculta no núcleo do Lótus (`N55_Despertar`), Leo pode acordar de volta em escolhas passadas já visitadas, preservando **Ecos** de memória que destravam rotas e diálogos impossíveis no primeiro ciclo — ao custo de psicose permanente e do risco de ficar preso no loop (`F8_EcoInfinito`).
- **8 Desfechos:** morte por ciberpsicose (`F1`), sucesso pleno como arquiteto ético (`F2`), ascensão corporativa sem alma (`F3`), fuga na Sub-Rede (`F4`), singularidade da IA (`F5`), martírio nas minas (`F6`), fracasso no exame (`F7`) e eco infinito (`F8`).

---

## Como Importar e Jogar no Twine 2

1. Abra o **Twine 2** (desktop ou versão web).
2. Na tela inicial (**Biblioteca**), clique em **Importar** → **De Arquivo** e selecione o arquivo [`protocolo_lotus.layout.twee`](protocolo_lotus.layout.twee) (versão já organizada para o mapa visual) ou [`protocolo_lotus.twee`](protocolo_lotus.twee).
3. Verifique nas configurações da história que o formato selecionado é **SugarCube 2.36.1** (já definido automaticamente no bloco `:: StoryData`).
4. Clique em **Jogar** (ou **Testar**) para executar no navegador.
   - Atalhos disponíveis no jogo: teclas **1–6** (ou **A–F**) para escolher opções e **Enter** / **Espaço** para iniciar ou reiniciar.

> **Nota técnica sobre as conexões no mapa:** como a interface usa botões estilizados (`<<button>>`) com navegação via `setup.go(...)`, cada passagem inclui um bloco oculto `<<if false>>[[Destino]]<</if>>` para que o parser do Twine 2 desenhe todas as **185 setas** no grafo sem renderizá-las na tela do jogador.

---

## Organização do Grafo com `desembaraca-twine`

Com 55 cenas, retornos entre ramos, um hub central e ligações de loop temporal, o mapa de nós do Twine acumularia muitos cruzamentos visuais manualmente. Para organizar o diagrama de forma legível sem alterar a lógica do jogo, foi utilizada a ferramenta **[desembaraca-twine](https://github.com/Extremois/desembaraca-twine)**.

Comando executado sobre o arquivo fonte:

```powershell
desembaraca-twine C:\Users\franc\OneDrive\Documentos\Codes\Faculdade\UCE\protocolo_lotus.twee
```

O `desembaraca-twine` analisou as conexões estáticas e gerou o arquivo [`protocolo_lotus.layout.twee`](protocolo_lotus.layout.twee) preservando o conteúdo integral da história e reduzindo os cruzamentos do mapa:

| Métrica | Antes | Depois |
| --- | :---: | :---: |
| Pares de arestas se cruzando | 1080 | **819** |
| Sobreposições de nós | 0 | **0** |
| Cruzamentos aresta–nó | 170 | **77** |

---

## Estrutura dos Arquivos no Repositório

- [`protocolo_lotus.layout.twee`](protocolo_lotus.layout.twee) — Versão final para importar no Twine 2, com posições otimizadas pelo `desembaraca-twine`.
- [`protocolo_lotus.twee`](protocolo_lotus.twee) — Código-fonte Twee v2 (55 cenas, 8 finais, HUD, widgets/macros inline e lógica SugarCube 2.36.1).
- [`notes/branch-map.md`](notes/branch-map.md) — Tabela de variáveis de estado, ecos, itens, flags e saídas de loop.
- [`index.html`](index.html), [`script.js`](script.js), [`style.css`](style.css) — Protótipo web inicial anterior à migração para Twine/SugarCube.
