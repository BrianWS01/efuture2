import { Zap, Check, ArrowLeft, ArrowRight, ShieldCheck, Building2, Wrench, FileCheck, Layers, Sparkles, AlertCircle, Cpu, Sliders } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface DedicatedPageProps {
  onBack: () => void;
  onContactClick: () => void;
}

export default function EngenhariaEInstalacoesPage({ onBack, onContactClick }: DedicatedPageProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleObjectiveClick = (_objectiveText: string) => {
    onContactClick();
  };

  const competences = [
    {
      title: 'Projetos e Engenharia',
      icon: Building2,
      color: 'emerald',
      items: [
        'Projetos elétricos de baixa e média tensão',
        'Plantas elétricas e diagramas unifilares',
        'Memoriais descritivos e dimensionamento',
        'Estudos de carga, demanda e viabilidade',
        'Estudos de proteção, coordenação e seletividade'
      ]
    },
    {
      title: 'Regularizações e Laudos',
      icon: FileCheck,
      color: 'cyan',
      items: [
        'Aprovação de projetos na concessionária',
        'Aumento de carga e solicitação de novas ligações',
        'Regularizações técnicas e processos de AVCB',
        'Laudos de instalações elétricas e inspeções',
        'Estudos de conformidade e adequação à NR-10'
      ]
    },
    {
      title: 'Obras e Instalações',
      icon: Wrench,
      color: 'amber',
      items: [
        'Montagem de painéis e quadros elétricos',
        'Infraestrutura de eletrodutos, eletrocalhas e leitos',
        'Cabeamento de potência e controle',
        'Instalações industriais, comerciais e prediais',
        'Sistemas de distribuição em baixa tensão'
      ]
    },
    {
      title: 'Subestações e Média Tensão',
      icon: Zap,
      color: 'blue',
      items: [
        'Projetos e execução de cabines primárias',
        'Instalação de transformadores e disjuntores de MT',
        'Redes de distribuição elétricas aéreas e subterrâneas',
        'Retrofit e modernização de subestações',
        'Manutenção preventiva e corretiva em média tensão'
      ]
    },
    {
      title: 'Eficiência e Continuidade',
      icon: Cpu,
      color: 'indigo',
      items: [
        'Correção de fator de potência (Bancos de capacitores)',
        'Análise de qualidade de energia e distúrbios na rede',
        'Estudos para redução de excedente reativo',
        'Dimensionamento e instalação de grupos geradores',
        'Sistemas de transferência automática e no-breaks (UPS)'
      ]
    },
    {
      title: 'Gestão e Entrega Completa',
      icon: Sliders,
      color: 'purple',
      items: [
        'Solução Turnkey: do planejamento à energização',
        'Especificação e fornecimento de materiais e equipamentos',
        'Coordenação logística e controle de cronograma técnico',
        'Comissionamento, testes de isolação e startup',
        'Compatibilização técnica de projetos multidisciplinares'
      ]
    }
  ];

  return (
    <div className={`min-h-screen pt-28 pb-20 relative overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'
    }`}>
      {/* Background Glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Back Button */}
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition-all mb-10 group cursor-pointer ${
            isDark
              ? 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white hover:border-emerald-500/40'
              : 'bg-white border-slate-300 text-slate-700 hover:text-slate-900 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Voltar ao Início</span>
        </button>

        {/* Hero Section */}
        <div className="mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 ${
            isDark ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-emerald-100 border border-emerald-300 text-emerald-900'
          }`}>
            <Zap className="w-4 h-4" />
            <span>Engenharia &amp; Infraestrutura Elétrica</span>
          </div>

          <h1 className={`font-display font-black text-4xl sm:text-6xl tracking-tight leading-[1.1] mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Engenharia e Infraestrutura Elétrica
          </h1>

          <p className={`font-display font-bold text-xl sm:text-2xl mb-6 leading-snug ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
            Soluções completas em engenharia e infraestrutura elétrica, do projeto à operação.
          </p>

          <p className={`text-base sm:text-lg leading-relaxed mb-6 max-w-3xl font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            A E Future desenvolve soluções completas em engenharia elétrica, acompanhando cada etapa do projeto: desde estudos iniciais e documentação técnica até o fornecimento de equipamentos, execução de obras e entrega da infraestrutura pronta para operação.
          </p>

          <p className={`text-sm sm:text-base leading-relaxed mb-8 max-w-3xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Atuamos em projetos residenciais, comerciais, industriais, condomínios, hospitais, centros logísticos e agronegócio de todos os portes.
          </p>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_25px_rgba(52,211,153,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicite uma análise técnica para o seu projeto</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <hr className={`${isDark ? 'border-white/10' : 'border-slate-300'} mb-16`} />

        {/* Section 1: Cada projeto começa com uma análise técnica */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Cada projeto começa com uma análise técnica
          </h2>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Antes de qualquer orçamento ou especificação, nossa equipe avalia as características da obra para definir a melhor estratégia técnica e de execução.
          </p>
          <p className={`font-bold text-sm mb-8 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            Essa etapa pode ser realizada por reunião online ou visita técnica, permitindo identificar as necessidades da instalação e planejar cada etapa com segurança, eficiência e possibilidades de expansão.
          </p>
          <p className={`text-xs uppercase tracking-widest font-extrabold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Durante a análise avaliamos:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              'Tipo da obra e da instalação',
              'Infraestrutura elétrica existente',
              'Disponibilidade de energia',
              'Carga instalada e demanda',
              'Necessidade de aumento de carga',
              'Atendimento da concessionária',
              'Condições de entrada de energia',
              'Exigências técnicas e normativas',
              'Qualidade e segurança da instalação',
              'Necessidade de adequações',
              'Possibilidades de ampliação futura',
              'Viabilidade técnica da solução',
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-xs font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <hr className={`${isDark ? 'border-white/10' : 'border-slate-300'} mb-16`} />

        {/* Section 2: 6 Grandes Competências */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Nossas Competências em Infraestrutura
          </h2>
          <p className={`text-sm sm:text-base mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Dividimos nossa atuação técnica em 6 grandes pilares para cobrir todo o ciclo de vida da infraestrutura de energia.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {competences.map((comp, idx) => {
              const IconComponent = comp.icon;
              return (
                <div key={idx} className={`p-6 sm:p-8 rounded-3xl border flex flex-col justify-between ${
                  isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200 shadow-md hover:shadow-lg transition-shadow'
                }`}>
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`p-2.5 rounded-xl ${
                        isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className={`font-display font-bold text-lg sm:text-xl uppercase tracking-wide ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {comp.title}
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {comp.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2.5">
                          <Check className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                          <span className={`text-xs sm:text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: SPDA e Sistemas de Aterramento */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700'}`}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              SPDA e Sistemas de Aterramento
            </h2>
          </div>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Desenvolvemos soluções para proteção contra descargas atmosféricas e falhas elétricas, englobando projeto, execução, inspeção de aterramento e emissão de laudo técnico de SPDA para a total segurança e conformidade das instalações.
          </p>
        </div>

        {/* Section 4: Integração com soluções energéticas */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/70 border-emerald-500/30' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
              <Layers className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Integração com Soluções Energéticas
            </h2>
          </div>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nossa engenharia e infraestrutura atuam de forma integrada com as demais soluções da E Future, permitindo planejar a evolução energética de cada cliente com eficiência:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              { title: 'Sistemas de Geração Fotovoltaica', desc: 'Integração de usinas solares sobre telhados, solo ou carports.' },
              { title: 'Armazenamento de Energia (BESS)', desc: 'Instalação de baterias para peak shaving, backup ou suporte de rede.' },
              { title: 'Mobilidade Elétrica', desc: 'Infraestrutura de potência para carregadores de veículos elétricos rápidos e ultrarrápidos.' },
              { title: 'Mercado Livre de Energia', desc: 'Estudos de viabilidade, adequação de sistemas de medição e migração.' }
            ].map((sol, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex flex-col gap-1.5 ${
                isDark ? 'bg-slate-950 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span className={`text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{sol.title}</span>
                </div>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{sol.desc}</p>
              </div>
            ))}
          </div>
          <div className={`p-4 rounded-xl border text-sm font-extrabold ${
            isDark ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}>
            Um único parceiro para desenvolver, integrar e executar toda a infraestrutura energética do seu projeto.
          </div>
        </div>

        {/* Section 5: Já possui projeto ou equipamentos? */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-700'}`}>
              <Wrench className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Já possui projeto, equipamentos ou materiais?
            </h2>
          </div>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Também executamos obras a partir de projetos desenvolvidos por terceiros e instalações utilizando equipamentos fornecidos pelo próprio cliente.
          </p>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Antes de iniciar, realizamos uma avaliação técnica para verificar a compatibilidade técnica do projeto, dos equipamentos e das condições existentes. Orientamos sobre adequações para garantir o desempenho e a segurança.
          </p>
        </div>

        {/* Section 6: Atendimento em todo o Brasil */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Atendimento em todo o Brasil
          </h2>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            A E Future atende projetos em todas as regiões do país, oferecendo suporte técnico desde a fase de planejamento até a conclusão da obra.
          </p>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Independentemente do porte ou localização, estruturamos a solução de forma segura, eficiente e personalizada para a infraestrutura do seu empreendimento.
          </p>
        </div>

        {/* Highlight Differential Box */}
        <div className={`mb-16 p-8 rounded-3xl border relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-950 border-emerald-500/30'
            : 'bg-emerald-50 border-emerald-300 text-slate-900 shadow-md'
        }`}>
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-2xl flex-shrink-0 ${isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-200 text-emerald-800'}`}>
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-500 mb-1 block">
                O diferencial da E Future
              </span>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                Assumimos a responsabilidade técnica e executiva de todo o ciclo de infraestrutura: desde a análise e aprovação na concessionária até a execução final e integração de soluções. O cliente centraliza a gestão, eliminando falhas de comunicação e reduzindo custos operacionais.
              </p>
            </div>
          </div>
        </div>

        {/* Strategic UX Objective Selector */}
        <div className={`rounded-3xl border p-8 sm:p-12 text-center shadow-2xl ${
          isDark
            ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-emerald-500/30'
            : 'bg-gradient-to-b from-white to-slate-50 border-slate-200 shadow-xl'
        }`}>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 ${
            isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-800'
          }`}>
            <Sparkles className="w-4 h-4" />
            <span>Qual é o seu objetivo?</span>
          </div>

          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Como podemos te ajudar hoje?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              { label: 'Projetos elétricos', tag: 'Engenharia', color: 'emerald', text: 'Quero desenvolver um projeto elétrico' },
              { label: 'Regularizar instalações', tag: 'Regularização', color: 'cyan', text: 'Preciso regularizar uma instalação' },
              { label: 'Executar obra elétrica', tag: 'Obras', color: 'amber', text: 'Quero executar uma obra elétrica completa' },
              { label: 'Subestações e Média Tensão', tag: 'Média Tensão', color: 'blue', text: 'Preciso de subestação ou solução em MT' },
              { label: 'Eficiência Energética', tag: 'Eficiência', color: 'purple', text: 'Quero melhorar a eficiência da minha instalação' },
              { label: 'Integração de Soluções', tag: 'Integração', color: 'pink', text: 'Quero integrar novas soluções energéticas' }
            ].map((obj, index) => (
              <button
                key={index}
                onClick={() => handleObjectiveClick(obj.text)}
                className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                  isDark
                    ? 'bg-slate-900 border-white/10 hover:border-emerald-400 hover:bg-emerald-500/5'
                    : 'bg-slate-50 border-slate-200 hover:border-emerald-500 hover:bg-white shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">{obj.tag}</span>
                </div>
                <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-emerald-300' : 'text-slate-900 group-hover:text-emerald-700'}`}>
                  {obj.text}
                </p>
                <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-emerald-400' : 'text-slate-600 group-hover:text-emerald-600'}`}>
                  <span>Iniciar</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
