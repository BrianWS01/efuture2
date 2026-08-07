import { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const whatsappNumber = '5511999999999'; // Default WhatsApp number
  const message = encodeURIComponent('Olá! Gostaria de solicitar um orçamento para infraestrutura energética da E Future.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div className="fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* WhatsApp Button (Posicionado um pouco mais para cima) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco no WhatsApp"
        className="pointer-events-auto group flex items-center gap-3 transition-transform duration-300 hover:scale-105"
      >
        {/* Tooltip Label */}
        <span className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-slate-900/90 text-white text-xs font-bold shadow-2xl border border-emerald-500/30 backdrop-blur-md transition-all duration-300 group-hover:border-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-2" />
          Falar no WhatsApp
        </span>

        {/* 3D Pulsing Green WhatsApp Icon Button */}
        <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-emerald-400 text-white shadow-[0_10px_25px_rgba(16,185,129,0.5)] group-hover:shadow-[0_15px_35px_rgba(16,185,129,0.7)] transition-all duration-300 cursor-pointer border border-emerald-300/40">
          <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-75 animate-ping pointer-events-none" />
          <MessageCircle className="w-7 h-7 relative z-10 fill-current" />
        </div>
      </a>

      {/* Voltar ao Topo (Botão circular rápido ativado ao descer a página) */}
      <button
        onClick={scrollToTop}
        aria-label="Voltar ao topo"
        className={`pointer-events-auto group flex items-center gap-2 transition-all duration-300 cursor-pointer ${
          showScrollTop
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
        }`}
      >
        {/* Tooltip Label */}
        <span className="hidden sm:inline-block px-3 py-1.5 rounded-lg bg-slate-900/90 text-slate-200 text-[11px] font-bold shadow-lg border border-white/10 backdrop-blur-md transition-opacity opacity-0 group-hover:opacity-100">
          Voltar ao topo
        </span>

        {/* Circular Arrow Up Button */}
        <div className="w-12 h-12 rounded-full bg-slate-900/90 text-emerald-400 border border-emerald-500/40 shadow-xl backdrop-blur-md flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 group-hover:border-emerald-400 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.5)]">
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-200" />
        </div>
      </button>
    </div>
  );
}
