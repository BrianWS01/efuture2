import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = '5511999999999'; // Default WhatsApp number
  const message = encodeURIComponent('Olá! Gostaria de solicitar um orçamento para infraestrutura energética da E Future.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3"
    >
      {/* Tooltip Label */}
      <span className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-slate-900/90 text-white text-xs font-bold shadow-2xl border border-emerald-500/30 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-emerald-400">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-2" />
        Falar no WhatsApp
      </span>

      {/* 3D Pulsing Green WhatsApp Icon Button */}
      <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-emerald-400 text-white shadow-[0_10px_25px_rgba(16,185,129,0.5)] group-hover:shadow-[0_15px_35px_rgba(16,185,129,0.7)] transition-all duration-300 transform group-hover:scale-110 cursor-pointer border border-emerald-300/40">
        <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-75 animate-ping pointer-events-none" />
        <MessageCircle className="w-7 h-7 relative z-10 fill-current" />
      </div>
    </a>
  );
}
