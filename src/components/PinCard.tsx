import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShareIcon, MoreHorizontal } from './Icons';
import { caminho } from '../data/mensagens';

interface Pin {
  id: string;
  title: string;
  imageUrl: string;
}

interface PinCardProps {
  pin: Pin;
  onClick: (pin: Pin) => void;
}

const PinCard: React.FC<PinCardProps> = ({ pin }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [shareMsg, setShareMsg] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const shareUrl = `${window.location.origin}${caminho(pin)}`;
  const shareText = `"${pin.title}" — Correio Consolador`;

  const copiar = async (texto: string, aviso: string) => {
    setMenuOpen(false);
    await navigator.clipboard.writeText(texto);
    setShareMsg(aviso);
    setTimeout(() => setShareMsg(''), 2500);
  };

  const handleShare = async () => {
    if (!navigator.share) return copiar(shareUrl, 'Link copiado!');
    try {
      await navigator.share({ title: pin.title, text: shareText, url: shareUrl });
    } catch {
      // usuário cancelou
    }
  };

  return (
    <div
      className="relative mb-4 break-inside-avoid"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setMenuOpen(false); }}
    >
      <div className="relative rounded-2xl overflow-hidden bg-gray-200">
        <Link to={caminho(pin)}>
          <img
            src={pin.imageUrl}
            alt={pin.title}
            className="w-full h-auto object-cover block transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </Link>

        {isHovered && (
          <div className="absolute top-3 right-3 flex space-x-2">
            <button onClick={handleShare} className="bg-white/90 p-2 rounded-full hover:bg-white" title="Compartilhar">
              <ShareIcon />
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="bg-white/90 p-2 rounded-full hover:bg-white" title="Mais opções">
              <MoreHorizontal />
            </button>

            {menuOpen && (
              <div className="absolute top-10 right-0 bg-white rounded-2xl shadow-xl z-50 overflow-hidden min-w-[180px]">
                <button onClick={() => copiar(shareUrl, 'Link copiado!')} className="w-full text-left px-4 py-3 text-sm hover:bg-gray-100">
                  🔗 Copiar link da mensagem
                </button>
                <button onClick={() => copiar(`${window.location.origin}${pin.imageUrl}`, 'Link da imagem copiado!')} className="w-full text-left px-4 py-3 text-sm hover:bg-gray-100">
                  🖼️ Copiar link da imagem
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {shareMsg && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-1.5 rounded-full whitespace-nowrap z-50">
          {shareMsg}
        </div>
      )}
    </div>
  );
};

export default PinCard;