import { Factory, Check, ArrowLeft, ArrowRight, Compass, Sparkles, Award } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface DedicatedPageProps {
  onBack: () => void;
  onContactClick: () => void;
}

export default function MercadoLivrePage({ onBack, onContactClick }: DedicatedPageProps) {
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
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Back Button */}
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition-all mb-10 group cursor-pointer ${
            isDark
              ? 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40'
              : 'bg-white border-slate-300 text-slate-700 hover:text-slate-900 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Voltar ao Início</span>
        </button>

        {/* Hero Section */}
        <div className="mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 ${
            isDark ? 'bg-blue-500/10 border border-blue-500/30 text-blue-400' : 'bg-blue-100 border border-blue-300 text-blue-900'
          }`}>
            <Factory className="w-4 h-4" />
            <span>Gestão Estratégica em Energia (ACL)</span>
          </div>

          <h1 className={`font-display font-black text-4xl sm:text-6xl tracking-tight leading-[1.1] mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Mercado Livre de Energia
          </h1>

          <p className={`font-display font-bold text-xl sm:text-2xl mb-6 leading-snug ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
            Reduza seus custos com energia comprando diretamente do mercado.
          </p>

          <p className={`text-base sm:text-lg leading-relaxed mb-6 max-w-3xl font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            A E Future auxilia empresas na migração para o Mercado Livre de Energia, realizando toda a análise técnica, regulatória e econômica para identificar a viabilidade do projeto e encontrar as melhores oportunidades de contratação.
          </p>

          <p className={`text-sm sm:text-base leading-relaxed mb-8 max-w-3xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Nossa equipe acompanha todo o processo, desde o estudo inicial até a operação, simplificando a migração e permitindo que sua empresa tenha maior liberdade na contratação de energia.
          </p>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-blue-400 hover:bg-blue-300 shadow-[0_0_25px_rgba(96,165,250,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicite uma análise de viabilidade</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <hr className={`${isDark ? 'border-white/10' : 'border-slate-300'} mb-16`} />

        {/* Section: Tudo começa com uma análise do seu consumo */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Tudo começa com uma análise do seu consumo.
          </h2>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nem toda empresa possui o mesmo perfil energético. Antes de recomendar qualquer migração, realizamos uma avaliação completa para identificar se o Mercado Livre realmente oferece vantagens para sua operação.
          </p>
          <p className={`text-xs uppercase tracking-widest font-extrabold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Durante essa análise avaliamos:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Histórico de consumo',
              'Demanda contratada',
              'Perfil de utilização da energia',
              'Modalidade tarifária',
              'Grupo tarifário',
              'Unidade consumidora',
              'Objetivos financeiros da empresa',
              'Possibilidades de economia',
              'Viabilidade técnica e regulatória',
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Como funciona o Mercado Livre de Energia? */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Como funciona o Mercado Livre de Energia?
          </h2>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Diferente do mercado tradicional, no Mercado Livre sua empresa pode escolher de quem comprar energia, negociar condições comerciais e buscar contratos mais adequados ao seu perfil de consumo.
          </p>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Isso proporciona maior previsibilidade, flexibilidade e oportunidades de redução dos custos com energia. Nossa equipe acompanha todas as etapas para que sua empresa realize essa migração com segurança.
          </p>
        </div>

        {/* Section: O que a E Future faz por você */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            O que a E Future faz por você
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nossa atuação vai muito além da contratação de energia. Realizamos todo o acompanhamento necessário para que sua empresa tenha tranquilidade durante o processo.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              'Estudo de viabilidade',
              'Diagnóstico energético',
              'Análise regulatória',
              'Apoio na migração',
              'Intermediação junto aos agentes',
              'Estratégias de contratação',
              'Gestão do fornecimento',
              'Acompanhamento contínuo',
              'Suporte técnico e comercial',
            ].map((serv, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{serv}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Para quem o Mercado Livre é indicado? */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Para quem o Mercado Livre é indicado?
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Atendemos empresas de diferentes segmentos que desejam reduzir custos e aumentar o controle sobre seus contratos de energia:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              'Indústrias',
              'Empresas',
              'Agronegócio',
              'Centros Logísticos',
              'Shopping Centers',
              'Hospitais',
              'Redes de Varejo',
              'Condomínios',
            ].map((seg, idx) => (
              <div key={idx} className={`p-4 rounded-2xl border font-bold text-center text-xs sm:text-sm ${
                isDark ? 'bg-slate-900/60 border-white/10 text-slate-200' : 'bg-white border-slate-300/80 text-slate-900 shadow-sm'
              }`}>
                {seg}
              </div>
            ))}
          </div>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Cada projeto é avaliado individualmente para identificar a melhor estratégia de contratação.
          </p>
        </div>

        {/* Section: Integre o Mercado Livre a outras soluções */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Integre o Mercado Livre a outras soluções
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            O Mercado Livre pode ser ainda mais eficiente quando integrado a outras soluções energéticas. A E Future desenvolve projetos combinando:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              'Energia Solar',
              'Sistemas BESS',
              'Mobilidade Elétrica',
              'Carregadores EV',
              'Engenharia Elétrica',
            ].map((item, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border text-xs font-bold text-center ${
                isDark ? 'bg-slate-950 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                ✓ {item}
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Section: Consultoria Estratégica & Key Quote */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-12 relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-emerald-500/30'
            : 'bg-gradient-to-r from-emerald-50 via-white to-emerald-50 border-emerald-300 text-slate-900 shadow-xl'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2.5 rounded-xl ${isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-200 text-emerald-800'}`}>
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-500 block">
                Consultoria Estratégica em Energia
              </span>
              <h2 className={`font-display font-black text-2xl sm:text-4xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Qual é a melhor estratégia para reduzir sua conta de energia?
              </h2>
            </div>
          </div>

          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nem sempre a resposta será o Mercado Livre. Dependendo do perfil de consumo da empresa, a solução mais eficiente pode ser:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            <div className={`p-4 rounded-xl border text-xs font-semibold ${isDark ? 'bg-slate-900/80 border-white/10 text-slate-200' : 'bg-white border-slate-200 text-slate-800'}`}>
              ⚡ Energia Solar Fotovoltaica
            </div>
            <div className={`p-4 rounded-xl border text-xs font-semibold ${isDark ? 'bg-slate-900/80 border-white/10 text-slate-200' : 'bg-white border-slate-200 text-slate-800'}`}>
              ⚡ Mercado Livre de Energia (ACL)
            </div>
            <div className={`p-4 rounded-xl border text-xs font-semibold ${isDark ? 'bg-slate-900/80 border-white/10 text-slate-200' : 'bg-white border-slate-200 text-slate-800'}`}>
              ⚡ Sistemas de Armazenamento (BESS)
            </div>
            <div className={`p-4 rounded-xl border text-xs font-semibold ${isDark ? 'bg-slate-900/80 border-white/10 text-slate-200' : 'bg-white border-slate-200 text-slate-800'}`}>
              ⚡ Uma combinação otimizada entre essas tecnologias
            </div>
          </div>

          {/* Core Quote Box */}
          <div className={`p-6 sm:p-8 rounded-2xl border text-center shadow-lg relative ${
            isDark ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' : 'bg-emerald-100 border-emerald-300 text-emerald-950'
          }`}>
            <Award className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <p className="font-display font-black text-lg sm:text-2xl leading-snug">
              "Nosso compromisso não é vender um serviço específico. É desenvolver a melhor estratégia energética para cada cliente."
            </p>
          </div>
        </div>

        {/* Section: Vamos analisar sua empresa? */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-12 ${
          isDark ? 'bg-slate-900/70 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Vamos analisar sua empresa?
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Cada operação possui um perfil energético diferente. Nossa equipe está preparada para avaliar sua situação atual, identificar oportunidades de economia e desenvolver a melhor estratégia para a contratação de energia.
          </p>

          <div className={`p-6 rounded-2xl border text-sm font-bold leading-relaxed mb-8 ${
            isDark ? 'bg-blue-500/10 border-blue-500/20 text-blue-300' : 'bg-blue-50 border-blue-300 text-blue-900'
          }`}>
            Solicite uma análise de viabilidade e descubra se o Mercado Livre de Energia é a melhor opção para sua empresa.
          </div>
          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-blue-400 hover:bg-blue-300 shadow-[0_0_25px_rgba(96,165,250,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicitar Análise de Viabilidade</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Strategic UX Objective Selector */}
        <div className={`rounded-3xl border p-8 sm:p-12 text-center shadow-2xl ${
          isDark
            ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-blue-500/30'
            : 'bg-gradient-to-b from-white to-slate-50 border-slate-300/80 shadow-xl'
        }`}>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 ${
            isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-900'
          }`}>
            <Sparkles className="w-4 h-4" />
            <span>Qual é o seu objetivo?</span>
          </div>

          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Qual é o seu objetivo?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <button
              onClick={() => handleObjectiveClick('Quero saber se posso migrar para o Mercado Livre')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-blue-500/20 hover:border-blue-400 hover:bg-blue-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-blue-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Elegibilidade</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-blue-300' : 'text-slate-900 group-hover:text-blue-700'}`}>
                Quero saber se posso migrar para o Mercado Livre
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-blue-400' : 'text-slate-600 group-hover:text-blue-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero reduzir meus custos com energia')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-emerald-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Redução de Custos</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-emerald-300' : 'text-slate-900 group-hover:text-emerald-700'}`}>
                Quero reduzir meus custos com energia
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-emerald-400' : 'text-slate-600 group-hover:text-emerald-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero entender como funciona a migração')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-cyan-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-cyan-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">Entender o Processo</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-900 group-hover:text-cyan-700'}`}>
                Quero entender como funciona a migração
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-cyan-400' : 'text-slate-600 group-hover:text-cyan-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero uma análise da minha unidade consumidora')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-amber-500/20 hover:border-amber-400 hover:bg-amber-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-amber-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Análise de UC</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-amber-300' : 'text-slate-900 group-hover:text-amber-700'}`}>
                Quero uma análise da minha unidade consumidora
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
