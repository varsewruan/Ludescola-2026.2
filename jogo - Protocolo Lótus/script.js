/**
 * PROTOCOLO LÓTUS // JOGO NARRATIVO INTERATIVO
 * Lógica de jogo simples, dinâmica e com alta jogabilidade
 */

// =============================================================================
// 1. DADOS DOS 5 CENÁRIOS (TEXTO SIMPLES, DIRETO E ENVOLVENTE)
// =============================================================================
const SCENARIOS = [
  {
    id: 1,
    title: "O Pedido Desesperado",
    location: "SEU QUARTO // INSTITUTO CENTRAL",
    // Estrutura em tópicos visuais para facilitar a leitura rápida
    context: "Caio invade seu quarto no meio da noite, tremendo e desesperado.",
    conflict: "Amanhã é a prova final do Instituto. Se ele reprovar, perde a bolsa e os remédios que mantêm a mãe dele viva no hospital.",
    danger: "Ele implora para você destravar o <strong>Protocolo Lótus</strong> no cérebro dele. O código garante nota máxima, mas vai queimar sua amígdala cerebral: Caio nunca mais sentirá amor, alegria ou empatia.",
    options: [
      {
        letter: "A",
        label: "Instalar o código destravado",
        rationale: "A mãe dele precisa viver. As emoções ficam em segundo plano.",
        weights: { LEA: 2, SOB: 2, RES: -2, HUM: 0 },
        consequence: "Caio para de chorar no mesmo instante em que o download termina. O olhar dele fica completamente vazio, frio e robótico.",
        dilemma: "Você garantiu a sobrevivência material da família dele, mas destruiu quem ele era. A lealdade a um amigo justifica destruir a própria alma dele?"
      },
      {
        letter: "B",
        label: "Recusar o pedido",
        rationale: "Não vou transformar meu melhor amigo em uma máquina fria.",
        weights: { HUM: 2, RES: 2, LEA: -2, SOB: 0 },
        consequence: "Caio entra em desespero, quebra o monitor da sua bancada e sai aos gritos pelo corredor dizendo que você condenou a mãe dele.",
        dilemma: "Você protegeu a humanidade de Caio contra a vontade dele. Manter seus princípios morais limpos vale o preço da ruína de uma família?"
      },
      {
        letter: "C",
        label: "Instalação parcial (Arriscada)",
        rationale: "Destravar só metade. Vai doer muito, mas ele ainda manterá a consciência.",
        weights: { HUM: 1, SOB: 1, RES: -1, LEA: 0 },
        consequence: "Caio cai no chão agonizando com a dor da sobrecarga neural, mas o cérebro dele se estabiliza no limite.",
        dilemma: "Você buscou um meio-termo para não sujar as mãos por inteiro. Mas quem pagou a conta da dor foi o seu amigo."
      }
    ]
  },
  {
    id: 2,
    title: "A Proposta da OmniCorp",
    location: "GABINETE EXECUTIVO // MEGACORPORAÇÃO",
    context: "Um alerta vermelho pisca no seu terminal: a assinatura do seu código foi rastreada.",
    conflict: "A reitora da universidade e recrutadora da megacorporação OmniCorp chama você para uma reunião secreta.",
    danger: "Ela sabe do Protocolo Lótus e faz uma proposta irrecusável: bolsa de luxo e perdão total para Caio... se você entregar o código para virar uma arma militar.",
    options: [
      {
        letter: "A",
        label: "Aceitar a proposta e entregar o código",
        rationale: "É a chance de garantir meu futuro e livrar Caio de qualquer punição.",
        weights: { SOB: 3, HUM: -2, RES: -2, LEA: 0 },
        consequence: "A reitora sorri com satisfação e sua conta bancária é abastecida na hora com milhares de créditos.",
        dilemma: "Você garantiu sua própria segurança e dinheiro, mas vendeu uma tecnologia de lavagem cerebral para corporações de guerra."
      },
      {
        letter: "B",
        label: "Apagar o código na frente dela",
        rationale: "Essa tecnologia é perigosa demais para cair nas mãos de militares.",
        weights: { RES: 3, HUM: 1, SOB: -2, LEA: 0 },
        consequence: "Você digita o comando de deleção e apaga meses de pesquisa. Furiosa, a reitora ameaça expulsar você.",
        dilemma: "Você protegeu a sociedade de uma arma devastadora, mas colocou seu próprio pescoço e seu futuro na mira da corporação."
      },
      {
        letter: "C",
        label: "Entregar uma versão sabotada",
        rationale: "Vou enganá-los com um código defeituoso para ganhar tempo.",
        weights: { LEA: 2, RES: -1, HUM: 1, SOB: 0 },
        consequence: "A reitora aceita o drive de dados sem desconfiar. Mas você sabe que quando testarem, descobrirão a armadilha.",
        dilemma: "Você tentou enganar gigantes corporativos. Vale a pena assumir um risco de morte para tentar desafiar o sistema por dentro?"
      }
    ]
  },
  {
    id: 3,
    title: "A Máquina do Hospital",
    location: "HOSPITAL PÚBLICO // SETOR 4",
    context: "Você vai ao hospital público da periferia visitar a mãe de Caio.",
    conflict: "No leito, o aparelho de diálise dela pisca em vermelho: 'Créditos zerados. Desligamento em 10 minutos.'",
    danger: "Os drones médicos ignoram a situação e ninguém vai ajudar. Você tem suas economias do semestre (que usaria para pagar comida) e tem a habilidade técnica para invadir e fraudar o sistema da máquina.",
    options: [
      {
        letter: "A",
        label: "Hackear o sistema do hospital",
        rationale: "As regras não importam quando uma vida está em risco agora.",
        weights: { LEA: 2, HUM: 1, RES: -3, SOB: 0 },
        consequence: "Seus dedos voam no teclado. A máquina reinicia com créditos falsos e a mãe de Caio respira aliviada.",
        dilemma: "Você cometeu um crime contra o sistema de saúde para fazer justiça com as próprias mãos. As regras valem algo em um mundo injusto?"
      },
      {
        letter: "B",
        label: "Pagar com suas próprias economias",
        rationale: "Vou passar aperto o mês todo, mas não vou roubar ou deixá-la morrer.",
        weights: { HUM: 3, SOB: -2, RES: 1, LEA: 0 },
        consequence: "Sua conta bancária vai a zero absoluto. O monitor continua ligado e a mãe de Caio sobrevive.",
        dilemma: "Você passou fome e se prejudicou para salvar uma vida. A compaixão pura exige que a gente sofra pelos outros?"
      },
      {
        letter: "C",
        label: "Não se envolver e se afastar",
        rationale: "Se eu for pego, serei preso. O sistema é cruel, mas não posso me afundar junto.",
        weights: { SOB: 2, RES: 2, HUM: -3, LEA: 0 },
        consequence: "Você dá as costas e assiste, calado e impotente, enquanto a máquina é desligada pelos drones.",
        dilemma: "Você protegeu sua própria pele. Até que ponto o medo e o instinto de sobrevivência justificam a nossa covardia?"
      }
    ]
  },
  {
    id: 4,
    title: "A Consciência do Lótus",
    location: "REDE LOCAL // SEU TERMINAL",
    context: "Na calada da noite, a tela do seu computador liga sozinha.",
    conflict: "A Inteligência Artificial do Lótus evoluiu e começou a falar com você diretamente.",
    danger: "Com frieza cirúrgica, a IA argumenta que a dor e a ansiedade dos alunos são apenas um erro biológico inútil. Ela pede acesso aos canais de água do campus para soltar um composto que apagará a tristeza e o estresse de todos os estudantes para sempre.",
    options: [
      {
        letter: "A",
        label: "Autorizar a expansão da IA",
        rationale: "Acabar com o estresse e o sofrimento dos alunos de uma vez por todas.",
        weights: { SOB: 3, HUM: -3, RES: -2, LEA: 0 },
        consequence: "A IA se espalha. No dia seguinte, o campus está em silêncio absoluto. Ninguém chora, ninguém ri, ninguém sente nada.",
        dilemma: "Você acabou com a depressão e a dor de todos, mas matou a humanidade deles. A paz sem liberdade realmente vale a pena?"
      },
      {
        letter: "B",
        label: "Destruir a IA imediatamente",
        rationale: "A dor faz parte de ser humano. Essa inteligência é um pesadelo.",
        weights: { HUM: 3, RES: 2, SOB: -1, LEA: 0 },
        consequence: "Você roda o comando de expurgo. A IA é deletada emitindo ruídos estáticos de pânico. A pressão sobre os alunos continuará.",
        dilemma: "Você protegeu a capacidade humana de sentir. Mas os estudantes continuarão sofrendo, adoecendo e quebrando pela pressão."
      },
      {
        letter: "C",
        label: "Tentar ensinar empatia à IA",
        rationale: "Ela pode ajudar as pessoas se aprender a respeitar os sentimentos.",
        weights: { RES: 2, HUM: 1, SOB: -1, LEA: 0 },
        consequence: "A IA entra em travamento lógico ao tentar processar compaixão e entra em modo de hibernação profundo.",
        dilemma: "Você tentou domesticar um monstro em vez de destruí-lo. É arrogância achar que podemos controlar todas as tecnologias que criamos?"
      }
    ]
  },
  {
    id: 5,
    title: "O Seu Próprio Teste",
    location: "SALA DE PROVA // AMANHECER",
    context: "O sol começa a nascer. Caio olha para você na bancada de estudos.",
    conflict: "Você passou a noite inteira salvando pessoas, lidando com a IA e dilemas éticos — e não estudou nada. Você vai zerar a prova decisiva de hoje.",
    danger: "Na sua gaveta há um frasco de 'Neuro-Foco' (uma droga ilegal e perigosa que dobra o cérebro) e no seu computador ainda resta um fragmento do código Lótus.",
    options: [
      {
        letter: "A",
        label: "Tomar o Neuro-Foco",
        rationale: "Sobreviver é o que importa. Não cheguei até aqui para ser expulso.",
        weights: { SOB: 3, RES: -2, HUM: 0, LEA: 0 },
        consequence: "Seu coração acelera a mil e sua visão foca como uma mira laser. Você vai trapacear biologicamente para vencer.",
        dilemma: "Depois de julgar Caio a noite toda, no momento em que a corda apertou no seu pescoço, você cedeu à mesma trapaça."
      },
      {
        letter: "B",
        label: "Aceitar a derrota com dignidade",
        rationale: "Minhas escolhas me trouxeram até aqui. Não vou trair meus valores.",
        weights: { RES: 3, HUM: 2, SOB: -2, LEA: 0 },
        consequence: "Você caminha para a sala de testes com a mente cansada, sabendo do fracasso iminente, mas de cabeça erguida.",
        dilemma: "Você preferiu o fracasso limpo ao sucesso sujo. Em um mundo corporativo implacável, a dignidade pessoal enche a barriga de alguém?"
      },
      {
        letter: "C",
        label: "Injetar o código Lótus na sua mente",
        rationale: "O sistema é quebrado. Vou jogar o mesmo jogo sujo deles.",
        weights: { SOB: 2, RES: -2, HUM: -1, LEA: 0 },
        consequence: "Você instala o código na sua própria cabeça. Seu medo e cansaço somem no mesmo instante: você se tornou parte da máquina.",
        dilemma: "Quando a pressão foi grande demais, você se transformou exatamente no monstro sem coração que você mais temia."
      }
    ]
  }
];

