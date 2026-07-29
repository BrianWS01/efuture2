import { MapPin, Layers, Users, Scale, Cpu, ShieldCheck } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: <MapPin className="w-8 h-8 text-emerald-400" />,
      title: "Atendimento Nacional",
      description: "Executamos projetos com padrão de excelência em todas as regiões do Brasil."
    },
    {
      icon: <Layers className="w-8 h-8 text-cyan-400" />,
      title: "Soluções Completas",
      description: "Um único responsável para planejar, fornecer, instalar e entregar sua solução totalmente em operação."
    },
    {
      icon: <Users className="w-8 h-8 text-purple-400" />,
      title: "Equipe Especializada",
      description: "Corpo técnico e de engenharia altamente qualificado para desenvolver projetos de qualquer complexidade."
    },
    {
      icon: <Scale className="w-8 h-8 text-amber-400" />,
      title: "Pequenos e Grandes Projetos",
      description: "Da residência às maiores operações industriais, entregamos soluções sob medida com máxima eficiência."
    },
    {
      icon: <Cpu className="w-8 h-8 text-blue-400" />,
      title: "Tecnologia e Inovação",
      description: "Utilizamos equipamentos de última geração para máxima geração e performance energética."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />,
      title: "Capacidade de Execução",
      description: "Estrutura robusta preparada para atender demandas corporativas com agilidade, segurança e garantia de prazo."
    }
  ];

  return (
    <section id="porque-efuture" className="py-24 bg-slate-950 text-white relative overflow-hidden border-b border-white/10">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            Diferenciais de Autoridade
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
            Uma estrutura preparada para qualquer desafio.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Asseguramos responsabilidade integral do conceito à entrega. O cliente compra segurança, previsibilidade e resultados contínuos.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-emerald-500/30 transition-all duration-300 flex flex-col items-start text-left group hover:shadow-2xl"
            >
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-emerald-400 transition-colors">
                {pillar.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
