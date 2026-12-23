import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './Home';
import SobreNos from './src/components/SobreNos';
import QuemSomos from './src/components/QuemSomos';
import Doação from './src/components/Doação';
import Mensagem from './src/components/Mensagem';
import Seo from './src/components/Seo';

const pagina = (el: React.ReactNode, rota: string, titulo: string, descricao: string) => (
  <><Seo rota={rota} titulo={titulo} descricao={descricao} />{el}</>
);

const root = ReactDOM.createRoot(document.getElementById('root')!);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={pagina(<Home />, '/',
            'Correio Consolador | Mensagens Espíritas de Fé e Consolo',
            'Mensagens espíritas de fé, esperança e consolo à luz do Evangelho de Jesus.')} />
          <Route path="sobre-nos" element={pagina(<SobreNos />, '/sobre-nos',
            'Sobre Nós | Correio Consolador',
            'O propósito do Correio Consolador: consolo, esperança e fé raciocinada.')} />
          <Route path="quem-somos" element={pagina(<QuemSomos />, '/quem-somos',
            'Quem Somos | Correio Consolador',
            'Conheça Marcone Silva de Brito, idealizador do Correio Consolador.')} />
          <Route path="doacao" element={pagina(<Doação />, '/doacao',
            'Faça uma Doação | Correio Consolador',
            'Apoie o Correio Consolador com uma doação via PIX.')} />
          <Route path="mensagens/:slug" element={<Mensagem />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
