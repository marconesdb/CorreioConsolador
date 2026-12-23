// Roda depois do build: cria dist/mensagens/<slug>/index.html com as meta tags de cada mensagem
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SITE = 'https://www.correioconsolador.com.br';
const base = readFileSync('dist/index.html', 'utf8');
const home = readFileSync('Home.tsx', 'utf8');
const dados = readFileSync('src/data/mensagens.ts', 'utf8');

const slug = (id, t) => t.split(',')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + id;
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Troca a tag que já existe no <head> ou acrescenta uma nova
const meta = (html, chave, valor, nova) => {
  const re = new RegExp(`<(meta|link)\\b[^>]*["']${chave}["'][^>]*>`, 'i');
  return re.test(html) ? html.replace(re, () => nova(valor)) : html.replace('</head>', () => `${nova(valor)}\n</head>`);
};

let total = 0;
for (const [, id, titulo] of home.matchAll(/id:\s*'(\d+)',\s*title:\s*'([^']+)'/g)) {
  const nome = titulo.split(',')[0];
  const url = `${SITE}/mensagens/${slug(id, titulo)}`;
  const bloco = dados.match(new RegExp(`'${id}':\\s*\\{\\s*texto:\\s*\\[([\\s\\S]*?)\\],`));
  const texto = bloco ? [...bloco[1].matchAll(/'([^']*)'/g)].map(m => m[1]).join(' ') : '';
  const desc = esc(texto ? texto.slice(0, 155) : `Mensagem espírita sobre ${titulo.toLowerCase()}.`);
  const t = esc(`${nome} | Correio Consolador`);
  const img = `${SITE}/img/msg-${id.padStart(2, '0')}.png`;

  let html = base.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${t}</title>`);
  html = meta(html, 'description', desc, v => `<meta name="description" content="${v}">`);
  html = meta(html, 'canonical', url, v => `<link rel="canonical" href="${v}">`);
  for (const [p, v] of [['og:title', t], ['og:description', desc], ['og:url', url], ['og:image', img]])
    html = meta(html, p, v, x => `<meta property="${p}" content="${x}">`);
  html = meta(html, 'twitter:image', img, v => `<meta name="twitter:image" content="${v}">`);

  const pasta = `dist/mensagens/${slug(id, titulo)}`;
  mkdirSync(pasta, { recursive: true });
  writeFileSync(`${pasta}/index.html`, html);
  total++;
}
console.log(`${total} páginas geradas`);
