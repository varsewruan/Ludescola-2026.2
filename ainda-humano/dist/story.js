/* História original. Todo texto da cena pertence a uma fala, mensagem ou pensamento. */
const STORY = {};
const line = (who, text, role='') => ({who,text,role});
const D = text => line('DAVI',text,'pensamento');
const say = (who,text) => line(who,text);
const option = (text, effects, reply, next, condition) => ({text,effects,reply,next,condition});
const chapter = (id, title, age, place, morning, conversation, choices, night, next, art='desk') => {
  const meta={title,age,chapter:id};
  STORY['m'+id]={...meta,place:'06:10 · espelho',art:'mirror',lines:morning,next:'d'+id};
  STORY['d'+id]={...meta,place,art,lines:conversation,choices};
  STORY['n'+id]={...meta,place:'23:40 · espelho',art:'mirror',lines:night,next};
};
chapter(1,'O menino do recreio',8,'Escola · intervalo',[
 D('Meu cabelo nunca fica no lugar. Meus olhos são pretos, iguais aos da mãe. Mas nela tudo parece estar no lugar.'),
 say('ROSA','Davi, anda. Deixa esse espelhinho e vem tomar café.'),
 D('Hoje eu vou tentar falar com alguém. Se eu descobrir uma coisa muito difícil, talvez me escutem.')
],[
 say('CAIO','Eu guardei um lugar no meu time. Você vem?'),
 say('DAVI','A professora disse que eu podia mexer no computador velho. Ele não liga.'),
 say('CAIO','E você sabe consertar?'),
 say('DAVI','Ainda não. Mas quando aperto o botão, ele tenta. Eu queria entender por quê.'),
 say('CAIO','Eu posso ficar olhando? Depois você joga comigo.'),
 D('O computador não pergunta por que eu fico quieto. Não ri quando eu demoro a responder.')
],[
 option('“Fica aqui. A gente pode descobrir junto.”',{bond:2},[say('DAVI','Você segura a lanterna? Está escuro aqui atrás.'),say('CAIO','Só se eu puder apertar o botão quando funcionar.'),D('Nunca tinha pensado que entender alguma coisa podia ser menos solitário.')],'n1'),
 option('“Preciso fazer sozinho. Quero mostrar que consigo.”',{drive:2},[say('CAIO','Tá. Se mudar de ideia, eu estou na quadra.'),D('Quando funcionar, todo mundo vai ver. Aí vão entender por que eu não fui jogar.')],'n1')
],[D('Tem uma marca de dedo no espelho. Passo a manga, mas ela só espalha.'),say('ROSA','Você não precisa consertar nada para eu gostar de você, viu?'),D('Ela fala isso porque é minha mãe. Quando eu for alguém de verdade, vou comprar um espelho novo para ela.')],'m2');
chapter(2,'O preço da luz',14,'Casa · cozinha',[
 D('O espelho continua preso com fita. Eu cresci. Ele ficou na mesma altura.'),D('No fórum, ninguém sabe que o computador é emprestado. Lá me chamam pelo nome que eu escolhi.')
],[
 say('ROSA','A luz veio mais cara. Vamos ter que combinar um horário para desligar o computador.'),
 say('DAVI','Eu estou fazendo um programa que reconhece números escritos à mão. Tem uma competição.'),
 say('ROSA','Eu não quero que você pare de aprender. Quero conseguir pagar a conta.'),
 say('CAIO','Minha mãe deixa você usar o computador da loja de tarde. Mas amanhã é meu aniversário.'),
 D('Se eu ganhar, não vou mais ser só o menino que não fala. Vou ter uma coisa que ninguém pode tirar.')
],[
 option('Combinar horários e ir ao aniversário.',{bond:2},[say('DAVI','Posso usar o computador depois da festa?'),say('CAIO','Pode. E leva aquele jogo que você fez.'),D('O programa vai esperar algumas horas. Essa ideia me dá um medo que eu não sei explicar.')],'n2'),
 option('Virar a noite. A competição não pode esperar.',{drive:2,bond:-1},[say('DAVI','Se eu ganhar, pago tudo. Só preciso que vocês confiem em mim.'),say('ROSA','Eu confio. Mas amanhã ainda tem conta para pagar.'),D('Desligo a luz do quarto para parecer que fui dormir.')],'n2')
],[D('Experimento sorrir para o espelho. Parece uma expressão que eu aprendi vendo os outros.'),D('Quando eu conseguir uma bolsa, talvez pare de me sentir emprestado dentro da minha própria vida.')],'m3');
chapter(3,'Um nome na lista',18,'Instituto · seleção de bolsas',[
 D('Hoje eu penteei o cabelo três vezes. O reflexo continua parecendo um menino com roupa de outra pessoa.'),say('ROSA','Se essa bolsa não vier, você continua sendo meu filho. Volta para jantar.')
],[
 say('PROFESSORA ELISA','Sua bolsa foi aprovada, Davi. Seu projeto aprende a converter fala em texto em computadores simples.'),
 say('DAVI','Funciona sem internet. Pensei na minha mãe tentando preencher os formulários pelo celular.'),
 say('ELISA','Isso merece pesquisa. Mas a bolsa não exige que você durma no laboratório.'),
 say('DAVI','Eu não posso desperdiçar essa chance.'),
 say('ELISA','Claro. Só cuidado para não chamar a própria vida de desperdício.'),
 D('Meu nome está na lista. Por alguns segundos, o papel parece provar que eu existo.')
],[
 option('Ligar para minha mãe antes de abrir o projeto.',{bond:2},[say('DAVI','Mãe? Deu certo. Vou jantar em casa.'),say('ROSA','Vou botar mais água no feijão. O Caio está vindo também.')],'n3'),
 option('Ficar no laboratório. Preciso merecer a bolsa.',{drive:2,bond:-1},[say('DAVI','Eu aviso mais tarde. A senhora pode liberar meu acesso noturno?'),say('ELISA','Posso. Mas você já mereceu a bolsa. Não precisa ganhá-la de novo toda noite.')],'n3')
],[D('Encosto o papel no espelho e vejo meu nome ao lado do meu rosto.'),D('Será que agora eu sou alguém? Por que essa sensação já está passando?')],'m4','laptop');
chapter(4,'Uma cadeira ao lado',22,'Biblioteca · fim da tarde',[
 D('Tem olheiras debaixo dos meus olhos pretos. Na foto da bolsa eu não tinha isso.'),D('Um artigo aceito. Outro recusado. Eu só consigo pensar no recusado.')
],[
 say('LIA','Essa cadeira está livre ou o seu computador também precisa dela?'),
 say('DAVI','Está livre. Desculpa.'),
 say('LIA','Sou Lia. Trabalho no projeto de alfabetização daqui. A Elisa me mostrou seu conversor de voz.'),
 say('DAVI','Ele ainda erra muito.'),
 say('LIA','Uma aluna conseguiu escrever uma carta para a irmã. Ela não chamou de erro.'),
 say('DAVI','Você gostou do programa?'),
 say('LIA','Gostei. Mas eu estava perguntando se você quer tomar um café comigo.'),
 D('Não sei o que responder quando a pessoa quer saber de mim sem querer saber do meu trabalho.')
],[
 option('Fechar a tampa. “Quero, sim.”',{bond:2},[say('LIA','E o que você gosta além disso?'),say('DAVI','Eu... posso pensar enquanto a gente caminha?'),say('LIA','Pode. Não é uma entrevista.')],'n4'),
 option('“Hoje não posso. Depois que eu terminar.”',{drive:2},[say('LIA','Tudo bem. Meu número está no marcador. Se quiser, me chama.'),D('Uma semana depois, mando uma mensagem. Ela responde. Eu agradeço por ainda haver tempo.')],'n4')
],[D('Tiro os óculos e tento imaginar o que ela viu quando escolheu a minha mesa.'),D('O marcador está preso na moldura. Pela primeira vez, guardo ali uma coisa que não é uma meta.')],'m5','window');
chapter(5,'O que cabe numa casa',26,'Apartamento · primeiro dia de casados',[
 say('LIA','Você está ensaiando de novo?'),say('DAVI','Marido. Estou tentando ver se combina comigo.'),say('LIA','Combina mais quando você sai da frente do espelho e vem me ajudar com essas caixas.')
],[
 say('LIA','Eu gosto desse apartamento. A janela abre. A gente escuta a rua.'),
 say('DAVI','Quando meu projeto der certo, compro um lugar melhor.'),
 say('LIA','Eu disse que gosto desse.'),
 say('DAVI','Eu quero te dar uma vida de verdade.'),
 say('LIA','Davi, eu casei com você ontem. O que a gente está vivendo já é de verdade.'),
 say('CELULAR','Helena — Vértice: Li seu artigo. Posso financiar seu laboratório. Preciso de uma reunião esta noite.'),
 D('Financiamento próprio. Equipamentos novos. Meu nome na porta. Não vai ser sempre assim; só até eu conseguir.')
],[
 option('Propor a reunião amanhã e guardar o celular.',{bond:2,drive:-1},[say('DAVI','Hoje eu tenho um compromisso. Amanhã às nove funciona?'),say('LIA','A caixa dos pratos fica na cozinha, senhor pesquisador.'),D('Helena responde “às nove”. O mundo não acaba.')],'n5'),
 option('Ir à reunião. Lia vai entender.',{drive:2,bond:-2},[say('DAVI','É uma chance dessas que só aparece uma vez.'),say('LIA','Então vai. Mas não chama de nossa escolha uma coisa que você decidiu sozinho.'),D('Na saída, prometo que vou compensar.')],'n5')
],[D('A aliança faz um som pequeno na torneira. Demoro para tirar o ouvido desse som.'),s=>D(s.bond>=5?'Lia deixou a escova dela ao lado da minha. Tem espaço para duas pessoas aqui.':'Duas escovas no copo. A luz da cozinha apagada. Minha metade do espelho parece mal iluminada.')],'m6','window');
chapter(6,'O que aprende com quem',29,'Laboratório Vértice · contrato',[
 D('A Nina nasceu há três meses. Ainda acordo achando que ouvi o choro dela.'),say('LIA','Hoje a consulta é às quatro. Preciso que você vá comigo.'),say('DAVI','Às quatro. Eu anotei.')
],[
 say('HELENA','Seu sistema escreve, atende, analisa documentos. Precisamos de dados de atendimento para escalar.'),
 say('DAVI','Os clientes autorizaram o uso dessas conversas?'),
 say('HELENA','O jurídico colocou uma cláusula. Ninguém lê, mas está lá.'),
 say('ELISA','E quem trabalha atendendo? Vai poder recusar que a própria voz treine o substituto?'),
 say('HELENA','Podemos discutir depois. O mercado não vai parar por nossa causa.'),
 D('O orçamento na tela vale mais do que minha mãe ganhou em toda a vida. Pela janela, vejo o relógio marcar três e meia.')
],[
 option('Exigir consentimento, participação dos trabalhadores e sair para a consulta.',{bond:2,care:2,guard:1},[say('DAVI','Sem isso eu não assino. Agora preciso sair.'),say('HELENA','Vai custar tempo. E talvez parte do financiamento.'),say('DAVI','Então vai custar.'),say('LIA','Você veio. Segura a mão dela enquanto eu converso com a médica.')],'n6'),
 option('Assinar e ficar. O benefício futuro vai compensar.',{drive:2,harm:2,bond:-2},[say('DAVI','Podemos resolver a questão dos dados na próxima versão.'),say('ELISA','A autorização não pode chegar depois do uso.'),say('LIA · MENSAGEM','A consulta acabou. Ela procurou seu rosto quando abriu os olhos.')],'n6')
],[D('Lavo as mãos. Fico olhando a água sumir pelo ralo.'),s=>D(s.harm>0?'O vidro está limpo, mas uma parte da minha bochecha parece coberta de carvão. Esfrego o rosto. Não sai nada.':'Meu rosto está cansado. Continuo reconhecendo os contornos quando apago uma das lâmpadas.')],'m7','laptop');
chapter(7,'Referência',32,'Auditório · depois da premiação',[
 D('“Uma das maiores referências em inteligência artificial.” Leio meu nome embaixo dessa frase.'),D('Repito meu nome sem o resto. Soa pequeno. Isso me assusta mais do que devia.')
],[
 say('HELENA','Três países querem contratar. A capa da revista sai amanhã. Você conseguiu.'),
 say('DAVI','Consegui o quê?'),
 say('HELENA','Ora. O que sempre quis. Ser indispensável.'),
 say('CELULAR','Lia: Nina ficou acordada para mostrar o desenho. Você está chegando?'),
 say('HELENA','O conselho janta agora. Eles querem você na mesa. É onde as decisões acontecem.'),
 D('Penso na cozinha da minha mãe. Em quantas vezes prometi que, depois do próximo passo, eu voltava.')
],[
 option('Voltar para ver o desenho. Negociar amanhã.',{bond:2,drive:-1},[say('DAVI','Hoje vou para casa.'),say('HELENA','Você está dispensando pessoas muito importantes.'),say('DAVI','Eu sei.'),say('NINA','Fiz você com braços bem grandes. Para caber todo mundo no abraço.')],'n7'),
 option('Jantar com o conselho. Mandar uma foto do prêmio.',{drive:2,bond:-2},[say('DAVI · MENSAGEM','Mostra para ela. Isso também é por vocês.'),say('LIA · MENSAGEM','Ela não perguntou do prêmio. Perguntou se você vinha.'),D('Desligo as notificações antes de entrar.')],'n7')
],[s=>D(s.drive>=8?'Meu sorriso some quando o celular apaga. Por um instante, a sombra continua sorrindo.':'O sorriso da foto é diferente deste. Este ninguém está me pedindo para fazer.'),D('A placa do prêmio é brilhante. Viro a placa para baixo. Hoje não quero outro reflexo.')],'m8','window');
chapter(8,'O número tem nome',34,'Bairro onde cresci · loja do Caio',[
 D('Volto à casa da mãe. O espelho antigo ainda está preso com fita.'),say('ROSA','Pode mexer nele. Não quebra só porque você mudou de vida.'),D('Eu prometi trocar esse espelho. Paguei uma reforma inteira e esqueci de perguntar se ela queria.')
],[
 say('CAIO','Fechei a gráfica ontem. A empresa que fazia nossas encomendas usa o sistema de vocês agora.'),
 say('DAVI','Eu posso te transferir um dinheiro.'),
 say('CAIO','O aluguel eu resolvo. Eu queria que a loja continuasse existindo. Tinha quatro pessoas comigo.'),
 say('DAVI','A ideia era diminuir o trabalho repetitivo.'),
 say('CAIO','Meu trabalho também tinha coisas repetitivas. Ainda era a minha vida.'),
 say('ROSA','Senta um pouco. Eu fiz café.'),
 D('Na apresentação, eu chamei isso de eficiência. O Caio está me mostrando as chaves da porta que não vai abrir amanhã.')
],[
 option('Ouvir sem defender o produto. Levar o relato ao conselho.',{bond:2,care:2,community:1},[say('DAVI','Eu não vou fingir que um depósito conserta isso. Você pode me contar como aconteceu?'),say('CAIO','Posso. Mas não usa minha história em outra palestra.'),say('DAVI','Não vou usar.')],'n8'),
 option('Explicar que ele precisa se adaptar ao futuro.',{drive:1,harm:2,bond:-2},[say('DAVI','Se não fosse nossa tecnologia, seria outra. Você pode aprender a usar.'),say('CAIO','Você veio me ver ou veio vender uma justificativa?'),D('O café esfria sem eu tocar na xícara.')],'n8')
],[s=>D(s.harm>=3?'No vidro antigo, meu ombro não encontra o braço. Parece que alguém apagou a linha que ligava os dois.':'O vidro antigo tem manchas. Eu consigo distinguir quais estão nele e quais são minhas olheiras.'),D('O menino que eu fui achava que, quando subisse, levaria todo mundo comigo. Quando foi que parei de olhar para baixo?')],'m9','cup');
chapter(9,'A margem',36,'Sede Vértice · conselho',[
 D('Já não olho diretamente para os olhos no espelho. Ajusto a gravata olhando para a gola.'),D('Tem dias em que pensar no trabalho é a única forma de não pensar no que fiz com ele.')
],[
 say('HELENA','A nova versão permite substituir equipes inteiras. Quarenta por cento a mais de margem para os clientes.'),
 say('DAVI','Vocês retiraram a cláusula que ligava o uso do sistema à manutenção dos postos.'),
 say('HELENA','Esse não é o nosso negócio. Os donos compram. Os donos decidem.'),
 say('ELISA','Seu relatório de risco foi cortado da apresentação. Registrei minha discordância.'),
 say('HELENA','Se você insistir, a diretoria pode reduzir sua participação e tirar seu nome do produto.'),
 D('Tirar meu nome. De repente eu tenho oito anos outra vez, esperando alguém dizer que eu sou bom em alguma coisa.')
],[
 option('Exigir auditoria e limites, aceitando perder participação.',{care:2,guard:1,drive:-1},[say('DAVI','Registra minha discordância também. Quero auditoria externa e poder de veto para os afetados.'),say('HELENA','Você está colocando o próprio futuro em risco.'),say('DAVI','Não é só o meu que está nessa sala.')],'n9'),
 option('Aprovar a expansão para manter meu nome no projeto.',{harm:3,drive:2,bond:-1},[say('DAVI','Podemos criar um programa de requalificação mais tarde.'),say('ELISA','Mais tarde virou a resposta para tudo que não cabe no lucro.'),D('Assino antes que ela termine a frase.')],'n9')
],[s=>D(s.harm>=5?'Tem dedos demais no reflexo da minha mão. Fecho o punho e conto até cinco. Quando abro, prefiro não contar.':'A sombra parece alcançar meu pescoço. Acendo outra luz. Não sei se melhora ou se só vejo melhor.'),D('Eu dizia: só até entrar. Depois: só até crescer. Agora não consigo terminar a frase.')],'m10','laptop');
chapter(10,'O lugar vazio',37,'Casa · aniversário da Nina',[
 D('Hoje Nina faz oito anos. Eu lembro de ter essa idade e de achar que a vida começava depois.'),s=>say('LIA',s.bond>=8?'Não traz presente do aeroporto. Traz você.':'A gente precisa conversar antes da festa. Sem o celular na mesa.')
],[
 s=>say('LIA',s.bond>=8?'Eu vejo você tentando. Mas não aguento viver esperando a próxima emergência da empresa passar.':'Eu cansei de organizar a vida em volta do seu lugar vazio.'),
 say('DAVI','Eu quis dar a vocês tudo o que eu não tive.'),
 say('LIA','E esqueceu de perguntar o que a gente queria.'),
 say('NINA','Pai, você sabe qual é minha matéria preferida?'),
 D('Eu sei o faturamento de doze mercados de cabeça. Não sei responder à minha filha.'),
 say('CELULAR','Helena: A demonstração caiu. Precisamos de você na sede. Agora.'),
 say('LIA','Não vou decidir por você. Mas também não vou continuar prometendo que vou esperar para sempre.')
],[
 option('Desligar o telefone e ficar. Ouvir a resposta da Nina.',{bond:3,drive:-1,stay:1},[say('DAVI','Eu não sei. Quero saber. E quero ouvir o que eu perdi, mesmo que doa.'),say('NINA','É história. Eu gosto de saber por que as coisas viraram as coisas.'),s=>say('LIA',s.bond>=5?'Então começa ficando até o fim da festa.':'Ficar hoje importa. Mas eu ainda preciso de distância. Não vou fingir que tudo ficou bem.')],'n10'),
 option('Ir resolver a falha. Prometer voltar antes do parabéns.',{drive:2,bond:-3},[say('LIA','Não faz outra promessa que você não sabe se vai cumprir.'),say('DAVI','É só desta vez.'),say('NINA','Você falou isso no ano passado.'),D('Eu chego depois. Os pratos estão lavados. Não tem ninguém acordado para ver o presente.')],'n10')
],[s=>D(s.bond>=8?'Lia está do outro lado da porta. A gente não resolveu tudo. Ela disse que podemos começar amanhã.':'A escova da Lia não está no copo. Tem uma mensagem: “Vou ficar com a Nina na minha irmã. Precisamos de tempo.”'),s=>D(s.drive+s.harm>13?'Meu rosto parece um buraco cercado pelo cabelo. Tento lembrar da última vez que dormi sem sonhar com uma entrega.':'Olho para o espelho sem ajeitar nada. Meu rosto é só um rosto cansado. Preciso parar de pedir que ele seja uma conquista.')],'m11','window');
chapter(11,'Ser indispensável',38,'Laboratório · lançamento mundial',[
 D('O alarme toca às seis. Às seis e um, já estou lendo mensagens. Não lembro de ter decidido pegar o celular.'),D('Hoje assino a versão definitiva. Eu digo “definitiva” como se isso significasse que, depois, eu pudesse descansar.')
],[
 say('ELISA','O levantamento independente chegou. Sete milhões e quatrocentos mil postos foram eliminados nos setores atendidos. Não estou falando de vagas que ainda não abriram.'),
 say('DAVI','E os empregos novos?'),
 say('ELISA','Existem. Não são suficientes, nem chegam automaticamente às mesmas pessoas. Você leu isso nos relatórios anteriores.'),
 say('HELENA','Você vai liderar a próxima etapa. Mais participação, mais autonomia técnica. Mas a expansão fica.'),
 say('DAVI','Autonomia para quê, se eu não posso dizer não?'),
 say('HELENA','Você sabe o quanto custou chegar aqui. Vai jogar tudo fora?'),
 D('Minha boca quer responder antes de mim: se eu não for isso, eu não sou ninguém.'),
 say('ELISA','Você pode sair. Vai perder contratos, ações que ainda não recebeu e quase todo esse palco. Eu não posso prometer que as pessoas vão entender.'),
 s=>say('ELISA',s.guard>=1&&s.community?'As atas e os relatos que você preservou permitem propor uma cooperativa independente, com controle dos trabalhadores. Pequena, auditada. Sem a Vértice. Vai exigir reparação antes de qualquer nova ferramenta.':'Não adianta renomear o mesmo produto. Sem limites e participação de quem sofre o efeito, você só muda o letreiro.')
],[
 option('Assinar. Preciso continuar sendo indispensável.',{harm:3,drive:3},[say('DAVI','Se eu sair, eles colocam outro no meu lugar.'),say('ELISA','E se ficar assinando, quem está nesse lugar é você.'),D('Puxo o contrato para perto. Minha assinatura sai quase ilegível.')],'monster'),
 option('Recusar, encerrar minha carreira de pesquisa e sair.',{drive:-2},[say('DAVI','Eu não vou mais vender a minha vida para provar que ela tem valor.'),say('HELENA','O acordo impede que você leve a equipe ou os contratos.'),say('DAVI','Eu entendi.'),D('Deixo o crachá sobre a mesa. É leve. Meu peito ainda não.')],s=>s.bond>=8&&s.stay?'homeEnd':'repairEnd'),
 option('Romper com a Vértice e construir a cooperativa com os afetados.',{care:2,drive:-2},[say('DAVI','Meu nome não vai ser a marca. Ninguém trabalha até cair. Os afetados decidem o que pode ser desenvolvido.'),say('ELISA','E se decidirem não desenvolver nada?'),say('DAVI','Então a gente aceita.'),D('Pela primeira vez, deixo espaço na frase para uma resposta que não é minha.')],'commonEnd',s=>s.guard>=1&&s.community&&s.care>=4)
],[D('...')],null,'laptop');
/* O último dia segue diretamente a decisão, sem uma noite genérica. */
STORY.monster={chapter:12,title:'O homem que chegou lá',age:41,place:'02:47 · banheiro da sede',art:'mirror',forceMonster:true,lines:[
 say('CELULAR','Helena: As ações bateram outro recorde. A equipe precisa que você volte para a reunião.'),
 say('DAVI','Não. Não, eu só preciso de um minuto.'),
 D('Eu corro para o banheiro. Tranco a porta com tanta força que a chave cai. Não consigo desacelerar a respiração.'),
 say('DAVI','Água. Lava o rosto. Você consegue. Você sempre consegue.'),
 D('Seguro a borda da pia. No espelho, as mãos acabam em pontas compridas. O cabelo preto já não se separa da sombra. Não encontro meus olhos.'),
 say('DAVI','Sou eu. Eu estou aqui. Olha para mim.'),
 say('CELULAR','Lia: Os documentos da separação estão com o advogado. Por favor, respeite os horários combinados para falar com a Nina.'),
 D('Caio não respondeu à última mensagem. A gráfica virou uma placa de aluga-se. Minha mãe parou de perguntar quando eu volto para jantar.'),
 say('CELULAR','Helena: Os acionistas estão esperando. Só você pode apresentar.'),
 D('Sete milhões e quatrocentos mil. Eu sabia que eram pessoas. Eu sabia dos sonhos. Continuei chamando de número para conseguir continuar.'),
 say('DAVI','Eu achei que ia virar alguém.'),
 D('A coisa no espelho abre a boca junto comigo. Não sobrou nenhuma linha do meu rosto. Só a forma de tudo que eu entreguei.'),
 say('CELULAR','Helena: Você é indispensável.'),
 say('DAVI','Então por que não tem ninguém aqui?')
],next:'end:monster'};
STORY.homeEnd={chapter:12,title:'Uma vida de verdade',age:40,place:'07:15 · banheiro de casa',art:'mirror',warm:true,lines:[
 say('CAIO · MENSAGEM','Ainda vem ajudar na mudança? Seu título não te livra de carregar sofá.'),
 say('DAVI · MENSAGEM','Estou indo. Depois do café.'),
 D('Há dois anos, encerrei a pesquisa. Os convites diminuíram, depois pararam. Vendemos o apartamento maior. Agora conserto computadores perto de casa.'),
 say('LIA','Sua mãe chegou. A Nina está tentando fazer panqueca. Você vai querer uma redonda ou uma geográfica?'),
 say('DAVI','Qualquer uma que não esteja pegando fogo.'),
 say('LIA','Não vou prometer essa parte.'),
 D('Abro a torneira. No espelho, encontro meu cabelo preto bagunçado, meus olhos, uma ruga que não tinha antes. Nada precisa desaparecer para eu caber aqui.'),
 say('NINA','Pai, olha! Fiz a sua com um sorriso.'),
 say('ROSA','Você está se olhando de novo, menino? A comida esfria.'),
 say('DAVI','Estou, mãe. Mas já terminei.'),
 D('Lia aparece atrás de mim com a Nina. A mãe cabe na beirada do vidro. Sorrio. Não para testar. Acontece.'),
 say('NINA','Você ainda é aquele cientista famoso?'),
 say('DAVI','Já fui. Agora eu sou seu pai tentando aprender a fazer panqueca.'),
 D('Passei a vida esperando me tornar humano. Meu rosto sempre esteve aqui. Hoje eu consigo ficar com ele.')
],next:'end:home'};
STORY.repairEnd={chapter:12,title:'Aprender a ficar',age:40,place:'07:15 · quarto alugado',art:'mirror',recover:true,lines:[
 D('Saí há dois anos. Perdi o laboratório, os contratos e o lugar nos eventos. Pensei que isso bastaria para voltar a ter uma casa.'),
 say('LIA · MENSAGEM','A Nina quer que você vá à feira de ciências sábado. Eu vou também. Vamos conversar sobre os horários.'),
 say('DAVI · MENSAGEM','Estarei lá. Obrigado por me avisar.'),
 D('Nós nos separamos. Respeitar isso foi a primeira coisa que fiz sem transformar a dor dela em uma questão sobre mim.'),
 say('CAIO · MENSAGEM','A oficina comunitária começa às nove. Se quiser ajudar, tem umas máquinas para limpar. Sem palestra.'),
 say('DAVI · MENSAGEM','Posso chegar às oito e meia.'),
 D('No espelho do quarto, ainda há sombras que não parecem minhas. Mas encontro o contorno de uma orelha. O preto dos olhos já não é um buraco.'),
 say('ROSA · ÁUDIO','Domingo tem almoço. Não precisa trazer nada. Só vem.'),
 say('DAVI','Eu vou, mãe.'),
 D('Não volto a ser o menino que não fez mal a ninguém. Também não preciso continuar sendo o homem que fez.'),
 D('Desligo a torneira. Hoje vou chegar no horário. Amanhã vou ter que escolher de novo.')
],next:'end:repair'};
STORY.commonEnd={chapter:12,title:'O direito de dizer não',age:40,place:'07:15 · casa',art:'mirror',recover:true,lines:[
 D('Meu nome sumiu das capas. A cooperativa não comprou minha fama nem minhas ações. Eu trabalho com salário comum e voto igual ao de quem limpa a sala.'),
 say('CAIO · ÁUDIO','A assembleia recusou a ferramenta de orçamento automático. Querem recuperar os clientes primeiro. Você ouviu?'),
 say('DAVI · ÁUDIO','Ouvi. Então a gente não desenvolve.'),
 s=>say('LIA',s.bond>=8?'O expediente acaba às cinco. A Nina quer que você ajude com um trabalho.':'A Nina pediu para você ajudar com um trabalho às cinco. Eu levo ela. Nosso acordo continua sendo com calma.'),
 say('DAVI','Às cinco eu estarei livre.'),
 D('Parte da receita vai para reparação definida por quem perdeu renda. Não devolve todos os empregos. Não apaga o que assinamos. Eu não uso isso para pedir absolvição.'),
 say('ELISA · MENSAGEM','Cancelaram seu convite para o congresso. Disseram que você perdeu relevância.'),
 say('DAVI · MENSAGEM','Pode confirmar que não vou.'),
 D('Olho no espelho. Ainda há uma mancha na altura do peito. As mãos voltaram a ter cinco dedos. Não preciso fingir que já terminei de mudar.'),
 say('DAVI','Se ninguém souber meu nome, o que eu faço ainda precisa fazer sentido.'),
 D('Apago a luz e vou abrir a janela. Hoje a rua está mais alta que as notificações.')
],next:'end:common'};
const ENDINGS={
 monster:{index:'I',title:'Indispensável.',quote:'“Eu achei que ia virar alguém.”',note:'O trabalho ocupou todo o espaço. O reflexo foi a última coisa a desaparecer.',stage:5},
 home:{index:'II',title:'Ainda humano.',quote:'“Você não precisa conquistar o direito de existir.”',note:'Sem o palco e sem a fortuna de antes. Presente para a vida que já estava acontecendo.',stage:0},
 repair:{index:'III',title:'Um dia de cada vez.',quote:'“Sair foi uma decisão. Reparar vai ser uma prática.”',note:'A carreira acabou. Os vínculos não voltaram por mágica. Ainda existe um começo possível.',stage:2},
 common:{index:'IV',title:'Em comum.',quote:'“E se decidirem não desenvolver nada?” “Então a gente aceita.”',note:'O prestígio ficou para trás. O direito de decidir passou a ser compartilhado.',stage:1}
};
if(typeof module!=='undefined')module.exports={STORY,ENDINGS};
