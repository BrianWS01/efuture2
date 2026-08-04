import { Globe, MapPin, ArrowLeft, ArrowRight, Truck, Users, Wrench } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface DedicatedPageProps {
  onBack: () => void;
  onContactClick: () => void;
}

export default function AtendimentoNacionalPage({ onBack, onContactClick }: DedicatedPageProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const regions = [
    { name: 'Região Sudeste', desc: 'São Paulo, Rio de Janeiro, Minas Gerais e Espírito Santo', active: 'Operação Completa & Hub Central' },
    { name: 'Região Sul', desc: 'Paraná, Santa Catarina e Rio Grande do Sul', active: 'Projetos Industriais & Usinas' },
    { name: 'Região Centro-Oeste', desc: 'Distrito Federal, Goiás, Mato Grosso e Mato Grosso do Sul', active: 'Agronegócio & Geração Distribuída' },
    { name: 'Região Nordeste', desc: 'Bahia, Pernambuco, Ceará e demais estados', active: 'Projetos Fotovoltaicos & BESS' },
    { name: 'Região Norte', desc: 'Amazonas, Pará e demais estados', active: 'Sistemas Híbridos & Isolados' },
  ];

  return (
    <div className={`min-h-screen pt-28 pb-20 relative overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'
    }`}>
      {/* Background Glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Back Button */}
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition-all mb-8 group cursor-pointer ${
            isDark
              ? 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white hover:border-purple-500/40'
              : 'bg-white border-slate-300 text-slate-700 hover:text-slate-900 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Voltar ao Início</span>
        </button>

        {/* Hero Banner for Page */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6 ${
              isDark ? 'bg-purple-500/10 border border-purple-500/30 text-purple-400' : 'bg-purple-100 border border-purple-300 text-purple-900'
            }`}>
              <Globe className="w-4 h-4" />
              <span>Cobertura Técnica em Todo o Território Nacional</span>
            </div>

            <h1 className={`font-display font-black text-4xl sm:text-6xl tracking-tight leading-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Capacidade de Execução em Todo o Brasil.
            </h1>

            <p className={`text-lg sm:text-xl leading-relaxed mb-8 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Com logística estruturada, corpo técnico especializado e conformidade rigorosa com normas regulamentatórias locais, a E Future entrega projetos de infraestrutura energética em qualquer estado brasileiro.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onContactClick}
                className="px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-950 bg-purple-400 hover:bg-purple-300 shadow-[0_0_25px_rgba(192,132,252,0.4)] transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Consultar Atendimento para Sua Região</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className={`relative rounded-3xl overflow-hidden border p-6 shadow-2xl ${
              isDark ? 'bg-slate-900/60 border-purple-500/20' : 'bg-white border-purple-300/80'
            }`}>
              <div className={`flex items-center justify-center p-8 rounded-2xl border mb-4 ${
                isDark ? 'bg-purple-950/30 border-purple-500/20' : 'bg-purple-50 border-purple-200'
              }`}>
                <MapPin className={`w-16 h-16 animate-bounce ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
              </div>
              <h3 className={`font-display font-black text-xl mb-2 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Presença em 100% dos Estados
              </h3>
              <p className={`text-xs text-center leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Logística ágil, homologação junto a todas as distribuidoras e concessionárias de energia do país.
              </p>
            </div>
          </div>
        </div>

        {/* Regions Grid */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Atuação por Regiões
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regions.map((reg, idx) => (
              <div key={idx} className={`p-8 rounded-2xl border transition-all ${
                isDark ? 'bg-slate-900/50 border-white/10 hover:border-purple-500/30' : 'bg-white border-slate-300/80 hover:border-purple-500 shadow-sm'
              }`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' : 'bg-purple-50 border-purple-200 text-purple-700'}`}>
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className={`text-lg font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{reg.name}</h3>
                </div>
                <p className={`text-sm mb-4 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{reg.desc}</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                  isDark ? 'bg-purple-500/10 text-purple-300' : 'bg-purple-100 text-purple-900'
                }`}>
                  {reg.active}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className={`p-8 rounded-2xl border transition-all ${
            isDark ? 'bg-slate-900/50 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
          }`}>
            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 ${
              isDark ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' : 'bg-purple-50 border-purple-200 text-purple-700'
            }`}>
              <Truck className="w-6 h-6" />
            </div>
            <h3 className={`text-xl font-black mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Logística Integrada</h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
              Cadeia de suprimentos e transporte seguro de equipamentos sensíveis (painéis, inversores, transformadores e baterias).
            </p>
          </div>

          <div className={`p-8 rounded-2xl border transition-all ${
            isDark ? 'bg-slate-900/50 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
          }`}>
            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 ${
              isDark ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' : 'bg-purple-50 border-purple-200 text-purple-700'
            }`}>
              <Users className="w-6 h-6" />
            </div>
            <h3 className={`text-xl font-black mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Engenheiros Credenciados</h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
              Equipe multidisciplinar com registro ativo no CREA em todas as regiões do Brasil para emissão de ARTs e homologações rápidas.
            </p>
          </div>

          <div className={`p-8 rounded-2xl border transition-all ${
            isDark ? 'bg-slate-900/50 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
          }`}>
            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 ${
              isDark ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' : 'bg-purple-50 border-purple-200 text-purple-700'
            }`}>
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className={`text-xl font-black mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Suporte &amp; O&amp;M Local</h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
              Equipes de operação e manutenção descentralizadas para atendimento ágil e preventivo em caso de intercorrências.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`rounded-3xl border p-8 sm:p-12 text-center shadow-2xl ${
          isDark
            ? 'bg-gradient-to-r from-purple-500/20 via-emerald-500/10 to-slate-900 border-purple-500/30'
            : 'bg-gradient-to-r from-purple-50 via-slate-50 to-emerald-50 border-purple-300/80 shadow-xl'
        }`}>
          <h2 className={`font-display font-black text-3xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Tenha a melhor engenharia energética em qualquer localidade
          </h2>
          <p className={`text-base max-w-2xl mx-auto mb-8 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Possui unidades em múltiplos estados ou um projeto em região remota? Fale conosco agora mesmo.
          </p>
          <button
            onClick={onContactClick}
            className="px-10 py-5 rounded-2xl text-base font-black text-slate-950 bg-purple-400 hover:bg-purple-300 shadow-[0_0_30px_rgba(192,132,252,0.4)] transition-all cursor-pointer inline-flex items-center gap-3"
          >
            <span>Iniciar Projeto Nacional</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
