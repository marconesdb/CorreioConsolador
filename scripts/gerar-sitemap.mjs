// Rode na raiz do projeto: node scripts/gerar-sitemap.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.correioconsolador.com.br';
const home = readFileSync('Home.tsx', 'utf8');

const slug = (id, title) =>
  title.split(',')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + id;

const mensagens = [...home.matchAll(/id:\s*'(\d+)',\s*title:\s*'([^']+)'/g)]
  .map(([, id, title]) => `/mensagens/${slug(id, title)}`);

const urls = ['/', '/sobre-nos', '/quem-somos', '/doacao', ...mensagens];

writeFileSync('public/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n') +
  '\n</urlset>\n');

console.log(`${urls.length} endereços gravados em public/sitemap.xml`);
