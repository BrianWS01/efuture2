import { Sun, Check, ArrowLeft, ArrowRight, Sparkles, Compass } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface DedicatedPageProps {
  onBack: () => void;
  onContactClick: () => void;
}

export default function EnergiaSolarPage({ onBack, onContactClick }: DedicatedPageProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleObjectiveClick = (_objectiveText: string) => {
    onContactClick();
  };

  return (
    <div className={`min-h-screen pt-28 pb-20 relative overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'
    }`}>
      {/* Background Glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Back Button */}
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition-all mb-10 group cursor-pointer ${
            isDark
              ? 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white hover:border-amber-500/40'
              : 'bg-white border-slate-300 text-slate-700 hover:text-slate-900 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Voltar ao Início</span>
        </button>

        {/* Hero Section */}
        <div className="mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 ${
            isDark ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400' : 'bg-amber-100 border border-amber-300 text-amber-900'
          }`}>
            <Sun className="w-4 h-4" />
            <span>Energia Solar Fotovoltaica</span>
          </div>

          <h1 className={`font-display font-black text-4xl sm:text-6xl tracking-tight leading-[1.1] mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Energia Solar
          </h1>

          <p className={`font-display font-bold text-xl sm:text-2xl mb-6 leading-snug ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>
            Produza sua própria energia e reduza seus custos por décadas.
          </p>

          <p className={`text-base sm:text-lg leading-relaxed mb-8 max-w-3xl font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Projetamos e instalamos sistemas fotovoltaicos completos para residências, empresas, propriedades rurais e indústrias, utilizando equipamentos de alta performance e engenharia especializada para entregar máxima eficiência e retorno sobre o investimento.
          </p>

          {/* Benefícios Checklist */}
          <div className={`p-6 sm:p-8 rounded-2xl border backdrop-blur-md mb-8 ${
            isDark ? 'bg-slate-900/70 border-amber-500/20' : 'bg-white border-slate-300/80 shadow-md'
          }`}>
            <h3 className={`text-xs font-extrabold uppercase tracking-widest mb-6 ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>Benefícios</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Redução significativa da conta de energia',
                'Proteção contra aumentos tarifários',
                'Valorização do imóvel',
                'Retorno financeiro de longo prazo',
                'Energia limpa e sustentável',
                'Projeto, instalação e homologação completos',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700'}`}>
                    <Check className="w-4 h-4" />
                  </div>
                  <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className={`${isDark ? 'border-white/10' : 'border-slate-300'} mb-16`} />

        {/* Section: Solução Ideal */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Cada cliente possui uma solução ideal.
          </h2>
          <div className={`p-8 rounded-3xl border leading-relaxed space-y-4 ${
            isDark ? 'bg-slate-900/50 border-white/10 text-slate-300' : 'bg-white border-slate-300/80 text-slate-700 shadow-md'
          }`}>
            <p>
              Nem sempre comprar um sistema fotovoltaico é a melhor alternativa.
            </p>
            <p>
              Dependendo do seu perfil, pode ser mais vantajoso investir em um sistema próprio, participar de um modelo de investimento em energia ou combinar outras soluções, como armazenamento em baterias (BESS) e Mercado Livre de Energia.
            </p>
            <p className={`${isDark ? 'text-emerald-400' : 'text-emerald-700'} font-bold pt-2`}>
              Nossa equipe analisa cada projeto para identificar a opção com o melhor retorno técnico e financeiro.
            </p>
          </div>
        </div>

        {/* Section: O que entregamos */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            O que entregamos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Projeto fotovoltaico personalizado',
              'Dimensionamento técnico',
              'Instalação completa',
              'Homologação junto à concessionária',
              'Monitoramento do sistema',
              'Suporte especializado',
              'Manutenção e expansão futura',
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all flex items-center gap-3 ${
                  isDark ? 'bg-slate-900/60 border-white/10 hover:border-amber-500/30' : 'bg-white border-slate-300/80 shadow-sm hover:border-amber-500/50'
                }`}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 flex-shrink-0" />
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Não sabe qual solução escolher */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-12 ${
          isDark ? 'bg-slate-900/70 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
            isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-800'
          }`}>
            <Compass className="w-4 h-4" />
            <span>Orientação Especializada</span>
          </div>

          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Não sabe qual solução escolher?
          </h2>
          <p className={`${isDark ? 'text-emerald-400' : 'text-emerald-700'} font-bold text-lg mb-6`}>Nós ajudamos você.</p>
          
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Realizamos uma análise completa do seu consumo e apresentamos a alternativa mais vantajosa para o seu perfil. Seja um sistema fotovoltaico tradicional, um modelo de investimento em energia ou uma solução integrada, nosso compromisso é encontrar a melhor estratégia para reduzir seus custos e maximizar seus resultados.
          </p>

          <div className={`p-6 rounded-2xl border text-sm font-bold leading-relaxed mb-8 ${
            isDark ? 'bg-amber-500/10 border-amber-500/20 text-amber-300' : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}>
            Solicite uma análise personalizada e descubra qual solução oferece o maior retorno para o seu projeto.
          </div>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicitar Análise Personalizada</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Strategic UX Objective Selector */}
        <div className={`rounded-3xl border p-8 sm:p-12 text-center shadow-2xl ${
          isDark
            ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-emerald-500/30'
            : 'bg-gradient-to-b from-white to-slate-50 border-slate-300/80 shadow-xl'
        }`}>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 ${
            isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-800'
          }`}>
            <Sparkles className="w-4 h-4" />
            <span>Engenharia sob medida</span>
          </div>

          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Qual é o seu objetivo?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <button
              onClick={() => handleObjectiveClick('Quero instalar um sistema de energia solar')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-emerald-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Instalação Solar</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-emerald-300' : 'text-slate-900 group-hover:text-emerald-700'}`}>
                Quero instalar um sistema de energia solar
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-emerald-400' : 'text-slate-600 group-hover:text-emerald-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero conhecer modelos de investimento em energia')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-cyan-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 rounded-full bg-cyan-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">Investimento</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-900 group-hover:text-cyan-700'}`}>
                Quero conhecer modelos de investimento em energia
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-cyan-400' : 'text-slate-600 group-hover:text-cyan-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero descobrir qual solução é ideal para mim')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-amber-500/20 hover:border-amber-400 hover:bg-amber-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-amber-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Consultoria</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-amber-300' : 'text-slate-900 group-hover:text-amber-700'}`}>
                Quero descobrir qual solução é ideal para mim
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-amber-400' : 'text-slate-600 group-hover:text-amber-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
