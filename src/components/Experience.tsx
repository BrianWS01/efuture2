import { Building2, Factory, Zap, Truck, Sprout, ShoppingBag, FileText, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      category: "Hospitais & Saúde",
      icon: <Building2 className="w-6 h-6 text-rose-400" />,
      tag: "Carga Crítica",
      description: "Infraestrutura com zero tolerância a interrupções e redundância BESS.",
      bgGradient: "from-rose-950/40 to-slate-950"
    },
    {
      category: "Indústrias Pesadas",
      icon: <Factory className="w-6 h-6 text-amber-400" />,
      tag: "Alta Potência",
      description: "Projetos de engenharia elétrica e solar em larga escala operacional.",
      bgGradient: "from-amber-950/40 to-slate-950"
    },
    {
      category: "Usinas de Energia",
      icon: <Zap className="w-6 h-6 text-emerald-400" />,
      tag: "Geração Centralizada",
      description: "Desenvolvimento e colocação em operação de parques fotovoltaicos.",
      bgGradient: "from-emerald-950/40 to-slate-950"
    },
    {
      category: "Centros Logísticos",
      icon: <Truck className="w-6 h-6 text-cyan-400" />,
      tag: "Carport & Recarga",
      description: "Coberturas solares e eletropostos para frotas de distribuição.",
      bgGradient: "from-cyan-950/40 to-slate-950"
    },
    {
      category: "Agronegócio",
      icon: <Sprout className="w-6 h-6 text-green-400" />,
      tag: "Autonomia No Campo",
      description: "Soluções solares e armazenamento para irrigação e silagem.",
      bgGradient: "from-green-950/40 to-slate-950"
    },
    {
      category: "Shoppings & Varejo",
      icon: <ShoppingBag className="w-6 h-6 text-purple-400" />,
      tag: "Eficiência & Recarga EV",
      description: "Postos de carregamento e redução do custo de demanda energética.",
      bgGradient: "from-purple-950/40 to-slate-950"
    },
    {
      category: "Papel e Celulose",
      icon: <FileText className="w-6 h-6 text-blue-400" />,
      tag: "Demanda Industrial",
      description: "Subestações e adequações elétricas de alta complexidade técnica.",
      bgGradient: "from-blue-950/40 to-slate-950"
    }
  ];

  return (
    <section id="experiencia" className="py-24 bg-slate-900/60 text-white relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            Portfólio Institucional
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
            Experiência que gera confiança.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Cada projeto representa um compromisso com qualidade, segurança e desempenho. Nossa atuação contempla soluções para diversos segmentos da infraestrutura energética, desenvolvidas com alto padrão técnico e foco na excelência da execução.
          </p>
        </div>

        {/* Experience Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl bg-gradient-to-b ${exp.bgGradient} border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl hover:-translate-y-1`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {exp.icon}
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    {exp.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  {exp.category}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-6">
                  {exp.description}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 pt-4 border-t border-white/5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Padrão E Future de Entrega</span>
              </div>
            </div>
          ))}

          {/* Special Authority Box */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/20 via-cyan-500/20 to-slate-950 border border-emerald-500/30 flex flex-col justify-between text-left">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">
                Capacidade Técnica
              </span>
              <h3 className="font-display font-black text-2xl text-white mb-3">
                Do Pequeno ao Grande Porte
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Nossa experiência está presente em empreendimentos em todo o Brasil, assegurando soluções robustas para qualquer demanda energética.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Soluções Turnkey Integradas
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
