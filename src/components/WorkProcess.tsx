import { Search, Lightbulb, Calendar, PackageCheck, Wrench, PlayCircle, ShieldCheck } from 'lucide-react';

export default function WorkProcess() {
  const steps = [
    {
      number: "01",
      icon: <Search className="w-6 h-6 text-emerald-400" />,
      title: "Entendemos sua necessidade",
      description: "Diagnóstico detalhado dos objetivos energéticos e operacionais do seu negócio ou residência."
    },
    {
      number: "02",
      icon: <Lightbulb className="w-6 h-6 text-cyan-400" />,
      title: "Desenvolvemos a solução ideal",
      description: "Projeto de engenharia customizado focado em máxima performance e melhor retorno financeiro."
    },
    {
      number: "03",
      icon: <Calendar className="w-6 h-6 text-amber-400" />,
      title: "Planejamos cada etapa do projeto",
      description: "Cronograma de execução transparente, gestão de suprimentos e aprovações regulatórias."
    },
    {
      number: "04",
      icon: <PackageCheck className="w-6 h-6 text-purple-400" />,
      title: "Fornecemos equipamentos e infraestrutura",
      description: "Tecnologia de ponta selecionada para máxima durabilidade e alto rendimento."
    },
    {
      number: "05",
      icon: <Wrench className="w-6 h-6 text-blue-400" />,
      title: "Executamos a instalação",
      description: "Instalação com alto padrão de qualidade e rigorosa observância às normas de segurança."
    },
    {
      number: "06",
      icon: <PlayCircle className="w-6 h-6 text-emerald-400" />,
      title: "Realizamos os testes e colocamos em operação",
      description: "Comissionamento técnico minucioso e partida oficial do sistema 100% operacional."
    },
    {
      number: "07",
      icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
      title: "Oferecemos suporte técnico contínuo",
      description: "Acompanhamento preventivo, assistência dedicada e tranquilidade a longo prazo."
    }
  ];

  return (
    <section id="como-trabalhamos" className="py-24 bg-slate-950 text-white relative overflow-hidden border-b border-white/10">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4">
            Metodologia E Future
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
            Um processo simples e eficiente.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Do primeiro contato até o acompanhamento pós-operação, garantimos um fluxo fluido, transparente e sem complicações.
          </p>
        </div>

        {/* 7 Steps Process Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl hover:-translate-y-1 ${
                idx === 6 ? 'md:col-span-2 lg:col-span-3 xl:col-span-2 bg-gradient-to-r from-emerald-950/40 to-slate-900/80 border-emerald-500/30' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display font-black text-2xl text-emerald-400 tracking-wider">
                    {step.number}
                  </span>
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {step.title}
                </h3>

                <p className="text-slate-400 text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Etapa {step.number} de 07
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
