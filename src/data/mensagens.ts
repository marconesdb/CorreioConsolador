export interface Mensagem {
  texto: string[];
  autor: string;
  medium?: string;
  livro?: string;
  reflexao?: string;
}

// A chave é o id do pin em Home.tsx. Acrescente as demais mensagens aqui.
export const MENSAGENS: Record<string, Mensagem> = {
  
  '1': {
    texto: [
      'Não se sente caído',
      'Tudo que Jesus falou no Sermão da Montanha foi ao coração, ao sentimento.',
      'Não disse nada ao raciocínio, porque é pela inteligência que caímos. Ele não disse: Bem-aventurados os inteligentes. Chegou mesmo, certa vez, a dar graças ao Pai por ter ocultado os segredos do Céu aos sábios e inteligentes.',
      'Quem cai pelo amor, o próprio motivo da queda faz com que se reerga, mas quem cai pela inteligência não se sente caído'
    ],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
    livro: '',
  },


  '2': {
    texto: ['O autoperdão ajuda o amadurecimento moral, porque propicia clara visão da responsabilidade, levando o indivíduo a cuidadosas reflexões antes de tomar atitudes agressivas ou negligentes, precipitadas ou contraditórias no futuro.', 'Quando alguém se perdoa, aprende também a desculpar, oferecendo a mesma oportunidade ao seu próximo.'],
    autor: 'Joanna de Ângelis',
    medium: 'Divaldo P. Franco',
  },

  '3': {
    texto: ['O perdão é a higiene da alma. Sem ele, o Espírito intoxica-se nas emanações do ódio, comprometendo a própria evolução.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '4': {
    texto: [
      'Seja qual for a dificuldade em que te encontres, não desanimes. A esperança é a luz da vida. Confiemos em Deus.',
      
    ],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
    
  },


  '5': {
    texto: ['A batalha mais difícil de ser travada ocorre no teu mundo íntimo. Ninguém a vê, a aplaude ou a censura. É tua. Vitória, ou derrota, pertencerá a ti em silêncio. Nenhuma ajuda exterior poderá contribuir para o teu sucesso, ou conjuntura alguma te levará ao fracasso.'],
    autor: 'Joanna de Ângelis',
    medium: 'Divaldo P. Franco',
  },

  '6': {
    texto: ['Observa.', 'Nunca sabemos se a nossa humildade vive emoldurada no orgulho e nunca podemos precisar até que ponto caminha a nossa caridade sem o travão do egoísmo.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },
  
  '7': {
    texto: ['Estás no mundo para tornar-te melhor e fazeres que o mundo seja menos triste e mais rico de esperança. Por menor que seja, faze da tua contribuição um hino de alegria e de respeito pela vida. Jamais desprezes os acontecimentos que te convidam à mudança de comportamento para melhor.'],
    autor: 'Joanna de Ângelis',
    medium: 'Divaldo Pereira Franco',
  },


  '8': {
    texto: ['Enquanto alimentarmos o mal em nossos pensamentos, palavras e ações, estaremos sob os choques de retorno das nossas próprias criações dentro da vida.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

  '9': {
    texto: ['A Justiça edifica a penitenciária. O amor levanta a escola. A Justiça tece o grilhão. O amor traz a bênção. Quem fere a outrem encarcera-se nas consequências da própria atitude. Quem auxilia adquire o tesouro da simpatia. Quem perdoa eleva-se. Quem se vinga desce aos despenhadeiros da sombra.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

  '10': {
    texto: ['Quem será mais rico de verdadeira felicidade: o homem que agoniza sobre um monte de ouro ou aquele que pode respirar os perfumes do vale, entre a paz do trabalho e a misericórdia da luz?'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },
  

  '11': {
    texto: ['Ninguém se elevará para Deus, humilhando ou perturbando, no campo infeliz da discórdia e da crueldade, ainda mesmo que o nome do Senhor lhes marque a visitação e lhes cintile na boca.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '12': {
    texto: ['Auxiliar aos outros é recomendação do Céu e, em razão disso, auxiliemos sempre, seja amparando a um companheiro infeliz, protegendo uma fonte ameaçada pela secura ou plantando uma árvore benfeitora que amanhã falará por nós à margem do caminho.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '13': {
    texto: ['Compreendam que não estão sozinhos. Há muitos colaboradores do Mundo Espiritual Superior ao seu lado, que leem os pensamentos, que veem as necessidades, sentem as urgências de cada criatura. Para isso procurem sempre revigorar a ligação íntima de seus espíritos com esses Divinos Professores.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


   '14': {
    texto: ['O mundo é um palco imenso de provas e tribulações, funcionando à maneira de escola em que se nos apresentam vários tipos de educação e aprimoramento, mas nessa área imensa de lutas, podes perfeitamente criar, nos recessos da alma, a fé e a serenidade, a coragem e a fortaleza que podem garantir a paz e a segurança dentro de ti.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

   '15': {
    texto: ['Não permita que o egoísmo e a vaidade, o orgulho e a discórdia se enraízem no seu coração, lembrando que toda ideia de superestimação dos próprios valores é adubo nos espinheiros da irritação e do ódio.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

   '16': {
    texto: ['Paz é o que precisam aqueles que perturbam o mundo. Ajude-os, pois para eles é difícil achar o caminho.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

   '17': {
    texto: ['Disseram... que não vencerás em teus empreendimentos; que o teu doente querido está no clima da morte; que atravessarás longa noite de provações; que não mais encontrarás o trabalho que mais desejas; que não te recuperarás de certas perdas sofridas; que não realizarás os sonhos que acalentas; que os entes amados distantes de ti nunca mais te voltarão ao convívio; que o desgaste do corpo físico não mais te permitirá as realizações que tanto almejas; que, por essa ou aquela falta, andarás sobre a Terra constantemente sobre pedras e espinhos. Tudo isso disseram...Entretanto, continua agindo e servindo, orando e esperando, porque as opiniões de Deus são diferentes.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

  '18': {
    texto: ['Das riquezas que a Divina Providência lhe empresta, uma existe que o homem não consegue armazenar: é o tesouro dos dias. Toda criatura é obrigada a gastar as próprias horas, trocando-as por algo. Há quem as troque por trabalho e cultura, serviço ao próximo e dever cumprido ou ociosidade e queixume, irritação e rebeldia.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

  '19': {
    texto: ['Habitue-se a respeitar as criaturas que adotem pontos de vista diferentes dos seus e que elegeram um gênero de felicidade diversa da sua, para viverem na Terra com o necessário equilíbrio.'],
    autor: 'André Luiz',
    medium: 'Francisco Cândido Xavier',
  },

  '20': {
    texto: ['Resguarde-se dos tentáculos do desânimo, com a prece sincera; das arremetidas da sombra, com a vigilância efetiva; dos ataques do medo, com a luz da meditação; dos miasmas do tédio, com o serviço incessante; das nuvens da ignorância, com a bênção do estudo; das labaredas da revolta, com a fonte da confiança; das armadilhas do fanatismo, com a fé raciocinada; das águas mortas do estacionamento, com o trabalho constante e desinteressado no bem.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


   '21': {
    texto: ['Diante do mal quantas vezes... Censuramos o próximo. Desertamos do testemunho da paciência. Criticamos sem pensar. Abandonamos companheiros infelizes à própria sorte. Esquecemos a solidariedade. Fugimos ao dever de servir. Abraçamos o azedume. Queixamo-nos uns dos outros. Perdemos tempo em lamentações. Deixamos o campo das próprias obrigações. Avinagramos o coração. Desmandamo-nos na conduta. Agravamos problemas. Aumentamos os próprios débitos. Complicamos situações. Esquecemos a prece. Desacreditamos a fraternidade. E, às vezes, olvidamos até mesmo a fé viva em Deus... Entretanto a fórmula da vitória sobre o mal ainda e sempre é aquela senha de Jesus! Amais-vos uns aos outros como eu vos amei!'],
    autor: 'Bezerra de Menezes',
    medium: 'Francisco Cândido Xavier',
  },


  '22': {
    texto: ['Senhor, Sabemos o que nos dizes, Ensina-nos a escutar-te. Conhecemos o caminho, Ensina-nos a percorrê-lo. Procuramos a paz, Ensina-nos a descobri-la. Possuímos o amor, Ensina-nos a sublimá-lo. Temos o trabalho, Ensina-nos a servir. Concedeste-nos a fé, Ensina-nos a mantê-la. Assimilamos a cultura, Ensina-nos a iluminá-la. Colhemos o benefício, Ensina-nos a plantá-lo. Admiramos a humildade, Ensina-nos a adquiri-la. Medimos o tempo, Ensina-nos a aproveitá-lo. Retemos os recursos, Ensina-nos a distribuí-los. Necessitamos da ordem, Ensina-nos a guardá-la. Ansiamos por mais luz, Ensina-nos a estendê-la.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '23': {
    texto: ['O homem recebe, igualmente, o Sol da Providência e a chuva de dádivas, as facilidades da cooperação e o campo da oportunidade, a defesa do amor e o adubo do sofrimento, o carinho dos mensageiros de Jesus e a bênção das experiências diversas; todavia, somos constrangidos a romper por nós mesmos os envoltórios inferiores, elevando-nos para a Luz Divina.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '24': {
    texto: ['Abençoemos aqueles que se preocupam conosco, que nos amam, que nos atendem as necessidades. Valorizemos o amigo que nos socorre, que se interessa por nós, que nos escreve, que nos telefona para saber como estamos indo. A amizade é uma dádiva de Deus. Mais tarde, haveremos de sentir falta daqueles que não nos deixam experimentar solidão.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '25': {
    texto: ['O amor é ciência de sublimação para Deus e a felicidade para crescer deve dividir-se. Não há rupturas de laços entre os que se amam no infinito do espaço e na eternidade do tempo.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '26': {
    texto: ['Se sabes, atende ao que ignora, sem ofuscá-lo com a tua luz. Se tens, ajuda ao necessitado, sem molestá-lo com tua posse. Se amas, não firas o objeto amado com exigências. Se pretendes curar, não humilhes o doente. Se queres melhorar os outros, não maldigas ninguém. Se ensinas a caridade, não te trajes de espinhos, para que teu contato não dilacere os que sofrem. Tem cuidado na tarefa que o Senhor te confiou. É muito fácil servir à vista. Todos querem fazê-lo, procurando o apreço dos homens. Difícil, porém, é servir às ocultas, sem o ilusório manto da vaidade.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '27': {
    texto: ['Não te demores no prazer que hoje te suscita apenas gargalhadas para cerrar-se amanhã em amargosa penitência. Procuremos a felicidade com Jesus que ainda não está completamente neste mundo, para que este mundo se levante para a felicidade perfeita.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '28': {
    texto: ['Ser grande à frente dos homens é sempre fácil. A astúcia consegue semelhante fantasia sem qualquer obstáculo. Mas ser pequenino, diante das criaturas para servirmos realmente aos interesses do Senhor, junto da Humanidade, é trabalho de raros.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '29': {
    texto: ['A caridade legítima jamais aparece concorrendo aos títulos da gratidão, nunca reclama, não se ensoberbece, não persegue, não se lastima, não odeia e nunca desencoraja a ninguém.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '30': {
    texto: ['Muitos se elevam à grande altura nos domínios da posse efêmera, abusando da terra e do metal que a vida lhes oferece, por algum tempo, e acabam caídos, gritando por socorro, nos escombros das próprias ilusões.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

  '31': {
    texto: ['Não desconhecemos que na base do dinheiro é que se fazem os aviões e os arranha-céus, entretanto, é igualmente com ele que se consegue o lençol para o doente desamparado ou a xícara de leite para a criança desvalida.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '32': {
    texto: ['Deixa que a bondade e a compreensão, a fé e a harmonia se expressem por teu pensamento, a fim e que o Sol do Amor resplenda em teu roteiro.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '33': {
    texto: ['As leis de Deus encontram-se registradas na consciência humana, para que saibamos como agir, para que agir e por que agir sempre da maneira melhor para todos. Assim, não te comprometas com o mal, o crime, o vício, liberando-te da culpa por antecipação. Tal atitude será, na tua felicidade, uma questão de consciência.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '34': {
    texto: ['Devemos revestir-nos de paciência, amor, compreensão, devotamento, bom ânimo e humildade, a fim de aprender e vencer, na luta doméstica. No mundo, o lar é a primeira escola da reabilitação e do reajuste.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '35': {
    texto: ['Deus não nos envia problemas de que não estejamos necessitados. Aceitação e paciência, sem fuga ao trabalho, são quase sempre a metade do êxito em qualquer teste a que estejamos submetidos, em nosso proveito próprio.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  
  '36': {
    texto: ['Por mais sofras jamais desanimes. O problema aparece carregando a lição. Surge a crise revelando a verdade. Provações no caminho somam experiência. Deus sabe o que precisas para seres feliz. Segue à frente e não temas escorando-te em Deus.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


   '37': {
    texto: ['Não sonegues aos outros a bênção da alegria. Sobram dores na Terra. Sê a luz do otimismo. A Natureza inteira é júbilo em serviço. A flor perfuma os céus, Aves cantam nos ninhos. Irradia a esperança, fala em bondade e paz. Deus fez da própria noite Berço do amanhecer.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

    '38': {
    texto: ['Mesmo que não entendas, de pronto, os desígnios da Providência Divina, recebe a provação como sendo o melhor que merecemos hoje, em favor do amanhã, e, ainda que lágrimas dolorosas te lavem a alma toda, rende graças a Deus.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


   '39': {
    texto: ['Se sabes, atende ao que ignora, sem ofuscá-lo com a tua luz. Se tens, ajuda ao necessitado, sem molestá-lo com tua posse. Se amas, não firas o objeto amado com exigências. Se pretendes curar, não humilhes o doente. Se queres melhorar os outros, não maldigas ninguém. Se ensinas a caridade, não te trajes de espinhos, para que teu contato não dilacere os que sofrem. Tem cuidado na tarefa que o Senhor te confiou. É muito fácil servir à vista. Todos querem fazê-lo, procurando o apreço dos homens. Difícil, porém, é servir às ocultas, sem o ilusório manto da vaidade.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

    '40': {
    texto: ['Deixa que a bondade e a compreensão, a fé e a harmonia se expressem por teu pensamento, a fim de que o Sol do Amor resplenda em teu roteiro.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


    '41': {
    texto: ['Orai, trabalhai e esperai. Palmilhai todos os caminhos da prova com destemor e serenidade. Amai muito, embora com amargos sacrifícios, porque o amor é a única moeda que assegura a paz e a felicidade no Universo.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },

    '42': {
    texto: ['Na hora da irritação que te ocorra: não grites; não escrevas; não prometas; não te ausentes; não compres; não vendas; não te agites; não opines; não gracejes; não reclames. Recolhe-te ao silêncio por alguns minutos e entrega-te à oração, rogando o auxílio da Providência Divina. Sentirás, então, que a crise haverá deixado e retornarás à normalidade própria da vida, para reger com segurança as próprias decisões.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


    '43': {
    texto: ['Eis que Deus te abençoa, a cada instante, no ar que respiras, no pão que te nutre, no remédio que refaz, na palavra que anima, no socorro que alivia, na oração que consola.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



    '44': {
    texto: ['Trabalhemos na grande colmeia da evolução, sem outra preocupação que não seja a de bem servir Àquele que, das Alturas, sabe de todas as nossas lutas e lágrimas. Confiemos n’Ele. Do seu coração augusto e misericordioso parte a fonte da luz e da vida, da harmonia e da paz para todos os corações. Que Ele vos abençoe.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



    '45': {
    texto: ['Quando estiveres em dúvida, resolve pela atitude menos prejudicial ao próximo e a ti próprio. Evita arriscar-te e arruinar outras pessoas. Age com serenidade, certo de que o teu gesto repercutirá nas demais pessoas, de acordo com a emoção e o conteúdo de que se revista.'],
    autor: 'Joanna de Ângelis',
    medium: 'Francisco Cândido Xavier',
  },

   '46': {
    texto: ['Todos temos problemas a resolver, mas todos somos concitados pela sabedoria da vida a doar calma e cooperação, paz e felicidade aos outros, para que os outros nos ajudem na solução de nossos próprios enigmas.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


   '47': {
    texto: ['Senhor, que saibamos agradecer a tua proteção e a tua bondade nas horas de alegria e de triunfo; entretanto, que nos dias de aflição e de fracasso, possamos sentir conosco a luz de tua vigilância e de tua benção!'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


   '48': {
    texto: ['Sê tu quem auxilie, quem encoraje a esperança, quem aclara o caminho e quem estende sobre a vida o manto da paz.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


   '49': {
    texto: ['Creio que a importância do Evangelho de Jesus, em nossa evolução espiritual é semelhante à importância do sol na sustentação de nossa vida física.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '50': {
    texto: ['A alma corajosa não é aquela que se dispõe a revidar o golpe recebido e sim aquela que sabe desculpar e esquecer.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '51': {
    texto: ['Num só dia, é possível a prática de atos numerosos. Numa hora apenas tua mente pode criar múltiplos pensamentos. Não olvides que todos nós estamos plantando espiritualmente no tempo.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '52': {
    texto: ['Deixa que a bondade e a compreensão, a fé e a harmonia se expressem por teu pensamento, a fim de que o Sol do Amor resplenda em teu roteiro.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '53': {
    texto: ['Basta para nós saber que acima de todas as lutas e de todas as dores há de pairar para sempre o Sol Divino de Sua Providência e de Sua Misericórdia.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '54': {
    texto: ['Nosso coração é, diariamente, lido pelos outros na palavra que emitimos, na frase que escrevemos, no compromisso que assumimos ou nos gestos que praticamos.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },




   '55': {
    texto: ['Frequentemente, anseias por segurança e tranquilidade, no entanto, é forçoso não esquecer que paz e estabilidade estão em ti e se irradiam de ti.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '56': {
    texto: ['Acende a luz do sorriso na própria face e deixa que a bondade e a compreensão te orientem os modos e as palavras. Trata os outros como desejas que os outros te tratem. Em seguida, observa os resultados.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '57': {
    texto: ['Confia em Deus. Sofre com paciência: faze o que puderes pela conservação da paz; evita os assuntos amargos; não penses mal de ninguém; esquece as nuvens que passaram; desculpa aos que, porventura, te hajam ofendido; não percas a bênção do trabalho; serve sempre; cultiva a alegria de ser útil e triunfarás sempre, com a bênção de Deus, nas provas de cada dia.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },




   '58': {
    texto: ['É impossível auxiliar o mundo, quando ainda não conseguimos ser úteis nem mesmo a uma casa pequena.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '59': {
    texto: ['Faze cada manhã uma lista dos bens que Deus já colocou à tua disposição e observarás que o mal é nuvem passageira no céu de tuas ideias e emoções; então te desvencilharás, rapidamente, de todos os laços que ainda te prendam, porventura, à sombra de ontem para encontrares hoje o melhor tempo de sentir o bem, conhecer o bem, crer no bem e praticar o bem, na romagem evolutiva em que todos nos achamos, buscando, passo a passo, a vida perfeita para a felicidade maior.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



   '60': {
    texto: ['Ninguém é suficientemente: bom para julgar os maus; humilde para julgar os orgulhosos; caridoso para julgar os egoístas; sábio para julgar os ignorantes; sincero para julgar os falsos; justo para julgar os injustos; forte para julgar os fracos; grato para julgar os ingratos; puro para julgar os pecadores; fiel para julgar os que desertam dos deveres. Na verdade, ninguém é suficientemente perfeito para exigir dos outros o que ainda não realizou dentro de si. Recordemos Jesus, que, sendo suficientemente bom, justo sábio e perfeito, não nos julga e, sim, nos ama a todos nós, que ainda odiamos, perseguimos, invejamos.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


   '61': {
    texto: ['Aceita a própria vida, buscando melhorá-la. Abraça os que te cercam, doando-lhes auxílio. Nada exijas. Trabalha. Não condenes. Constrói. Se a provação chegou, acata-lhe os ensinos. Se fiel a ti mesmo, serve, segue e não temas. Se te aceitas como és, Deus te fará feliz.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '62': {
    texto: ['Orai, trabalhai e esperai. Palmilhai todos os caminhos da prova com destemor e serenidade. Amai muito, embora com amargos sacrifícios, porque o amor é a única moeda que assegura a paz e a felicidade no Universo.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '63': {
    texto: ['Irmão, tenha fé e perseverança, que Deus te auxiliará e protegerá. Sintonize as forças positivas através da oração e do trabalho no bem. Procure melhorar-se a cada dia e, então, encontrarás a paz e a harmonia necessária ao teu bem-estar moral. Com fé, paciência e coragem, encontrarás o caminho da luz e da serenidade.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '64': {
    texto: ['Lançai para diante o olhar. Quanto mais vos elevardes pelo pensamento, acima da vida material, tanto menos vos magoarão as coisas da Terra.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '65': {
    texto: ['A prece ilumina. O trabalho liberta. A prece guia. O trabalho defende. A prece reanima. O trabalho restaura.  A prece consola. O trabalho sustenta. A prece é silêncio que inspira. O trabalho é atividade que aperfeiçoa.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '66': {
    texto: ['A cada momento somos testados em matéria de paciência, por todos os lados. Precisamos de fazer um acordo íntimo: criarmos dentro de nós um tribunal íntimo que nos abençoe, nos preserve da cólera, para que a violência diminua no mundo.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '67': {
    texto: ['O que eu tenho não me pertence embora faça parte de mim. Tudo o que sou me foi um dia emprestado pelo Criador, para que eu possa dividir com aqueles que entram na minha vida.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '68': {
    texto: ['Senhor Jesus, que a Tua luz afaste do meu caminho as trevas que se projetam de mim mesmo; que a tua inspiração me guie nas decisões que devo tomar para o dia de hoje; que eu não seja instrumento do mal para ninguém; que a Tua bondade me ensine a ser melhor e que o Teu perdão me incline à misericórdia para com os meus semelhantes.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '69': {
    texto: ['Não ignorar as crises do mundo; entretanto, reconhecer que, se reequilibrarmos o nosso próprio mundo por dentro - esculpindo-lhe a tranquilidade e a segurança em alicerces de compreensão e atividade, discernimento e serviço, perceberemos, de pronto, que as crises externas são fenômenos necessários ao burilamento da vida, para que a vida não se tresmalhe da rota que as Leis do Universo lhe assinalam no rumo da perfeição.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '70': {
    texto: ['Não conserves lembranças amargas. Viste o sonho desfeito. Escutaste a resposta de fel. Colheste abandono. Padeceste desilusão. Entretanto, recomeçar é bênção na Lei de Deus. A possibilidade da espiga ressurge na sementeira. A água, feita vapor, regressa da nuvem para a riqueza da fonte. Recomecemos, pois, qualquer esforço com firmeza, lembrando-nos, todavia, de que tudo volta, menos a oportunidade esquecida, que será sempre uma perda real.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },


  '71': {
    texto: ['O homem desesperado alcançou, um dia, a presença do Cristo e clamou: Senhor, que fazer para sair do labirinto da Terra? Tudo sombra... maldade e indiferença, angústia e aflição dominam as criaturas que, a meu ver, se debatem num mar de trevas...Senhor, onde o caminho que me assegure a libertação? Jesus afagou o infeliz e respondeu, generosamente: Filho, ninguém te impedede acender a própria luz.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '72': {
    texto: ['Senhor, ampara-nos, a fim de que o nosso sentimento se harmonize com a tua vontade e que possamos, cada dia, ser instrumentos vivos e operosos da paz e do amor, do aperfeiçoamento e da alegria, de acordo com a tua Lei.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '73': {
    texto: ['Fortaleça-nos, ó Senhor, já que somos ainda fracos na edificação do seu divino reino. Ilumina-nos a sua graça, já que ainda não nos foi possível expulsar todos os resquícios de sombras do passado, que nos povoam o coração.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '74': {
    texto: ['Senhor! Deste-me a palavra por semente de luz. Auxilia-me a cultivá-la.Não me permitas envolve-la na sombra que projeto. Ajuda-me a lembrar o que deve ser dito e a lavar da memória tudo aquilo que a tua bondade espera se lance no esquecimento. Traze-me o coração ao raciocínio, sincero sem aspereza, brando sem preguiça, fraterno sem exigência, e deixa, Senhor, que a minha palavra te obedeça à vontade, hoje e sempre.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '75': {
    texto: ['Não te pedimos a isenção das provas necessárias, mas apelamos para sua misericórdia, a fim de que as nossas forças consigam superá-las. Não te rogamos a supressão dos problemas que nos afligem a estrada; no entanto, esperamos o apoio do teu amor, para que lhes confiramos a devida solução com base em nosso próprio esforço.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '76': {
    texto: ['Quando ouvimos palavras infelizes. Quando alguém está irritado. Quando a maledicência nos procura. Quando a ofensa nos golpeia. Quando alguém se encoleriza. Quando a crítica nos fere. Quando escutamos a calúnia. Quando a ignorância nos acusa. Quando o orgulho nos humilha. Quando a vaidade nos provoca. O silêncio é a gentileza do perdão que se cala e espera o tempo.'],
    autor: 'Meimei',
    medium: 'Francisco Cândido Xavier',
  },



  '77': {
    texto: ['Senhor, que saibamos agradecer a tua proteção e a tua bondade nas horas de alegria e de triunfo; entretanto, que nos dias de aflição e de fracasso, possamos sentir conosco a luz de tua vigilância e de tua benção!'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },



  '78': {
    texto: ['Mil vezes bem-aventurada seja cada hora de tua paciência diante daqueles que não te compreendam ou te esqueçam, te firam ou te achincalhem, porque a paciência, invariavelmente feita de bondade e silêncio, abnegação e esquecimento do mal, é donativo essencialmente da alma, bênção da fonte divina do amor.'],
    autor: 'Emmanuel',
    medium: 'Francisco Cândido Xavier',
  },
};

export const slug = (pin: { id: string; title: string }) =>
  pin.title.split(',')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + pin.id;

export const caminho = (pin: { id: string; title: string }) => `/mensagens/${slug(pin)}`;