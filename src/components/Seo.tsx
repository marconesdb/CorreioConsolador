import { useEffect } from 'react';

const SITE = 'https://www.correioconsolador.com.br';

interface Props { titulo: string; descricao: string; rota: string; }

const Seo = ({ titulo, descricao, rota }: Props) => {
  useEffect(() => {
    document.title = titulo;
    const set = (seletor: string, attr: string, valor: string) =>
      document.querySelector(seletor)?.setAttribute(attr, valor);
    set('meta[name="description"]', 'content', descricao);
    set('link[rel="canonical"]', 'href', SITE + rota);
    set('meta[property="og:title"]', 'content', titulo);
    set('meta[property="og:description"]', 'content', descricao);
    set('meta[property="og:url"]', 'content', SITE + rota);
  }, [titulo, descricao, rota]);
  return null;
};

export default Seo;
