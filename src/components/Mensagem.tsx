import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { INITIAL_PINS } from '../../Home';
import { MENSAGENS, slug, caminho } from '../data/mensagens';
import Seo from './Seo';

const Mensagem: React.FC = () => {
  const { slug: atual } = useParams();
  const pin = INITIAL_PINS.find(p => slug(p) === atual);

  if (!pin) {
    return (
      <p className="text-center p-12">
        Mensagem não encontrada. <Link to="/" className="text-red-600 underline">Ver todas as mensagens</Link>
      </p>
    );
  }

  const msg = MENSAGENS[pin.id];
  const nome = pin.title.split(',')[0];
  const titulo = `${nome}${msg ? `, de ${msg.autor}` : ''} | Correio Consolador`;
  const descricao = msg
    ? `${msg.texto[0].slice(0, 150)}…`
    : `Mensagem espírita sobre ${pin.title.toLowerCase()}.`;
  const relacionadas = INITIAL_PINS.filter(p => p.id !== pin.id)
    .sort((a, b) => Number(b.title.includes(nome)) - Number(a.title.includes(nome)))
    .slice(0, 4);

  return (
    <article className="max-w-2xl mx-auto px-6 py-8 text-gray-800">
      <Seo titulo={titulo} descricao={descricao} rota={caminho(pin)} />
      <h1 className="text-3xl font-bold text-red-700 text-center mb-6">{nome}</h1>
      <img
        src={pin.imageUrl}
        alt={`Mensagem ${nome}${msg ? `, de ${msg.autor}` : ''}`}
        className="w-full h-auto rounded-2xl mb-8"
      />
      {msg && (
        <>
          {msg.texto.map(p => <p key={p} className="text-lg leading-relaxed mb-4">{p}</p>)}
          <p className="text-gray-600">
            Pelo Espírito {msg.autor}{msg.medium && `, psicografado por ${msg.medium}`}.
          </p>
          {msg.livro && <p className="text-gray-600">Livro: {msg.livro}</p>}
          {msg.reflexao && <p className="mt-6 leading-relaxed">{msg.reflexao}</p>}
        </>
      )}
      <p className="text-center mt-8">
        <a href={pin.imageUrl} download className="inline-block bg-red-600 text-white px-6 py-3 rounded-full font-bold">
          Baixar imagem
        </a>
      </p>
      <nav className="mt-12">
        <h2 className="font-bold mb-3">Leia também</h2>
        <ul className="space-y-2">
          {relacionadas.map(p => (
            <li key={p.id}>
              <Link to={caminho(p)} className="text-red-600 hover:underline">{p.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
};

export default Mensagem;
