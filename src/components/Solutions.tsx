import { Sun, Zap, BatteryCharging, Car, Factory, TrendingUp, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Solutions() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const solutionsList = [
    {
      icon: <Sun className="w-8 h-8 text-amber-500" />,
      iconBgDark: "bg-white/5 border-white/10",
      iconBgLight: "bg-amber-50 border-amber-200",
      title: "Energia Solar",
      badge: "Fotovoltaico",
      description: "Projetos completos em energia solar de alta eficiência para residências, comércios e grandes indústrias, reduzindo drasticamente seus custos operacionais."
    },
    {
      icon: <Zap className="w-8 h-8 text-cyan-500" />,
      iconBgDark: "bg-white/5 border-white/10",
      iconBgLight: "bg-cyan-50 border-cyan-200",
      title: "Instalações Elétricas",
      badge: "Média & Alta Tensão",
      description: "Infraestrutura elétrica pesada, subestações, quadros de distribuição e adequação técnica executados com alto padrão de segurança e engenharia."
    },
    {
      icon: <BatteryCharging className="w-8 h-8 text-emerald-500" />,
      iconBgDark: "bg-white/5 border-white/10",
      iconBgLight: "bg-emerald-50 border-emerald-200",
      title: "BESS",
      badge: "Baterias Inteligentes",
      description: "Sistemas de armazenamento em baterias para backup ininterrupto, shaving de picos de consumo e estabilidade energética para cargas críticas."
    },
    {
      icon: <Car className="w-8 h-8 text-indigo-500" />,
      iconBgDark: "bg-white/5 border-white/10",
      iconBgLight: "bg-indigo-50 border-indigo-200",
      title: "Mobilidade Elétrica",
      badge: "Carregadores AC / DC",
      description: "Soluções completas de recarga veicular rápida e ultrarrápida para frotas corporativas, condomínios, postos e centros comerciais."
    },
    {
      icon: <Factory className="w-8 h-8 text-blue-500" />,
      iconBgDark: "bg-white/5 border-white/10",
      iconBgLight: "bg-blue-50 border-blue-200",
      title: "Mercado Livre de Energia",
      badge: "Gestão ACL",
      description: "Estruturação e migração para o Mercado Livre de Energia com compra estratégica, previsibilidade financeira e economia substancial."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-emerald-500" />,
      iconBgDark: "bg-white/5 border-white/10",
      iconBgLight: "bg-emerald-50 border-emerald-200",
      title: "Investimentos em Energia",
      badge: "Ativos de Alto Rendimento",
      description: "Modelagem e implementação de projetos de geração distribuída e usinas de energia focadas em rentabilidade sustentável e valorização de ativos."
    }
  ];

  return (
    <section
      id="solucoes"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-slate-950 text-white border-b border-white/10'
          : 'bg-slate-100 text-slate-900 border-b border-slate-200/80'
      }`}
    >
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 shadow-sm ${
            isDark
              ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-emerald-500/10'
              : 'bg-emerald-100 border border-emerald-300 text-emerald-800'
          }`}>
            Infraestrutura Energética Integrada
          </span>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] mb-6">
            <span className={isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-emerald-400 [text-shadow:_0_4px_12px_rgba(0,0,0,0.9),_0_10px_30px_rgba(16,185,129,0.4)]' : 'text-slate-900'}>
              Soluções completas para todas as{' '}
            </span>
            <span className={isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-emerald-100' : 'text-emerald-600 font-black'}>
              necessidades em energia.
            </span>
          </h2>
          
          <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} text-base sm:text-lg leading-relaxed font-normal`}>
            Na E Future, reunimos tecnologia, engenharia, fornecimento, instalação e suporte para entregar soluções eficientes, seguras e preparadas para o futuro.
          </p>
        </div>

        {/* 6 Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutionsList.map((sol, idx) => (
            <div
              key={idx}
              className={`group relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? 'bg-slate-900/60 border border-white/10 hover:border-emerald-500/40 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)]'
                  : 'bg-white border border-slate-300/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-xl hover:border-emerald-500/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 rounded-2xl border group-hover:scale-110 transition-transform ${
                    isDark ? sol.iconBgDark : sol.iconBgLight
                  }`}>
                    {sol.icon}
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full border ${
                    isDark
                      ? 'text-slate-400 bg-white/5 border-white/5'
                      : 'text-slate-800 bg-slate-200/80 border-slate-300/80'
                  }`}>
                    {sol.badge}
                  </span>
                </div>

                <h3 className={`font-display font-black text-2xl mb-3 transition-colors ${
                  isDark
                    ? 'text-white group-hover:text-emerald-400'
                    : 'text-slate-900 group-hover:text-emerald-700'
                }`}>
                  {sol.title}
                </h3>
                
                <p className={`text-sm leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
                  {sol.description}
                </p>
              </div>

              <button
                onClick={scrollToContact}
                className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer pt-4 border-t ${
                  isDark
                    ? 'text-emerald-400 group-hover:text-emerald-300 border-white/5'
                    : 'text-emerald-700 group-hover:text-emerald-800 border-slate-200'
                }`}
              >
                <span>Solicitar Solução</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
