import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShareIcon, MoreHorizontal } from './Icons';
import { Arte } from './Cartaz';
import { MENSAGENS, caminho } from '../data/mensagens';

interface Pin { id: string; title: string; imageUrl: string; }
interface PinCardProps { pin: Pin; onClick: (pin: Pin) => void; }

const PinCard: React.FC<PinCardProps> = ({ pin }) => {
  const [hover, setHover] = useState(false);
  const [aviso, setAviso] = useState('');
  const [menu, setMenu] = useState(false);
  const msg = MENSAGENS[pin.id];
  const url = `${window.location.origin}${caminho(pin)}`;

  const copiar = async (texto: string, ok: string) => {
    setMenu(false);
    await navigator.clipboard.writeText(texto);
    setAviso(ok);
    setTimeout(() => setAviso(''), 2500);
  };

  const compartilhar = async () => {
    if (!navigator.share) return copiar(url, 'Link copiado!');
    try { await navigator.share({ title: pin.title, url }); } catch { /* cancelado */ }
  };

  return (
    <div className="relative mb-4 break-inside-avoid"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setMenu(false); }}>
      <Link to={caminho(pin)} className="block rounded-2xl overflow-hidden border border-gray-100">
        {msg
          ? <Arte miniatura titulo={pin.title.split(',')[0]} msg={msg} />
          : <img src={pin.imageUrl} alt={pin.title} className="w-full h-auto block" loading="lazy" />}
      </Link>

      {hover && (
        <div className="absolute top-3 right-3 flex space-x-2">
          <button onClick={compartilhar} className="bg-white/90 p-2 rounded-full" title="Compartilhar"><ShareIcon /></button>
          <button onClick={() => setMenu(!menu)} className="bg-white/90 p-2 rounded-full" title="Mais opções"><MoreHorizontal /></button>
          {menu && (
            <div className="absolute top-11 right-0 bg-white rounded-2xl shadow-xl z-50 overflow-hidden whitespace-nowrap">
              <button onClick={() => copiar(url, 'Link copiado!')} className="block w-full text-left px-4 py-3 text-sm hover:bg-gray-100">
                🔗 Copiar link da mensagem
              </button>
            </div>
          )}
        </div>
      )}

      {aviso && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-1.5 rounded-full whitespace-nowrap z-50">{aviso}</div>
      )}
    </div>
  );
};

export default PinCard;