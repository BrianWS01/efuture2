import { Sun, Zap, BatteryCharging, Car, Factory, Globe, ArrowRight, ExternalLink, MousePointerClick, PackageCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface SolutionsProps {
  onNavigatePage?: (pageId: string) => void;
}

export default function Solutions({ onNavigatePage }: SolutionsProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleCardClick = (pageId?: string) => {
    if (pageId && onNavigatePage) {
      onNavigatePage(pageId);
    } else {
      const element = document.getElementById('contato');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const solutionsList = [
    {
      icon: <Sun className="w-8 h-8 text-amber-500" />,
      iconBgDark: "bg-amber-500/10 border-amber-500/30",
      iconBgLight: "bg-amber-50 border-amber-200",
      title: "Energia Solar",
      badge: "Fotovoltaico",
      page: "energia-solar",
      description: "Projetos completos em energia solar fotovoltaica para residências, comércios, agronegócio e indústrias, reduzindo custos operacionais com máxima eficiência."
    },
    {
      icon: <Zap className="w-8 h-8 text-emerald-500" />,
      iconBgDark: "bg-emerald-500/10 border-emerald-500/30",
      iconBgLight: "bg-emerald-50 border-emerald-200",
      title: "Engenharia & Instalações Elétricas",
      badge: "Projetos & Obras",
      page: "engenharia-instalacoes",
      description: "Engenharia completa, regularizações, laudos, subestações, quadros de distribuição e execução de obras elétricas de baixa, média e alta tensão em todo o Brasil."
    },
    {
      icon: <PackageCheck className="w-8 h-8 text-emerald-400" />,
      iconBgDark: "bg-emerald-500/10 border-emerald-500/30",
      iconBgLight: "bg-emerald-50 border-emerald-200",
      title: "Materiais Elétricos",
      badge: "Fornecimento Completo",
      page: "materiais-eletricos",
      description: "Comercialização de materiais e equipamentos para baixa, média e alta tensão com fornecimento sob demanda, suporte técnico e pronta entrega."
    },
    {
      icon: <BatteryCharging className="w-8 h-8 text-cyan-500" />,
      iconBgDark: "bg-cyan-500/10 border-cyan-500/30",
      iconBgLight: "bg-cyan-50 border-cyan-200",
      title: "BESS & Armazenamento",
      badge: "Baterias Inteligentes",
      page: "bess",
      description: "Sistemas de armazenamento em baterias para backup ininterrupto, shaving de picos de consumo e estabilidade energética para cargas críticas."
    },
    {
      icon: <Car className="w-8 h-8 text-indigo-500" />,
      iconBgDark: "bg-indigo-500/10 border-indigo-500/30",
      iconBgLight: "bg-indigo-50 border-indigo-200",
      title: "Infraestrutura para Mobilidade Elétrica",
      badge: "Estações de Recarga",
      page: "mobilidade-eletrica",
      description: "Soluções completas para infraestrutura de recarga veicular: análise técnica, dimensionamento, adequações de cabine, engenharia e comissionamento."
    },
    {
      icon: <Car className="w-8 h-8 text-amber-500" />,
      iconBgDark: "bg-amber-500/10 border-amber-500/30",
      iconBgLight: "bg-amber-50 border-amber-200",
      title: "Carregadores para Veículos Elétricos",
      badge: "Linha AC / DC",
      page: "carregadores-ev",
      description: "Fornecimento de carregadores portáteis, Wallbox AC (7 a 22 kW) e estações rápidas DC (20 a 320 kW+) para residências, condomínios, frotas e eletropostos."
    },
    {
      icon: <Factory className="w-8 h-8 text-blue-500" />,
      iconBgDark: "bg-blue-500/10 border-blue-500/30",
      iconBgLight: "bg-blue-50 border-blue-200",
      title: "Mercado Livre de Energia",
      badge: "Gestão ACL",
      page: "mercado-livre",
      description: "Estruturação, estudo de viabilidade e migração para o Mercado Livre de Energia com consultoria estratégica, previsibilidade e economia substancial."
    },
    {
      icon: <Globe className="w-8 h-8 text-purple-500" />,
      iconBgDark: "bg-purple-500/10 border-purple-500/30",
      iconBgLight: "bg-purple-50 border-purple-200",
      title: "Atendimento Nacional",
      badge: "Engenharia Brasil",
      page: "atendimento-nacional",
      description: "Rede nacional de engenharia e instalação capacitada para desenvolver, integrar e executar infraestruturas energéticas em todas as regiões do país."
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
            <span className={isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-emerald-400' : 'text-slate-900'}>
              Soluções completas para todas as{' '}
            </span>
            <span className={isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-emerald-100' : 'text-emerald-600 font-black'}>
              necessidades em energia.
            </span>
          </h2>
          
          <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} text-base sm:text-lg leading-relaxed font-normal mb-4`}>
            Na E Future, reunimos tecnologia, engenharia, fornecimento, instalação e suporte em um único parceiro.
          </p>
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 animate-pulse">
            <MousePointerClick className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Clique em qualquer card abaixo para ver os detalhes completos da solução</span>
          </div>
        </div>

        {/* Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutionsList.map((sol, idx) => (
            <div
              key={idx}
              onClick={() => handleCardClick(sol.page)}
              className={`group relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer hover:-translate-y-2 select-none ${
                isDark
                  ? 'bg-slate-900/80 border-2 border-white/10 hover:border-emerald-400 hover:shadow-[0_12px_40px_rgba(52,211,153,0.25)] hover:bg-slate-900'
                  : 'bg-white border-2 border-slate-300/80 shadow-md hover:shadow-2xl hover:border-emerald-500 hover:bg-emerald-50/20'
              }`}
            >
              {/* Highlight Click Affordance Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider transition-all duration-300 group-hover:scale-105 ${
                  isDark
                    ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 group-hover:bg-emerald-400 group-hover:text-slate-950'
                    : 'bg-emerald-100 border border-emerald-300 text-emerald-800 group-hover:bg-emerald-600 group-hover:text-white'
                }`}>
                  <span>Clique para Ver</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-2xl border transition-all duration-300 group-hover:scale-110 ${
                    isDark ? sol.iconBgDark : sol.iconBgLight
                  }`}>
                    {sol.icon}
                  </div>
                  <div>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                      isDark
                        ? 'text-slate-400 bg-white/5 border-white/5'
                        : 'text-slate-700 bg-slate-200/80 border-slate-300/80'
                    }`}>
                      {sol.badge}
                    </span>
                  </div>
                </div>

                <h3 className={`font-display font-black text-2xl mb-3 transition-colors ${
                  isDark
                    ? 'text-white group-hover:text-emerald-400'
                    : 'text-slate-900 group-hover:text-emerald-700'
                }`}>
                  {sol.title}
                </h3>
                
                <p className={`text-sm leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {sol.description}
                </p>
              </div>

              <div
                className={`inline-flex items-center justify-between text-xs font-black uppercase tracking-wider transition-colors pt-4 border-t w-full ${
                  isDark
                    ? 'text-emerald-400 group-hover:text-emerald-300 border-white/10'
                    : 'text-emerald-700 group-hover:text-emerald-800 border-slate-200'
                }`}
              >
                <span className="group-hover:underline">Acessar Solução Completa</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