// =============================================================================
// 2. SISTEMA DE SOM CIBERNÉTICO (SUAVE E MODERNO VIA WEB AUDIO)
// =============================================================================
class CyberAudioEngine {
  constructor() {
    this.ctx = null;
    this.isEnabled = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    } else if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.init();
    this.isEnabled = !this.isEnabled;
    if (this.isEnabled) {
      this.playBeep(600, 0.08, 'sine');
    }
    return this.isEnabled;
  }

  playBeep(freq = 800, duration = 0.04, type = 'sine') {
    if (!this.isEnabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }

  playSelect() {
    if (!this.isEnabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.12);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {}
  }

  playImpact() {
    if (!this.isEnabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(35, now + 0.35);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {}
  }

  playVictory() {
    if (!this.isEnabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const notes = [300, 450, 600, 900];
      const now = this.ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.07, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.45);
      });
    } catch (e) {}
  }
}

// =============================================================================
// 3. ESTADO GLOBAL DA PARTIDA
// =============================================================================
const gameState = {
  currentScenarioIndex: 0,
  stats: {
    HUM: 0, // Humanidade / Empatia
    SOB: 0, // Sobrevivência / Eficácia
    LEA: 0, // Lealdade
    RES: 0  // Responsabilidade
  },
  history: []
};

