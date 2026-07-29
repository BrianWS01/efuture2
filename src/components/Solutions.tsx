import { Sun, Zap, BatteryCharging, Car, Factory, TrendingUp, ArrowRight } from 'lucide-react';

export default function Solutions() {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const solutionsList = [
    {
      icon: <Sun className="w-8 h-8 text-amber-400" />,
      title: "Energia Solar",
      badge: "Fotovoltaico",
      description: "Projetos completos em energia solar de alta eficiência para residências, comércios e grandes indústrias, reduzindo drasticamente seus custos operacionais."
    },
    {
      icon: <Zap className="w-8 h-8 text-cyan-400" />,
      title: "Instalações Elétricas",
      badge: "Média & Alta Tensão",
      description: "Infraestrutura elétrica pesada, subestações, quadros de distribuição e adequação técnica executados com alto padrão de segurança e engenharia."
    },
    {
      icon: <BatteryCharging className="w-8 h-8 text-emerald-400" />,
      title: "BESS",
      badge: "Baterias Inteligentes",
      description: "Sistemas de armazenamento em baterias para backup ininterrupto, shaving de picos de consumo e estabilidade energética para cargas críticas."
    },
    {
      icon: <Car className="w-8 h-8 text-indigo-400" />,
      title: "Mobilidade Elétrica",
      badge: "Carregadores AC / DC",
      description: "Soluções completas de recarga veicular rápida e ultrarrápida para frotas corporativas, condomínios, postos e centros comerciais."
    },
    {
      icon: <Factory className="w-8 h-8 text-blue-400" />,
      title: "Mercado Livre de Energia",
      badge: "Gestão ACL",
      description: "Estruturação e migração para o Mercado Livre de Energia com compra estratégica, previsibilidade financeira e economia substancial."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-emerald-400" />,
      title: "Investimentos em Energia",
      badge: "Ativos de Alto Rendimento",
      description: "Modelagem e implementação de projetos de geração distribuída e usinas de energia focadas em rentabilidade sustentável e valorização de ativos."
    }
  ];

  return (
    <section id="solucoes" className="py-24 bg-slate-950 text-white relative overflow-hidden border-b border-white/10">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            Infraestrutura Energética Integrada
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
            Soluções completas para todas as necessidades em energia.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Na E Future, reunimos tecnologia, engenharia, fornecimento, instalação e suporte para entregar soluções eficientes, seguras e preparadas para o futuro.
          </p>
        </div>

        {/* 6 Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutionsList.map((sol, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl bg-slate-900/60 border border-white/10 hover:border-emerald-500/40 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {sol.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                    {sol.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {sol.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {sol.description}
                </p>
              </div>

              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 group-hover:text-emerald-300 transition-colors cursor-pointer pt-4 border-t border-white/5"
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
