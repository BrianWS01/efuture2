import { MapPin, Layers, Users, Scale, Cpu, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function WhyChooseUs() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const pillars = [
    {
      icon: <MapPin className="w-8 h-8 text-emerald-500" />,
      iconBgLight: "bg-emerald-50 border-emerald-200",
      title: "Atendimento Nacional",
      description: "Executamos projetos com padrão de excelência em todas as regiões do Brasil."
    },
    {
      icon: <Layers className="w-8 h-8 text-cyan-500" />,
      iconBgLight: "bg-cyan-50 border-cyan-200",
      title: "Soluções Completas",
      description: "Um único responsável para planejar, fornecer, instalar e entregar sua solução totalmente em operação."
    },
    {
      icon: <Users className="w-8 h-8 text-purple-500" />,
      iconBgLight: "bg-purple-50 border-purple-200",
      title: "Equipe Especializada",
      description: "Corpo técnico e de engenharia altamente qualificado para desenvolver projetos de qualquer complexidade."
    },
    {
      icon: <Scale className="w-8 h-8 text-amber-500" />,
      iconBgLight: "bg-amber-50 border-amber-200",
      title: "Pequenos e Grandes Projetos",
      description: "Da residência às maiores operações industriais, entregamos soluções sob medida com máxima eficiência."
    },
    {
      icon: <Cpu className="w-8 h-8 text-blue-500" />,
      iconBgLight: "bg-blue-50 border-blue-200",
      title: "Tecnologia e Inovação",
      description: "Utilizamos equipamentos de última geração para máxima geração e performance energética."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
      iconBgLight: "bg-emerald-50 border-emerald-200",
      title: "Capacidade de Execução",
      description: "Estrutura robusta preparada para atender demandas corporativas com agilidade, segurança e garantia de prazo."
    }
  ];

  return (
    <section
      id="porque-efuture"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-slate-950 text-white border-b border-white/10'
          : 'bg-slate-100 text-slate-900 border-b border-slate-200'
      }`}
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 shadow-sm ${
            isDark
              ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-emerald-500/10'
              : 'bg-emerald-100 border border-emerald-300 text-emerald-800'
          }`}>
            Diferenciais de Autoridade
          </span>

          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] mb-6">
            <span className={isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-400 [text-shadow:_0_4px_12px_rgba(0,0,0,0.9),_0_10px_30px_rgba(16,185,129,0.4)]' : 'text-slate-900'}>
              Uma estrutura preparada para{' '}
            </span>
            <span className={isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-white' : 'text-emerald-600 font-black'}>
              qualquer desafio.
            </span>
          </h2>

          <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} text-base sm:text-lg leading-relaxed font-normal`}>
            Asseguramos responsabilidade integral do conceito à entrega. O cliente compra segurança, previsibilidade e resultados contínuos.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-3xl transition-all duration-300 flex flex-col items-start text-left group hover:-translate-y-1 ${
                isDark
                  ? 'bg-slate-900/60 border border-white/10 hover:border-emerald-500/30 hover:shadow-2xl'
                  : 'bg-white border border-slate-300/80 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl hover:border-emerald-500/60'
              }`}
            >
              <div className={`p-4 rounded-2xl border mb-6 group-hover:scale-110 transition-transform ${
                isDark ? 'bg-white/5 border-white/10' : pillar.iconBgLight
              }`}>
                {pillar.icon}
              </div>

              <h3 className={`font-display font-black text-2xl mb-3 transition-colors ${
                isDark ? 'text-white group-hover:text-emerald-400' : 'text-slate-900 group-hover:text-emerald-700'
              }`}>
                {pillar.title}
              </h3>

              <p className={`text-sm leading-relaxed font-normal ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
