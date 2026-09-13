import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, ChevronDown, Sun, BatteryCharging, Car, Globe, Zap, Moon, PackageCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  currentPage?: string;
  onNavigatePage?: (pageId: string) => void;
}

export default function Header({ currentPage = 'home', onNavigatePage }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSolutionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
    setIsSolutionsOpen(false);
  };

  const handlePageNavigation = (pageId: string) => {
    setIsSolutionsOpen(false);
    setIsMobileMenuOpen(false);
    if (onNavigatePage) {
      onNavigatePage(pageId);
    }
  };

  const handleSectionNavigation = (targetId: string) => {
    setIsSolutionsOpen(false);
    setIsMobileMenuOpen(false);
    if (currentPage !== 'home' && onNavigatePage) {
      onNavigatePage('home');
      setTimeout(() => {
        scrollToSection(targetId);
      }, 120);
    } else {
      scrollToSection(targetId);
    }
  };

  const handleLogoClick = () => {
    if (onNavigatePage) {
      onNavigatePage('home');
    } else {
      scrollToSection('hero');
    }
  };

  const solutionsList = [
    {
      label: 'Energia Solar',
      desc: 'Fotovoltaico de Alta Eficiência',
      icon: <Sun className="w-4 h-4 text-amber-400" />,
      page: 'energia-solar',
    },
    {
      label: 'Engenharia & Instalações Elétricas',
      desc: 'Projetos, Regularizações & Obras',
      icon: <Zap className="w-4 h-4 text-emerald-400" />,
      page: 'engenharia-instalacoes',
    },
    {
      label: 'Materiais Elétricos',
      desc: 'Fornecimento & Equipamentos',
      icon: <PackageCheck className="w-4 h-4 text-emerald-400" />,
      page: 'materiais-eletricos',
    },
    {
      label: 'BESS & Armazenamento',
      desc: 'Backup & Peak Shaving',
      icon: <BatteryCharging className="w-4 h-4 text-cyan-400" />,
      page: 'bess',
    },
    {
      label: 'Infraestrutura para Mobilidade Elétrica',
      desc: 'Projetos completos para Recarga EV',
      icon: <Car className="w-4 h-4 text-amber-400" />,
      page: 'mobilidade-eletrica',
    },
    {
      label: 'Carregadores para Veículos Elétricos',
      desc: 'Linha AC/DC para Residências & Empresas',
      icon: <Car className="w-4 h-4 text-indigo-400" />,
      page: 'carregadores-ev',
    },
    {
      label: 'Mercado Livre de Energia',
      desc: 'Gestão Estratégica & Migração ACL',
      icon: <Zap className="w-4 h-4 text-blue-400" />,
      page: 'mercado-livre',
    },
    {
      label: 'Atendimento Nacional',
      desc: 'Engenharia em todo o Brasil',
      icon: <Globe className="w-4 h-4 text-purple-400" />,
      page: 'atendimento-nacional',
    },
  ];

  const isDark = theme === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? 'bg-slate-950/90 backdrop-blur-md py-3.5 border-b border-white/10 shadow-2xl'
            : 'bg-white/90 backdrop-blur-md py-3.5 border-b border-slate-200 shadow-lg'
          : isDark
            ? 'bg-gradient-to-b from-slate-950/95 to-transparent py-5'
            : 'bg-gradient-to-b from-white/95 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo E Future */}
        <div onClick={handleLogoClick} className="flex items-center gap-3 cursor-pointer group">
          <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 p-0.5 shadow-[0_0_15px_rgba(52,211,153,0.3)] group-hover:scale-105 transition-transform">
            <div className={`w-full h-full rounded-[10px] flex items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-900'}`}>
              <span className="font-display font-black text-emerald-400 text-lg">E</span>
            </div>
          </div>
          <div className="flex flex-col items-start leading-none select-none">
            <span className={`font-display font-black text-xl tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>
              E FUTURE
            </span>
            <span className="text-[8px] font-bold text-emerald-400 tracking-[0.25em] uppercase mt-0.5">
              Infraestrutura Energética
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* Home Link */}
          <button
            onClick={() => handlePageNavigation('home')}
            className={`text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'text-emerald-400 font-bold'
                : isDark
                ? 'text-slate-300 hover:text-emerald-400'
                : 'text-slate-600 hover:text-emerald-600'
            }`}
          >
            Início
          </button>

          {/* Soluções Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
              onMouseEnter={() => setIsSolutionsOpen(true)}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1 py-1 ${
                isDark ? 'text-slate-300 hover:text-emerald-400' : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              <span>Soluções</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isSolutionsOpen ? 'rotate-180 text-emerald-400' : ''}`} />
            </button>

            {/* Dropdown Menu Overlay */}
            {isSolutionsOpen && (
              <div
                onMouseLeave={() => setIsSolutionsOpen(false)}
                className={`absolute top-full left-0 w-80 mt-2 rounded-2xl p-3 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200 ${
                  isDark
                    ? 'bg-slate-900/95 border border-white/10'
                    : 'bg-white/95 border border-slate-200'
                }`}
              >
                <div className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 border-b mb-1 ${
                  isDark ? 'text-slate-400 border-white/5' : 'text-slate-500 border-slate-100'
                }`}>
                  Nossas Soluções de Engenharia
                </div>
                {solutionsList.map((sol, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (sol.page) handlePageNavigation(sol.page);
                    }}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-xl transition-all text-left group cursor-pointer ${
                      isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'
                    }`}
                  >
                    <div className={`p-2 rounded-lg border transition-all ${
                      isDark ? 'bg-white/5 border-white/5 group-hover:border-emerald-500/30' : 'bg-slate-100 border-slate-200 group-hover:border-emerald-500/40'
                    }`}>
                      {sol.icon}
                    </div>
                    <div>
                      <div className={`text-xs font-bold transition-colors ${
                        isDark ? 'text-white group-hover:text-emerald-400' : 'text-slate-900 group-hover:text-emerald-600'
                      }`}>
                        {sol.label}
                      </div>
                      <div className={`text-[10px] leading-tight mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {sol.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quem Somos */}
          <button
            onClick={() => handleSectionNavigation('porque-efuture')}
            className={`text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isDark ? 'text-slate-300 hover:text-emerald-400' : 'text-slate-600 hover:text-emerald-600'
            }`}
          >
            Quem Somos
          </button>

          {/* Contato */}
          <button
            onClick={() => handleSectionNavigation('contato')}
            className={`text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isDark ? 'text-slate-300 hover:text-emerald-400' : 'text-slate-600 hover:text-emerald-600'
            }`}
          >
            Contato
          </button>
        </nav>

        {/* Action Group: Theme Toggle Switch & Desktop CTA Button */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle Button (Sun/Moon) */}
          <button
            onClick={toggleTheme}
            aria-label="Alternar tema Dark/Light"
            className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-center transform hover:scale-105 ${
              isDark
                ? 'bg-slate-900/80 border-white/10 text-amber-400 hover:bg-slate-800'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
            title={isDark ? 'Alternar para Modo Claro' : 'Alternar para Modo Escuro'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleSectionNavigation('contato')}
              className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.3)] hover:shadow-[0_0_25px_rgba(52,211,153,0.5)] transition-all duration-300 cursor-pointer flex items-center gap-2"
            >
              <span>Solicitar Orçamento</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors cursor-pointer ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-900'}`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className={`lg:hidden absolute top-full left-0 w-full border-b py-6 px-6 flex flex-col gap-3 backdrop-blur-xl text-left shadow-2xl max-h-[80vh] overflow-y-auto ${
          isDark ? 'bg-slate-950/98 border-white/10' : 'bg-white/98 border-slate-200'
        }`}>
          <button
            onClick={() => handlePageNavigation('home')}
            className={`text-sm font-semibold uppercase tracking-wider py-2 border-b text-left ${
              isDark ? 'text-slate-300 border-white/5' : 'text-slate-700 border-slate-100'
            }`}
          >
            Início
          </button>

          <div className={`py-2 border-b ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">Soluções</div>
            <div className="flex flex-col gap-2 pl-2">
              {solutionsList.map((sol, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (sol.page) handlePageNavigation(sol.page);
                  }}
                  className={`flex items-center gap-3 text-xs py-1.5 text-left ${
                    isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {sol.icon}
                  <span>{sol.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => handleSectionNavigation('porque-efuture')}
            className={`text-sm font-semibold uppercase tracking-wider py-2 border-b text-left ${
              isDark ? 'text-slate-300 border-white/5' : 'text-slate-700 border-slate-100'
            }`}
          >
            Quem Somos
          </button>

          <button
            onClick={() => handleSectionNavigation('contato')}
            className={`text-sm font-semibold uppercase tracking-wider py-2 border-b text-left ${
              isDark ? 'text-slate-300 border-white/5' : 'text-slate-700 border-slate-100'
            }`}
          >
            Contato
          </button>

          <button
            onClick={() => handleSectionNavigation('contato')}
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
