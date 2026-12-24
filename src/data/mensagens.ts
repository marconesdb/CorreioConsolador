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
};

export const slug = (pin: { id: string; title: string }) =>
  pin.title.split(',')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + pin.id;

export const caminho = (pin: { id: string; title: string }) => `/mensagens/${slug(pin)}`;