import { Home, Building2, Factory, Stethoscope, Sprout, Building, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Segments() {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const segmentsList = [
    {
      icon: <Home className="w-7 h-7 text-emerald-400" />,
      title: "Residências",
      description: "Soluções de alta eficiência para residências e projetos de alto padrão, combinando estética e máxima economia."
    },
    {
      icon: <Building2 className="w-7 h-7 text-cyan-400" />,
      title: "Empresas",
      description: "Redução drástica dos custos operacionais fixos com energia para escritórios, lojas e redes de varejo."
    },
    {
      icon: <Factory className="w-7 h-7 text-amber-400" />,
      title: "Indústrias",
      description: "Sistemas robustos de alta potência, subestações e baterias para operações que necessitam de estabilidade contínua."
    },
    {
      icon: <Stethoscope className="w-7 h-7 text-rose-400" />,
      title: "Hospitais",
      description: "Segurança total e garantia de suprimento ininterrupto de energia para clínicas e centros médico-hospitalares."
    },
    {
      icon: <Sprout className="w-7 h-7 text-green-400" />,
      title: "Agronegócio",
      description: "Infraestrutura energética confiável para irrigação, secadores, confinamento e armazenagem no campo."
    },
    {
      icon: <Building className="w-7 h-7 text-purple-400" />,
      title: "Condomínios",
      description: "Geração distribuída para áreas comuns e infraestrutura completa para recarga de veículos elétricos."
    },
    {
      icon: <Truck className="w-7 h-7 text-blue-400" />,
      title: "Centros Logísticos",
      description: "Carports solares em grandes estacionamentos, BESS e pontos de recarga para frotas de distribuição."
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-yellow-400" />,
      title: "Infraestrutura",
      description: "Projetos especiais de grande escala, microgrids e engenharia de alta complexidade em todo o Brasil."
    }
  ];

  return (
    <section id="segmentos" className="py-24 bg-slate-900/50 text-white relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4">
            Segmentos Atendidos
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
            Atendemos projetos de todos os portes e segmentos.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Independentemente da complexidade, desenvolvemos soluções personalizadas para atender às necessidades de cada cliente, sempre com foco em desempenho, segurança e eficiência.
          </p>
        </div>

        {/* 8 Segments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {segmentsList.map((seg, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-2xl bg-slate-950/70 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1"
            >
              <div>
                <div className="p-3.5 rounded-xl bg-white/5 w-fit border border-white/10 mb-5 group-hover:scale-110 transition-transform">
                  {seg.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
                  {seg.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  {seg.description}
                </p>
              </div>

              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors cursor-pointer pt-3 border-t border-white/5"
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