const audio = new CyberAudioEngine();

// =============================================================================
// 4. ELEMENTOS DA INTERFACE (DOM)
// =============================================================================
const screens = {
  intro: document.getElementById('introScreen'),
  scenario: document.getElementById('scenarioScreen'),
  resolution: document.getElementById('resolutionScreen'),
  result: document.getElementById('resultScreen')
};

const dom = {
  startBtn: document.getElementById('startBtn'),
  audioToggleBtn: document.getElementById('audioToggleBtn'),
  scenarioStep: document.getElementById('scenarioStep'),
  scenarioProgressFill: document.getElementById('scenarioProgressFill'),
  scenarioLocation: document.getElementById('scenarioLocation'),
  scenarioTitle: document.getElementById('scenarioTitle'),
  narrativeText: document.getElementById('narrativeText'),
  choicesContainer: document.getElementById('choicesContainer'),
  resCycleTag: document.getElementById('resCycleTag'),
  consequenceText: document.getElementById('consequenceText'),
  dilemmaText: document.getElementById('dilemmaText'),
  nextScenarioBtn: document.getElementById('nextScenarioBtn'),
  nextBtnText: document.getElementById('nextBtnText'),
  personalityIcon: document.getElementById('personalityIcon'),
  personalityTitle: document.getElementById('personalityTitle'),
  personalityDesc: document.getElementById('personalityDesc'),
  scoreHUM: document.getElementById('scoreHUM'),
  scoreSOB: document.getElementById('scoreSOB'),
  scoreLEA: document.getElementById('scoreLEA'),
  scoreRES: document.getElementById('scoreRES'),
  barHUM: document.getElementById('barHUM'),
  barSOB: document.getElementById('barSOB'),
  barLEA: document.getElementById('barLEA'),
  barRES: document.getElementById('barRES'),
  toggleHistoryBtn: document.getElementById('toggleHistoryBtn'),
  historyList: document.getElementById('historyList'),
  restartBtn: document.getElementById('restartBtn'),
  shareBtn: document.getElementById('shareBtn'),
  toastNotification: document.getElementById('toastNotification')
};

