import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { INITIAL_PINS } from '../../Home';
import { MENSAGENS, slug, caminho } from '../data/mensagens';
import Seo from './Seo';
import Cartaz from './Cartaz';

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
    ? `${msg.texto.join(' ').slice(0, 150)}…`
    : `Mensagem espírita sobre ${pin.title.toLowerCase()}.`;

  return (
    <article className="max-w-2xl mx-auto px-6 py-8 text-gray-800">
      <Seo titulo={titulo} descricao={descricao} rota={caminho(pin)} />
      {msg ? (
        <>
          <Cartaz titulo={nome} msg={msg} arquivo={slug(pin)} />
          {msg.livro && <p className="text-gray-600">Livro: {msg.livro}</p>}
          {msg.reflexao && <p className="mt-6 leading-relaxed">{msg.reflexao}</p>}
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold text-red-700 text-center mb-6">{nome}</h1>
          <img src={pin.imageUrl} alt={`Mensagem ${nome}`} className="w-full h-auto rounded-2xl mb-6" />
          <p className="text-center">
            <a href={pin.imageUrl} download={`${slug(pin)}.png`} className="inline-block bg-red-600 text-white px-6 py-3 rounded-full font-bold">
              Baixar em PNG
            </a>
          </p>
        </>
      )}
    </article>
  );
};

export default Mensagem;