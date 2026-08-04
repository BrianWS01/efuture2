import { BatteryCharging, ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface DedicatedPageProps {
  onBack: () => void;
  onContactClick: () => void;
}

export default function BessPage({ onBack, onContactClick }: DedicatedPageProps) {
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
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Back Button */}
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition-all mb-10 group cursor-pointer ${
            isDark
              ? 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40'
              : 'bg-white border-slate-300 text-slate-700 hover:text-slate-900 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Voltar ao Início</span>
        </button>

        {/* Hero Section */}
        <div className="mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 ${
            isDark ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400' : 'bg-cyan-100 border border-cyan-300 text-cyan-900'
          }`}>
            <BatteryCharging className="w-4 h-4" />
            <span>Engenharia BESS</span>
          </div>

          <h1 className={`font-display font-black text-4xl sm:text-6xl tracking-tight leading-[1.1] mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Armazenamento de Energia (BESS)
          </h1>

          <p className={`font-display font-bold text-xl sm:text-2xl mb-6 leading-snug ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>
            A solução certa começa com a análise certa.
          </p>

          <p className={`text-base sm:text-lg leading-relaxed mb-8 max-w-3xl font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Cada operação possui características próprias de consumo, demanda, autonomia e disponibilidade energética. Antes de especificar qualquer sistema de armazenamento, realizamos uma avaliação técnica para identificar a solução mais eficiente e economicamente viável para cada aplicação.
          </p>

          <p className={`text-sm sm:text-base leading-relaxed mb-8 max-w-3xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Na E Future, cada projeto é desenvolvido com base em dados reais da operação, garantindo segurança, desempenho e retorno sobre o investimento.
          </p>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicite uma análise técnica</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <hr className={`${isDark ? 'border-white/10' : 'border-slate-300'} mb-16`} />

        {/* Section: O que avaliamos */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            O que avaliamos
          </h2>
          <p className={`text-sm sm:text-base mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Antes de qualquer especificação, nossa equipe analisa:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Perfil de consumo',
              'Demanda elétrica',
              'Horários de maior utilização',
              'Cargas críticas',
              'Sistema fotovoltaico existente',
              'Geradores e outras fontes de energia',
              'Objetivos operacionais e financeiros',
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Soluções BESS para diferentes aplicações */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Soluções BESS para diferentes aplicações
          </h2>
          <p className={`text-sm sm:text-base mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Os sistemas de armazenamento podem ser utilizados para:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Redução de demanda (Peak Shaving)',
              'Backup de cargas críticas',
              'Armazenamento da energia solar',
              'Operação em horário de ponta',
              'Integração com geradores',
              'Mercado Livre de Energia',
              'Infraestrutura para mobilidade elétrica',
              'Operações Off-Grid e Microgrids',
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-cyan-500/20' : 'bg-white border-slate-300/80 shadow-sm'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Onde aplicamos */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Onde aplicamos
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              'Indústrias',
              'Agronegócio',
              'Hospitais',
              'Data Centers',
              'Condomínios',
              'Centros Logísticos',
              'Grandes Comércios',
              'Estações de Recarga',
            ].map((app, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border text-center font-bold text-sm transition-colors ${
                  isDark
                    ? 'bg-slate-900/60 border-white/10 text-slate-200 hover:border-cyan-500/40'
                    : 'bg-white border-slate-300/80 text-slate-900 shadow-sm hover:border-cyan-500'
                }`}
              >
                {app}
              </div>
            ))}
          </div>
        </div>

        {/* Section: Nossa entrega */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Nossa entrega
          </h2>
          <p className={`text-sm sm:text-base mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Acompanhamos todas as etapas do projeto:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Estudo de viabilidade',
              'Engenharia e dimensionamento',
              'Especificação dos equipamentos',
              'Fornecimento',
              'Instalação',
              'Comissionamento',
              'Monitoramento e suporte',
            ].map((step, idx) => (
              <div key={idx} className={`p-5 rounded-2xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
              }`}>
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 flex-shrink-0" />
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Vamos analisar seu projeto? */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-12 ${
          isDark ? 'bg-slate-900/70 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Vamos analisar seu projeto?
          </h2>
          
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nem toda operação precisa de um sistema BESS, e nem todo sistema BESS será igual. Nossa equipe identifica a melhor estratégia para reduzir custos, aumentar a confiabilidade da operação e definir a tecnologia mais adequada para sua necessidade.
          </p>

          <div className={`p-6 rounded-2xl border text-sm font-bold leading-relaxed mb-8 ${
            isDark ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-300' : 'bg-cyan-50 border-cyan-300 text-cyan-900'
          }`}>
            Solicite uma análise técnica e descubra a solução ideal para sua operação.
          </div>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicitar Análise Técnica BESS</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Strategic UX Objective Selector */}
        <div className={`rounded-3xl border p-8 sm:p-12 text-center shadow-2xl ${
          isDark
            ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-cyan-500/30'
            : 'bg-gradient-to-b from-white to-slate-50 border-slate-300/80 shadow-xl'
        }`}>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 ${
            isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-800'
          }`}>
            <Sparkles className="w-4 h-4" />
            <span>Análise Personalizada</span>
          </div>

          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Qual é o seu objetivo?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <button
              onClick={() => handleObjectiveClick('Quero reduzir demanda de pico (Peak Shaving)')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-cyan-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 rounded-full bg-cyan-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">Peak Shaving</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-900 group-hover:text-cyan-700'}`}>
                Quero reduzir demanda de pico (Peak Shaving)
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-cyan-400' : 'text-slate-600 group-hover:text-cyan-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero backup ininterrupto para cargas críticas')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-emerald-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Backup Crítico</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-emerald-300' : 'text-slate-900 group-hover:text-emerald-700'}`}>
                Quero backup ininterrupto para cargas críticas
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-emerald-400' : 'text-slate-600 group-hover:text-emerald-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero armazenar energia solar fotovoltaica')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-amber-500/20 hover:border-amber-400 hover:bg-amber-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-amber-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Armazenar Solar</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-amber-300' : 'text-slate-900 group-hover:text-amber-700'}`}>
                Quero armazenar energia solar fotovoltaica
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
