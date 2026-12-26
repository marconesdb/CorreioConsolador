import React, { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import '@fontsource/overlock/700.css';
import '@fontsource/sacramento';
import { Mensagem } from '../data/mensagens';

interface Props { titulo: string; msg: Mensagem; arquivo: string; }

interface ArteProps { titulo: string; msg: Mensagem; miniatura?: boolean; }

// Desenho do cartaz, usado na página da mensagem e na miniatura da home
export const Arte = React.forwardRef<HTMLDivElement, ArteProps>(({ titulo, msg, miniatura }, ref) => {
  const [temBambu, setTemBambu] = useState(true);
  const Titulo = miniatura ? 'h2' : 'h1';
  // Textos longos ganham menos espaço em branco, mas a letra não muda
  const longo = msg.texto.join(' ').length > 550;
  return (
      <div className="[container-type:inline-size]">
        <div ref={ref} className={`${miniatura ? 'overflow-hidden' : ''} relative flex flex-col aspect-[1587/2245] pt-[5cqw] px-[10cqw] pb-[8cqw] bg-[#fdfaee] text-black font-['Overlock',serif] font-bold after:content-[''] after:absolute after:right-[3cqw] after:top-[33%] after:bottom-[10%] after:w-[0.5cqw] after:bg-black after:rounded-full`}>
          {temBambu && (
            <img src="/img/bambu.png" alt="" className="absolute top-[5cqw] left-[10cqw] w-[14cqw]"
              onError={() => setTemBambu(false)} />
          )}
          <Titulo className="mt-[8cqw] text-center text-[#cc0000] text-[length:6cqw] leading-tight">{titulo}</Titulo>
          <blockquote className={`text-[length:3.4cqw] leading-[1.55] text-justify ${longo ? 'mt-[4cqw]' : 'pt-[14cqw]'} ${miniatura ? 'flex-1 min-h-0 overflow-hidden mb-[3cqw] [mask-image:linear-gradient(to_bottom,black_85%,transparent)]' : 'my-auto'}`}>
            {msg.texto.map(p => <p key={p}>{p}</p>)}
          </blockquote>
          <p className={`text-[length:3.4cqw] leading-[1.55] ${longo ? 'mb-[9cqw]' : 'mb-[16cqw]'}`}>
            Pelo Espírito {msg.autor}
            {msg.medium && <><br />Psicografado por {msg.medium}</>}
          </p>
          <p className="font-['Sacramento',cursive] font-normal text-[length:5.5cqw]">Correio Consolador</p>
        </div>
      </div>
  );
});

const Cartaz: React.FC<Props> = ({ titulo, msg, arquivo }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [gerando, setGerando] = useState(false);

  const baixar = async () => {
    const no = ref.current;
    if (!no) return;
    setGerando(true);
    try {
      await document.fonts.ready;
      const link = document.createElement('a');
      link.href = await toPng(no, { pixelRatio: 1587 / no.offsetWidth });
      link.download = `${arquivo}.png`;
      link.click();
    } catch (erro) {
      console.error('Erro ao gerar PNG:', erro);
      alert('Não foi possível gerar a imagem. Tente novamente.');
    } finally {
      setGerando(false);
    }
  };

  return (
    <>
      <Arte ref={ref} titulo={titulo} msg={msg} />
      <p className="text-center my-6">
        <button onClick={baixar} disabled={gerando}
          className="bg-red-600 text-white px-6 py-3 rounded-full font-bold disabled:opacity-60">
          {gerando ? 'Gerando imagem…' : 'Baixar Imagem'}
        </button>
      </p>
    </>
  );
};

export default Cartaz;