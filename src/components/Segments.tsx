import { Home, Building2, Factory, Stethoscope, Sprout, Building, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Segments() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const segmentsList = [
    {
      icon: <Home className="w-7 h-7 text-emerald-500" />,
      iconBgLight: "bg-emerald-50 border-emerald-200",
      title: "Residências",
      description: "Soluções de alta eficiência para residências e projetos de alto padrão, combinando estética e máxima economia."
    },
    {
      icon: <Building2 className="w-7 h-7 text-cyan-500" />,
      iconBgLight: "bg-cyan-50 border-cyan-200",
      title: "Empresas",
      description: "Redução drástica dos custos operacionais fixos com energia para escritórios, lojas e redes de varejo."
    },
    {
      icon: <Factory className="w-7 h-7 text-amber-500" />,
      iconBgLight: "bg-amber-50 border-amber-200",
      title: "Indústrias",
      description: "Sistemas robustos de alta potência, subestações e baterias para operações que necessitam de estabilidade contínua."
    },
    {
      icon: <Stethoscope className="w-7 h-7 text-rose-500" />,
      iconBgLight: "bg-rose-50 border-rose-200",
      title: "Hospitais",
      description: "Segurança total e garantia de suprimento ininterrupto de energia para clínicas e centros médico-hospitalares."
    },
    {
      icon: <Sprout className="w-7 h-7 text-green-500" />,
      iconBgLight: "bg-green-50 border-green-200",
      title: "Agronegócio",
      description: "Infraestrutura energética confiável para irrigação, secadores, confinamento e armazenagem no campo."
    },
    {
      icon: <Building className="w-7 h-7 text-purple-500" />,
      iconBgLight: "bg-purple-50 border-purple-200",
      title: "Condomínios",
      description: "Geração distribuída para áreas comuns e infraestrutura completa para recarga de veículos elétricos."
    },
    {
      icon: <Truck className="w-7 h-7 text-blue-500" />,
      iconBgLight: "bg-blue-50 border-blue-200",
      title: "Centros Logísticos",
      description: "Carports solares em grandes estacionamentos, BESS e pontos de recarga para frotas de distribuição."
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-amber-600" />,
      iconBgLight: "bg-amber-50 border-amber-200",
      title: "Infraestrutura",
      description: "Projetos especiais de grande escala, microgrids e engenharia de alta complexidade em todo o Brasil."
    }
  ];

  return (
    <section
      id="segmentos"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-slate-900/50 text-white border-b border-white/10'
          : 'bg-slate-200/60 text-slate-900 border-b border-slate-300/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 shadow-sm ${
            isDark
              ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-cyan-500/10'
              : 'bg-cyan-100 border border-cyan-300 text-cyan-900'
          }`}>
            Segmentos Atendidos
          </span>

          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] mb-6">
            <span className={isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-400 [text-shadow:_0_4px_12px_rgba(0,0,0,0.9),_0_10px_30px_rgba(34,211,238,0.4)]' : 'text-slate-900'}>
              Atendemos projetos de{' '}
            </span>
            <span className={isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-300 to-white' : 'text-cyan-700 font-black'}>
              todos os portes e segmentos.
            </span>
          </h2>

          <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} text-base sm:text-lg leading-relaxed font-normal`}>
            Independentemente da complexidade, desenvolvemos soluções personalizadas para atender às necessidades de cada cliente, sempre com foco em desempenho, segurança e eficiência.
          </p>
        </div>

        {/* 8 Segments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {segmentsList.map((seg, idx) => (
            <div
              key={idx}
              className={`group p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
                isDark
                  ? 'bg-slate-950/70 border border-white/10 hover:border-cyan-500/40 hover:shadow-xl'
                  : 'bg-white border border-slate-300/80 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl hover:border-cyan-500/60'
              }`}
            >
              <div>
                <div className={`p-3.5 rounded-xl w-fit border mb-5 group-hover:scale-110 transition-transform ${
                  isDark ? 'bg-white/5 border-white/10' : seg.iconBgLight
                }`}>
                  {seg.icon}
                </div>
                
                <h3 className={`font-display font-black text-xl mb-2.5 transition-colors ${
                  isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-900 group-hover:text-cyan-700'
                }`}>
                  {seg.title}
                </h3>
                
                <p className={`text-xs leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
                  {seg.description}
                </p>
              </div>

              <button
                onClick={scrollToContact}
                className={`inline-flex items-center gap-1.5 text-xs font-black transition-colors cursor-pointer pt-3 border-t ${
                  isDark
                    ? 'text-cyan-400 group-hover:text-cyan-300 border-white/5'
                    : 'text-cyan-700 group-hover:text-cyan-800 border-slate-200'
                }`}
              >
                <span>Consultar Projeto</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
