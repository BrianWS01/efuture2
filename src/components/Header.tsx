import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Home', target: 'hero' },
    { label: 'Energia Solar', target: 'solucoes' },
    { label: 'Instalações', target: 'instalacoes' },
    { label: 'Mobilidade Elétrica', target: 'solucoes' },
    { label: 'BESS', target: 'solucoes' },
    { label: 'Mercado Livre', target: 'solucoes' },
    { label: 'Investimentos', target: 'solucoes' },
    { label: 'Quem Somos', target: 'porque-efuture' },
    { label: 'Contato', target: 'contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md py-3.5 border-b border-white/10 shadow-2xl'
          : 'bg-gradient-to-b from-slate-950/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo E Future */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 p-0.5 shadow-[0_0_15px_rgba(52,211,153,0.3)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <span className="font-display font-black text-emerald-400 text-lg">E</span>
            </div>
          </div>
          <div className="flex flex-col items-start leading-none select-none">
            <span className="font-display font-black text-xl tracking-wider text-white">
              E FUTURE
            </span>
            <span className="text-[8px] font-bold text-emerald-400 tracking-[0.25em] uppercase mt-0.5">
              Infraestrutura Energética
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSection(link.target)}
              className="text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA Button (Green Official V1.0) */}
        <div className="hidden xl:block">
          <button
            onClick={() => scrollToSection('contato')}
            className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.3)] hover:shadow-[0_0_25px_rgba(52,211,153,0.5)] transition-all duration-300 cursor-pointer flex items-center gap-2"
          >
            <span>Solicitar Orçamento</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="xl:hidden p-2 text-slate-300 hover:text-white transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-slate-950/95 border-b border-white/10 py-6 px-6 flex flex-col gap-3 backdrop-blur-xl text-left shadow-2xl">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSection(link.target)}
              className="text-sm font-semibold uppercase tracking-wider text-slate-300 hover:text-emerald-400 py-2 border-b border-white/5 text-left"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('contato')}
            className="w-full mt-4 text-center px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
          >
            <span>Solicitar Orçamento</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
