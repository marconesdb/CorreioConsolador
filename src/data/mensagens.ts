export interface Mensagem {
  texto: string[];
  autor: string;
  medium?: string;
  livro?: string;
  reflexao?: string;
}

// A chave é o id do pin em Home.tsx. Acrescente as demais mensagens aqui.
export const MENSAGENS: Record<string, Mensagem> = {
  '5': {
    texto: ['A batalha mais difícil de ser travada ocorre no teu mundo íntimo. Ninguém a vê, a aplaude ou a censura. É tua. Vitória, ou derrota, pertencerá a ti em silêncio. Nenhuma ajuda exterior poderá contribuir para o teu sucesso, ou conjuntura alguma te levará ao fracasso.'],
    autor: 'Joanna de Ângelis',
    medium: 'Divaldo P. Franco',
  },
};

export const slug = (pin: { id: string; title: string }) =>
  pin.title.split(',')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + pin.id;

export const caminho = (pin: { id: string; title: string }) => `/mensagens/${slug(pin)}`;
