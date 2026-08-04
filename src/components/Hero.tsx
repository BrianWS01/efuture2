import { ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface HeroProps {
  onNavigatePage?: (pageId: string) => void;
}

export default function Hero({ onNavigatePage }: HeroProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className={`relative min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden ${isDark ? 'bg-slate-950 text-white' : 'bg-slate-900 text-white'}`}>
      {/* Background Fullscreen Image with Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpeg"
          alt="E Future Infraestrutura Energética"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
        />
        {/* Dark Vignette and Gradient Overlay for legibility */}
        <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40' : 'bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30'}`} />
        <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-transparent via-slate-950/50 to-slate-950/90" />
      </div>

      {/* Hero Central Content */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full my-auto py-12 flex flex-col items-start text-left">
        
        {/* Institutional Authority Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md mb-6 shadow-lg shadow-emerald-500/10">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Engenharia &amp; Execução Ponta a Ponta</span>
        </div>

        {/* Main H1 Title */}
        <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.1] max-w-5xl mb-6">
          Soluções Inteligentes para Toda a{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-white">
            Infraestrutura Energética.
          </span>
        </h1>

        {/* Subtitle / Paragraph */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mb-10 leading-relaxed font-normal">
          Desenvolvemos soluções completas em infraestrutura energética para residências, empresas e indústrias. Do planejamento à entrega final, executamos projetos com qualidade, tecnologia e capacidade para atender demandas de qualquer porte em todo o Brasil.
        </p>

        {/* Single Green CTA Button (Official V1.0 Directive) */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-stretch sm:items-center">
          <button
            onClick={() => scrollToSection('contato')}
            className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl text-base font-black text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_30px_rgba(52,211,153,0.4)] hover:shadow-[0_0_40px_rgba(52,211,153,0.6)] transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5"
          >
            <span className="w-3 h-3 rounded-full bg-slate-950 animate-ping absolute left-6 opacity-75" />
            <span className="w-3 h-3 rounded-full bg-slate-950 relative" />
            <span>Solicitar Orçamento</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>

      {/* Floating Bottom Highlights Bar - Now Interactive Dedicated Page Buttons */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full mt-auto">
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-6 rounded-2xl backdrop-blur-xl border shadow-2xl ${
          isDark
            ? 'bg-slate-900/80 border-white/10'
            : 'bg-white/95 border-slate-300/80 shadow-2xl text-slate-900'
        }`}>
          
          {/* Energia Solar Button */}
          <button
            onClick={() => onNavigatePage?.('energia-solar')}
            className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 text-left cursor-pointer transform hover:-translate-y-1 ${
              isDark
                ? 'bg-white/5 hover:bg-emerald-500/10 border-white/5 hover:border-emerald-500/30 hover:shadow-emerald-500/10'
                : 'bg-slate-50 hover:bg-emerald-50 border-slate-200 hover:border-emerald-500/50 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`p-3 rounded-xl border group-hover:scale-110 transition-transform ${
                isDark ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-emerald-100 border-emerald-300 text-emerald-700'
              }`}>
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-xs font-black uppercase tracking-wider transition-colors ${
                  isDark ? 'text-white group-hover:text-emerald-400' : 'text-slate-900 group-hover:text-emerald-700'
                }`}>
                  Energia Solar
                </h4>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Alta Eficiência</p>
              </div>
            </div>
            <div className={`transition-all pl-2 ${isDark ? 'text-slate-500 group-hover:text-emerald-400' : 'text-slate-400 group-hover:text-emerald-700'} group-hover:translate-x-1`}>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* BESS Button */}
          <button
            onClick={() => onNavigatePage?.('bess')}
            className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 text-left cursor-pointer transform hover:-translate-y-1 ${
              isDark
                ? 'bg-white/5 hover:bg-cyan-500/10 border-white/5 hover:border-cyan-500/30 hover:shadow-cyan-500/10'
                : 'bg-slate-50 hover:bg-cyan-50 border-slate-200 hover:border-cyan-500/50 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`p-3 rounded-xl border group-hover:scale-110 transition-transform ${
                isDark ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-cyan-100 border-cyan-300 text-cyan-700'
              }`}>
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-xs font-black uppercase tracking-wider transition-colors ${
                  isDark ? 'text-white group-hover:text-cyan-400' : 'text-slate-900 group-hover:text-cyan-700'
                }`}>
                  BESS &amp; Armazenamento
                </h4>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Backup &amp; Peak Shaving</p>
              </div>
            </div>
            <div className={`transition-all pl-2 ${isDark ? 'text-slate-500 group-hover:text-cyan-400' : 'text-slate-400 group-hover:text-cyan-700'} group-hover:translate-x-1`}>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Mobilidade Elétrica Button */}
          <button
            onClick={() => onNavigatePage?.('mobilidade-eletrica')}
            className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 text-left cursor-pointer transform hover:-translate-y-1 ${
              isDark
                ? 'bg-white/5 hover:bg-amber-500/10 border-white/5 hover:border-amber-500/30 hover:shadow-amber-500/10'
                : 'bg-slate-50 hover:bg-amber-50 border-slate-200 hover:border-amber-500/50 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`p-3 rounded-xl border group-hover:scale-110 transition-transform ${
                isDark ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-amber-100 border-amber-300 text-amber-700'
              }`}>
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-xs font-black uppercase tracking-wider transition-colors ${
                  isDark ? 'text-white group-hover:text-amber-400' : 'text-slate-900 group-hover:text-amber-700'
                }`}>
                  Mobilidade Elétrica
                </h4>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Carregadores AC/DC</p>
              </div>
            </div>
            <div className={`transition-all pl-2 ${isDark ? 'text-slate-500 group-hover:text-amber-400' : 'text-slate-400 group-hover:text-amber-700'} group-hover:translate-x-1`}>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Atendimento Nacional Button */}
          <button
            onClick={() => onNavigatePage?.('atendimento-nacional')}
            className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 text-left cursor-pointer transform hover:-translate-y-1 ${
              isDark
                ? 'bg-white/5 hover:bg-purple-500/10 border-white/5 hover:border-purple-500/30 hover:shadow-purple-500/10'
                : 'bg-slate-50 hover:bg-purple-50 border-slate-200 hover:border-purple-500/50 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className={`p-3 rounded-xl border group-hover:scale-110 transition-transform ${
                isDark ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' : 'bg-purple-100 border-purple-300 text-purple-700'
              }`}>
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-xs font-black uppercase tracking-wider transition-colors ${
                  isDark ? 'text-white group-hover:text-purple-400' : 'text-slate-900 group-hover:text-purple-700'
                }`}>
                  Atendimento Nacional
                </h4>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Projetos em todo o Brasil</p>
              </div>
            </div>
            <div className={`transition-all pl-2 ${isDark ? 'text-slate-500 group-hover:text-purple-400' : 'text-slate-400 group-hover:text-purple-700'} group-hover:translate-x-1`}>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

        </div>
      </div>
    </section>
  );
}