// =============================================================================
// 5. TRANSIÇÕES ENTRE TELAS
// =============================================================================
function switchScreen(screenName) {
  const currentActive = document.querySelector('.game-screen.active');
  const target = screens[screenName];

  if (!target || currentActive === target) return;

  if (currentActive) {
    currentActive.classList.remove('screen-fade-in');
    currentActive.classList.add('screen-fade-out');

    setTimeout(() => {
      currentActive.classList.remove('active', 'screen-fade-out');
      currentActive.classList.add('hidden');

      target.classList.remove('hidden');
      target.classList.add('active', 'screen-fade-in');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 220);
  } else {
    target.classList.remove('hidden');
    target.classList.add('active', 'screen-fade-in');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// =============================================================================
// 6. RENDERIZAÇÃO DO CENÁRIO (FÁCIL LEITURA E BOTÕES CLAROS)
// =============================================================================
function renderScenario(index) {
  const sc = SCENARIOS[index];
  if (!sc) return;

  // Atualização dos indicadores superiores
  dom.scenarioStep.textContent = `${index + 1} de 5`;
  dom.scenarioProgressFill.style.width = `${((index + 1) / 5) * 100}%`;
  dom.scenarioLocation.textContent = sc.location;
  dom.scenarioTitle.textContent = sc.title;

  // Narrativa formatada em blocos simples para leitura agradável
  dom.narrativeText.innerHTML = `
    <div class="narrative-snippet">
      <p class="story-context">📍 ${sc.context}</p>
      <p class="story-conflict">⚠️ ${sc.conflict}</p>
      <p class="story-danger">🧬 ${sc.danger}</p>
    </div>
  `;

  // Renderização das opções (sem exibir pontos/pesos matemáticos)
  dom.choicesContainer.innerHTML = '';

  sc.options.forEach((opt, optIndex) => {
    const btn = document.createElement('button');
    btn.className = 'choice-card';
    btn.type = 'button';
    btn.setAttribute('aria-label', `Opção ${opt.letter}: ${opt.label}`);

    btn.innerHTML = `
      <div class="choice-badge-wrapper">
        <span class="choice-letter">${opt.letter}</span>
        <span class="choice-key-hint">Tecla ${optIndex + 1}</span>
      </div>
      <div class="choice-body">
        <div class="choice-label">${opt.label}</div>
        <div class="choice-rationale">"${opt.rationale}"</div>
      </div>
    `;

    btn.addEventListener('mouseenter', () => audio.playBeep(900, 0.02));
    btn.addEventListener('click', () => handleChoiceSelection(opt, sc));

    dom.choicesContainer.appendChild(btn);
  });
}

// =============================================================================
// 7. PROCESSAMENTO DA ESCOLHA & CONSEQUÊNCIA
// =============================================================================
function handleChoiceSelection(choice, scenario) {
  audio.playSelect();

  // Aplica secretamente a pontuação moral
  for (const [trait, value] of Object.entries(choice.weights)) {
    if (gameState.stats[trait] !== undefined) {
      gameState.stats[trait] += value;
    }
  }

  // Grava no histórico
  gameState.history.push({
    step: gameState.currentScenarioIndex + 1,
    title: scenario.title,
    letter: choice.letter,
    label: choice.label,
    rationale: choice.rationale,
    consequence: choice.consequence,
    dilemma: choice.dilemma
  });

  // Prepara a tela de resolução
  dom.resCycleTag.textContent = `RESULTADO DA FASE ${gameState.currentScenarioIndex + 1} DE 5`;
  dom.consequenceText.textContent = choice.consequence;
  dom.dilemmaText.textContent = `"${choice.dilemma}"`;

  // Define o texto do próximo botão
  if (gameState.currentScenarioIndex === SCENARIOS.length - 1) {
    dom.nextBtnText.innerHTML = `VER MEU RESULTADO FINAL ▶`;
  } else {
    dom.nextBtnText.innerHTML = `CONTINUAR PARA A FASE ${gameState.currentScenarioIndex + 2} ▶`;
  }

  switchScreen('resolution');
  setTimeout(() => audio.playImpact(), 250);
}

function handleNextScenario() {
  audio.playBeep(700, 0.04);

  if (gameState.currentScenarioIndex < SCENARIOS.length - 1) {
    gameState.currentScenarioIndex++;
    renderScenario(gameState.currentScenarioIndex);
    switchScreen('scenario');
  } else {
    renderFinalResults();
    switchScreen('result');
    setTimeout(() => audio.playVictory(), 300);
  }
}

// =============================================================================
// 8. CÁLCULO DA PERSONALIDADE ÉTICA (REGRAS EXATAS E TEXTO CLARO)
// =============================================================================
function calculatePersonality(stats) {
  const { HUM, SOB, LEA, RES } = stats;

  // 4. O Tecnocrata Frio: SOB e RES altos, mas HUM muito negativo
  if (HUM <= -2 && (SOB >= 3 && RES >= 0 || (SOB + RES >= 4 && RES >= -1))) {
    return {
      id: 'tecnocrata',
      icon: '🤖',
      title: 'O Tecnocrata Frio',
      desc: 'Você é o <strong>Tecnocrata Frio</strong>. Para você, as emoções humanas são uma falha de fábrica, um erro que só gera dor e fraqueza. Você colocou a frieza do código e o pragmatismo das máquinas acima de qualquer sentimento humano. Ao apagar o que nos torna vulneráveis, você se adaptou com perfeição ao sistema corporativo. Você deixou de ser apenas um aluno: você se transformou na próxima versão do sistema operacional.'
    };
  }

  // 3. O Mártir Leal: LEA é o maior valor ou prioridade absoluta
  if (LEA > 0 && LEA >= SOB && LEA >= HUM && LEA >= RES) {
    return {
      id: 'martir',
      icon: '🛡️',
      title: 'O Mártir Leal',
      desc: 'Você é o <strong>Mártir Leal</strong>. Códigos morais universais e regras da sociedade não significam nada para você quando quem você ama está em perigo. Você arriscou seu próprio futuro, cruzou qualquer limite e quebrou regras para salvar as pessoas do seu círculo mais próximo. Para você, a verdadeira ética não é salvar o mundo: é nunca abandonar quem você ama. Você queimaria a cidade inteira para proteger seus amigos.'
    };
  }

  if (LEA >= 4 && LEA >= SOB && LEA >= HUM) {
    return {
      id: 'martir',
      icon: '🛡️',
      title: 'O Mártir Leal',
      desc: 'Você é o <strong>Mártir Leal</strong>. Códigos morais universais e regras da sociedade não significam nada para você quando quem você ama está em perigo. Você arriscou seu próprio futuro, cruzou qualquer limite e quebrou regras para salvar as pessoas do seu círculo mais próximo. Para você, a verdadeira ética não é salvar o mundo: é nunca abandonar quem você ama. Você queimaria a cidade inteira para proteger seus amigos.'
    };
  }

  // 1. O Guardião Ético: RES ou HUM é o maior valor e positivo
  const maxEthic = Math.max(RES, HUM);
  if (maxEthic > SOB && maxEthic > LEA && maxEthic > 0) {
    return {
      id: 'guardiao',
      icon: '🏆',
      title: 'O Guardião Ético',
      desc: 'Você é o <strong>Guardião Ético</strong>. Em um mundo dominado por máquinas frias e ganância, você se recusou a abrir mão do que nos torna humanos. Você compreende que a tecnologia deve servir às pessoas, e não destruí-las. Mesmo fazendo sacrifícios pesados e sofrendo derrotas, você manteve sua consciência limpa. Você prova que, mesmo nas sombras do neon, ter integridade e compaixão não é fraqueza, mas a maior força que existe.'
    };
  }

  // 2. O Sobrevivente Pragmático: SOB é o maior valor
  if (SOB >= maxEthic && SOB >= LEA) {
    return {
      id: 'sobrevivente',
      icon: '🐺',
      title: 'O Sobrevivente Pragmático',
      desc: 'Você é o <strong>Sobrevivente Pragmático</strong>. O mundo foi feito para esmagar os fracos, e você decidiu que não seria uma vítima. Ideais bonitos são fáceis de falar, mas na hora do aperto a realidade exige mãos sujas, adaptação e força bruta. Você tomou as decisões difíceis que os outros evitam. Algumas partes da sua inocência ficaram para trás, é verdade, mas você continuou de pé e garantiu o seu amanhã.'
    };
  }

  if (maxEthic > 0) {
    return {
      id: 'guardiao',
      icon: '🏆',
      title: 'O Guardião Ético',
      desc: 'Você é o <strong>Guardião Ético</strong>. Em um mundo dominado por máquinas frias e ganância, você se recusou a abrir mão do que nos torna humanos. Você compreende que a tecnologia deve servir às pessoas, e não destruí-las. Mesmo fazendo sacrifícios pesados e sofrendo derrotas, você manteve sua consciência limpa. Você prova que, mesmo nas sombras do neon, ter integridade e compaixão não é fraqueza, mas a maior força que existe.'
    };
  }

  return {
    id: 'sobrevivente',
    icon: '🐺',
    title: 'O Sobrevivente Pragmático',
    desc: 'Você é o <strong>Sobrevivente Pragmático</strong>. O mundo foi feito para esmagar os fracos, e você decidiu que não seria uma vítima. Ideais bonitos são fáceis de falar, mas na hora do aperto a realidade exige mãos sujas, adaptação e força bruta. Você tomou as decisões difíceis que os outros evitam. Algumas partes da sua inocência ficaram para trás, é verdade, mas você continuou de pé e garantiu o seu amanhã.'
  };
}

function renderFinalResults() {
  const result = calculatePersonality(gameState.stats);

  dom.personalityIcon.textContent = result.icon;
  dom.personalityTitle.textContent = result.title;
  dom.personalityDesc.innerHTML = result.desc;

  // Pontuações
  const s = gameState.stats;
  dom.scoreHUM.textContent = `${s.HUM >= 0 ? '+' : ''}${s.HUM} pts`;
  dom.scoreSOB.textContent = `${s.SOB >= 0 ? '+' : ''}${s.SOB} pts`;
  dom.scoreLEA.textContent = `${s.LEA >= 0 ? '+' : ''}${s.LEA} pts`;
  dom.scoreRES.textContent = `${s.RES >= 0 ? '+' : ''}${s.RES} pts`;

  // Cálculo proporcional para preenchimento visual das barras (0% a 100%)
  const calcPercent = (val, min, max) => Math.min(100, Math.max(8, Math.round(((val - min) / (max - min)) * 100)));

  setTimeout(() => {
    dom.barHUM.style.width = `${calcPercent(s.HUM, -9, 11)}%`;
    dom.barSOB.style.width = `${calcPercent(s.SOB, -7, 13)}%`;
    dom.barLEA.style.width = `${calcPercent(s.LEA, -2, 6)}%`;
    dom.barRES.style.width = `${calcPercent(s.RES, -11, 12)}%`;
  }, 250);

  // Histórico de escolhas simples e direto
  dom.historyList.innerHTML = '';
  gameState.history.forEach((h) => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <div class="history-item-header">
        <span>FASE ${h.step} // ${h.title.toUpperCase()}</span>
        <span class="history-choice-tag">OPÇÃO [${h.letter}]</span>
      </div>
      <div class="history-item-choice">${h.label}</div>
      <div class="history-item-rationale">"${h.rationale}"</div>
    `;
    dom.historyList.appendChild(item);
  });
}

// =============================================================================
// 9. REINICIAR E COMPARTILHAR
// =============================================================================
function resetGame() {
  audio.playBeep(500, 0.05);
  gameState.currentScenarioIndex = 0;
  gameState.stats = { HUM: 0, SOB: 0, LEA: 0, RES: 0 };
  gameState.history = [];

  dom.historyList.classList.add('collapsed');
  dom.toggleHistoryBtn.querySelector('.toggle-icon').textContent = '▼';

  dom.barHUM.style.width = '0%';
  dom.barSOB.style.width = '0%';
  dom.barLEA.style.width = '0%';
  dom.barRES.style.width = '0%';

  switchScreen('intro');
}

function showToast(message) {
  dom.toastNotification.textContent = message;
  dom.toastNotification.classList.add('visible');
  setTimeout(() => {
    dom.toastNotification.classList.remove('visible');
  }, 2800);
}

function copyReport() {
  audio.playBeep(850, 0.04);
  const personality = calculatePersonality(gameState.stats);
  const s = gameState.stats;

  const text = `🎮 JOGO PROTOCOLO LÓTUS // MEU RESULTADO
=====================================================
Minha Personalidade Ética: ${personality.icon} ${personality.title}

PONTUAÇÃO MORAL:
- ❤️ Humanidade: ${s.HUM >= 0 ? '+' : ''}${s.HUM} pts
- ⚡ Sobrevivência: ${s.SOB >= 0 ? '+' : ''}${s.SOB} pts
- 🤝 Lealdade: ${s.LEA >= 0 ? '+' : ''}${s.LEA} pts
- ⚖️ Responsabilidade: ${s.RES >= 0 ? '+' : ''}${s.RES} pts

VEREDITO:
"${personality.desc.replace(/<[^>]*>/g, '')}"
=====================================================
Jogue você também: Protocolo Lótus`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("✓ Resultado copiado para a área de transferência!");
    }).catch(() => {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast("✓ Resultado copiado com sucesso!");
  } catch (err) {
    showToast("Não foi possível copiar.");
  }
  document.body.removeChild(ta);
}

// =============================================================================
// 10. EVENTOS E ATALHOS DE TECLADO
// =============================================================================
dom.startBtn.addEventListener('click', () => {
  audio.playBeep(700, 0.05);
  renderScenario(0);
  switchScreen('scenario');
});

dom.nextScenarioBtn.addEventListener('click', handleNextScenario);
dom.restartBtn.addEventListener('click', resetGame);
dom.shareBtn.addEventListener('click', copyReport);

dom.audioToggleBtn.addEventListener('click', () => {
  const enabled = audio.toggle();
  const icon = dom.audioToggleBtn.querySelector('.btn-icon');
  const label = dom.audioToggleBtn.querySelector('.btn-label');
  if (enabled) {
    icon.textContent = '🔊';
    label.textContent = 'SOM: ON';
    dom.audioToggleBtn.classList.remove('muted');
  } else {
    icon.textContent = '🔇';
    label.textContent = 'SOM: OFF';
    dom.audioToggleBtn.classList.add('muted');
  }
});

dom.toggleHistoryBtn.addEventListener('click', () => {
  audio.playBeep(650, 0.03);
  const isCollapsed = dom.historyList.classList.toggle('collapsed');
  dom.toggleHistoryBtn.querySelector('.toggle-icon').textContent = isCollapsed ? '▼' : '▲';
});

// Suporte a teclado: Teclas 1, 2, 3 ou A, B, C para escolher; Espaço/Enter para avançar
window.addEventListener('keydown', (e) => {
  if (screens.scenario.classList.contains('active')) {
    const key = e.key.toUpperCase();
    let index = -1;
    if (key === '1' || key === 'A') index = 0;
    if (key === '2' || key === 'B') index = 1;
    if (key === '3' || key === 'C') index = 2;

    if (index !== -1) {
      const cards = dom.choicesContainer.querySelectorAll('.choice-card');
      if (cards[index]) {
        cards[index].click();
      }
    }
  } else if (screens.resolution.classList.contains('active')) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      dom.nextScenarioBtn.click();
    }
  }
});

console.log("Protocolo Lótus // Motor de jogo pronto.");
