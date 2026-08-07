import { Car, ArrowLeft, ArrowRight, Check, Sparkles, Wrench, Cpu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface DedicatedPageProps {
  onBack: () => void;
  onContactClick: () => void;
  onNavigatePage?: (pageId: string) => void;
}

export default function MobilidadeEletricaPage({ onBack, onContactClick, onNavigatePage }: DedicatedPageProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleObjectiveClick = (_objectiveText: string) => {
    onContactClick();
  };

  const handleGoToCarregadores = () => {
    if (onNavigatePage) {
      onNavigatePage('carregadores-ev');
    } else {
      onContactClick();
    }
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
            <Car className="w-4 h-4" />
            <span>Infraestrutura Energética para EV</span>
          </div>

          <h1 className={`font-display font-black text-4xl sm:text-6xl tracking-tight leading-[1.1] mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Infraestrutura para Mobilidade Elétrica
          </h1>

          <p className={`font-display font-bold text-xl sm:text-2xl mb-6 leading-snug ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>
            Soluções completas para infraestrutura de recarga de veículos elétricos.
          </p>

          <p className={`text-base sm:text-lg leading-relaxed mb-6 max-w-3xl font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            A E Future desenvolve e executa projetos completos de mobilidade elétrica, desde a análise técnica inicial até a entrega da infraestrutura pronta para utilização.
          </p>

          <p className={`text-sm sm:text-base leading-relaxed mb-8 max-w-3xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Atendemos projetos residenciais, comerciais, industriais, condomínios, empresas e eletropostos, sempre dimensionando a solução conforme a necessidade de cada operação.
          </p>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicite uma análise técnica e descubra a melhor solução</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <hr className={`${isDark ? 'border-white/10' : 'border-slate-300'} mb-16`} />

        {/* Section: Tudo começa com uma análise técnica */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Tudo começa com uma análise técnica.
          </h2>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Cada projeto possui características diferentes. Antes de definir qualquer equipamento ou infraestrutura, nossa equipe realiza uma avaliação para entender as necessidades da instalação e garantir que o sistema seja seguro, eficiente e preparado para futuras ampliações.
          </p>
          <p className={`font-bold text-sm mb-8 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            A análise pode ser realizada por reunião online ou visita técnica, conforme a complexidade do projeto.
          </p>
          <p className={`text-xs uppercase tracking-widest font-extrabold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Durante essa etapa avaliamos:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Tipo da instalação (residencial, comercial ou industrial)',
              'Obra nova ou instalação existente',
              'Disponibilidade do ponto de energia',
              'Capacidade da entrada elétrica',
              'Demanda disponível',
              'Necessidade de aumento de carga junto à concessionária',
              'Cabine primária e infraestrutura existente',
              'Quantidade de carregadores',
              'Potência necessária',
              'Fluxo previsto de utilização',
              'Possibilidade de expansão futura',
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Projeto completo, do início ao funcionamento */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Projeto completo, do início ao funcionamento.
          </h2>
          <p className={`text-sm sm:text-base mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            A E Future acompanha todas as etapas para que o cliente receba uma solução pronta para operar. Nossa equipe pode realizar:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Projeto elétrico',
              'Dimensionamento da infraestrutura',
              'Adequações elétricas',
              'Ampliação da entrada de energia',
              'Solicitação de novas ligações junto à concessionária',
              'Adequação de cabine primária',
              'Instalação de eletrocalhas, eletrodutos e cabeamento',
              'Bases e infraestrutura civil',
              'Instalação dos carregadores',
              'Configuração e comissionamento',
              'Testes operacionais',
              'Acabamento final da instalação',
            ].map((step, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-amber-500/20' : 'bg-white border-slate-300/80 shadow-sm'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Estações de recarga para uso próprio ou comercial */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Estações de recarga para uso próprio ou comercial
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Desenvolvemos projetos tanto para empresas que desejam disponibilizar carregadores aos seus clientes e colaboradores quanto para investidores interessados em operar estações de recarga abertas ao público.
          </p>
          <p className={`text-xs uppercase tracking-widest font-extrabold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Cada projeto é desenvolvido considerando:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {[
              'Perfil da operação',
              'Quantidade de veículos',
              'Tempo médio de permanência',
              'Potência necessária',
              'Capacidade da infraestrutura elétrica',
              'Possibilidade de expansão',
              'Modelo de operação da estação',
            ].map((item, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                isDark ? 'bg-slate-950 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                <Check className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className={`text-xs font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            Nosso objetivo é entregar uma infraestrutura preparada para crescer junto com a demanda.
          </p>
        </div>

        {/* Section: Gestão inteligente da operação */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-700'}`}>
              <Cpu className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl sm:text-3xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Gestão inteligente da operação
            </h2>
          </div>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Além da infraestrutura física, também avaliamos soluções para gerenciamento da operação de recarga. Conforme a necessidade do projeto, é possível integrar recursos como:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'Controle de acesso por usuários',
              'Monitoramento remoto',
              'Gestão de múltiplos carregadores',
              'Controle de consumo',
              'Cobrança pela recarga',
              'Relatórios de utilização',
              'Balanceamento inteligente de carga (Load Balance)',
              'Integração com plataformas de gestão',
            ].map((rec, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border text-xs font-bold flex items-center gap-3 ${
                isDark ? 'bg-slate-950 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                <Check className={`w-4 h-4 flex-shrink-0 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Soluções para diferentes aplicações */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Soluções para diferentes aplicações
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              'Residências',
              'Condomínios',
              'Empresas',
              'Indústrias',
              'Shopping Centers',
              'Hotéis',
              'Estacionamentos',
              'Centros Logísticos',
              'Frotas Corporativas',
              'Eletropostos públicos e privados',
            ].map((app, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border text-center font-bold text-xs sm:text-sm transition-colors flex items-center justify-center ${
                  isDark
                    ? 'bg-slate-900/60 border-white/10 text-slate-200 hover:border-amber-500/40'
                    : 'bg-white border-slate-300/80 text-slate-900 shadow-sm hover:border-amber-500'
                }`}
              >
                {app}
              </div>
            ))}
          </div>
        </div>

        {/* Section: Já possui um carregador? */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700'}`}>
              <Wrench className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Já possui um carregador?
            </h2>
          </div>
          <p className={`text-sm leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Também realizamos serviços para equipamentos já adquiridos. Nossa equipe pode realizar uma análise técnica para verificar as condições da instalação e executar:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              'Instalação',
              'Configuração',
              'Reparos',
              'Manutenção preventiva',
              'Manutenção corretiva',
              'Adequações elétricas',
            ].map((serv, idx) => (
              <div key={idx} className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                isDark ? 'bg-slate-950 border-white/5 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                <Check className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                <span>{serv}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Venda de carregadores */}
        <div className={`mb-16 p-8 sm:p-10 rounded-3xl border ${
          isDark ? 'bg-slate-900/80 border-amber-500/30' : 'bg-amber-50 border-amber-300 text-slate-900 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Venda de carregadores
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Além da infraestrutura completa, a E Future fornece carregadores para diferentes aplicações, desde residências até projetos corporativos de alta potência. Trabalhamos com equipamentos de diferentes fabricantes, oferecendo soluções AC e DC compatíveis com diversos veículos, aplicações e níveis de potência.
          </p>
          <p className={`font-bold text-sm mb-6 ${isDark ? 'text-amber-400' : 'text-amber-900'}`}>
            Conheça nossa linha completa de carregadores para veículos elétricos.
          </p>
          <button
            onClick={handleGoToCarregadores}
            className="px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-all cursor-pointer inline-flex items-center gap-2 text-xs uppercase tracking-wider shadow-lg"
          >
            <span>Ver Carregadores</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Section: Energia para abastecer sua estação de recarga */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Energia para abastecer sua estação de recarga
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Uma infraestrutura de recarga pode ir muito além do fornecimento convencional da concessionária. A E Future desenvolve projetos integrando diferentes soluções energéticas para aumentar a eficiência da operação e reduzir custos ao longo do tempo.
          </p>
          <p className={`text-xs uppercase tracking-widest font-extrabold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Integramos:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {[
              'Energia Solar',
              'Sistemas de Armazenamento (BESS)',
              'Mercado Livre de Energia',
              'Geradores',
              'Gerenciamento inteligente da demanda',
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-sm'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
              </div>
            ))}
          </div>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Cada projeto é analisado individualmente para definir a estratégia energética mais eficiente, considerando o perfil de consumo, a potência instalada e os objetivos financeiros da operação.
          </p>
        </div>

        {/* Section: Mais do que instalar carregadores */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-12 ${
          isDark ? 'bg-slate-900/70 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Mais do que instalar carregadores.
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nosso objetivo é entregar uma infraestrutura preparada para o presente e para o futuro. Desenvolvemos projetos escaláveis, capazes de acompanhar o crescimento da frota elétrica e a expansão da demanda, reduzindo a necessidade de futuras intervenções na infraestrutura.
          </p>
          <p className={`font-bold text-sm mb-6 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            Da primeira análise técnica à entrega da estação em funcionamento, a E Future reúne engenharia, infraestrutura, energia e tecnologia em uma única solução.
          </p>
          <div className={`p-6 rounded-2xl border text-sm font-bold leading-relaxed mb-8 ${
            isDark ? 'bg-amber-500/10 border-amber-500/20 text-amber-300' : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}>
            Solicite uma análise técnica e descubra a melhor estratégia para implantar seu projeto de mobilidade elétrica.
          </div>
          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicitar Análise Técnica</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Strategic UX Objective Selector */}
        <div className={`rounded-3xl border p-8 sm:p-12 text-center shadow-2xl ${
          isDark
            ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-amber-500/30'
            : 'bg-gradient-to-b from-white to-slate-50 border-slate-300/80 shadow-xl'
        }`}>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 ${
            isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-900'
          }`}>
            <Sparkles className="w-4 h-4" />
            <span>Qual é o seu objetivo?</span>
          </div>

          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Qual é o seu objetivo?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <button
              onClick={() => handleObjectiveClick('Quero instalar um carregador residencial')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-emerald-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Residencial</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-emerald-300' : 'text-slate-900 group-hover:text-emerald-700'}`}>
                Quero instalar um carregador residencial
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-emerald-400' : 'text-slate-600 group-hover:text-emerald-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero implantar uma estação de recarga')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-cyan-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-cyan-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">Estação de Recarga</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-900 group-hover:text-cyan-700'}`}>
                Quero implantar uma estação de recarga
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-cyan-400' : 'text-slate-600 group-hover:text-cyan-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero vender recarga para veículos elétricos')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-indigo-500/20 hover:border-indigo-400 hover:bg-indigo-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-indigo-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Venda de Recarga</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-indigo-300' : 'text-slate-900 group-hover:text-indigo-700'}`}>
                Quero vender recarga para veículos elétricos
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-indigo-400' : 'text-slate-600 group-hover:text-indigo-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero adequar minha infraestrutura elétrica')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-amber-500/20 hover:border-amber-400 hover:bg-amber-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-amber-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Infraestrutura</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-amber-300' : 'text-slate-900 group-hover:text-amber-700'}`}>
                Quero adequar minha infraestrutura elétrica
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-amber-400' : 'text-slate-600 group-hover:text-amber-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Já tenho um carregador e preciso de instalação ou manutenção')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-purple-500/20 hover:border-purple-400 hover:bg-purple-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-purple-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-purple-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Instalação &amp; Manutenção</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-purple-300' : 'text-slate-900 group-hover:text-purple-700'}`}>
                Já tenho um carregador e preciso de instalação ou manutenção
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-purple-400' : 'text-slate-600 group-hover:text-purple-600'}`}>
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
