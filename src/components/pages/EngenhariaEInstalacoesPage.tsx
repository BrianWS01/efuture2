import { Zap, Check, ArrowLeft, ArrowRight, ShieldCheck, Building2, Wrench, FileCheck, Layers, Sparkles, AlertCircle } from 'lucide-react';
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
            Engenharia e Instalações Elétricas
          </h1>

          <p className={`font-display font-bold text-xl sm:text-2xl mb-6 leading-snug ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
            Engenharia completa para projetos, regularizações e execução de obras elétricas em todo o Brasil.
          </p>

          <p className={`text-base sm:text-lg leading-relaxed mb-6 max-w-3xl font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            A E Future desenvolve soluções completas em engenharia elétrica, acompanhando cada etapa do projeto, desde os estudos iniciais e a documentação técnica até a execução da obra e sua entrega pronta para operação.
          </p>

          <p className={`text-sm sm:text-base leading-relaxed mb-8 max-w-3xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Atuamos em projetos residenciais, comerciais, industriais, condomínios, hospitais, centros logísticos, agronegócio e empreendimentos de todos os portes.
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
            Cada projeto começa com uma análise técnica.
          </h2>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Antes de qualquer orçamento ou especificação, nossa equipe avalia as características da obra para definir a melhor estratégia de execução.
          </p>
          <p className={`font-bold text-sm mb-8 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            Essa etapa pode ser realizada por reunião online ou visita técnica, permitindo identificar as necessidades da instalação e garantir que todas as etapas sejam planejadas com segurança e eficiência.
          </p>
          <p className={`text-xs uppercase tracking-widest font-extrabold mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Durante a análise avaliamos:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Tipo da obra e da instalação',
              'Infraestrutura elétrica existente',
              'Disponibilidade de energia',
              'Necessidade de aumento de carga',
              'Atendimento da concessionária',
              'Exigências técnicas e normativas',
              'Possibilidades de ampliação futura',
              'Viabilidade técnica da solução',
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
        </div>

        {/* Section 2: Engenharia para todas as etapas do projeto */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Engenharia para todas as etapas do projeto
          </h2>
          <p className={`text-sm sm:text-base mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Nossa equipe atua desde o desenvolvimento da documentação técnica até a conclusão da obra.
          </p>

          <div className="space-y-8">
            {/* Subsection 2.1: Projetos e Engenharia */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
            }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2.5 rounded-xl ${isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className={`font-display font-bold text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Projetos e Engenharia
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Projetos elétricos de baixa e média tensão',
                  'Plantas elétricas',
                  'Diagramas unifilares',
                  'Memoriais descritivos',
                  'Dimensionamento elétrico',
                  'Estudos de carga e demanda',
                  'Projetos de cabines primárias e subestações',
                  'Estudos para ampliação de capacidade elétrica',
                ].map((item, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2.5 ${
                    isDark ? 'bg-slate-950/80 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}>
                    <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsection 2.2: Regularizações e Documentação */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2.5 rounded-xl ${isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-700'}`}>
                  <FileCheck className="w-5 h-5" />
                </div>
                <h3 className={`font-display font-bold text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Regularizações e Documentação
                </h3>
              </div>
              <p className={`text-sm mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Prestamos suporte técnico para atender às exigências de concessionárias e órgãos competentes, reduzindo a complexidade do processo para o cliente.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Solicitação de novas ligações de energia',
                  'Aumento de carga',
                  'Alteração de demanda contratada',
                  'Aprovação de projetos junto à concessionária',
                  'Regularizações técnicas',
                  'Processos junto à prefeitura, quando aplicável',
                  'Documentação para Corpo de Bombeiros',
                  'Processos relacionados ao AVCB',
                  'Emissão de ART e demais documentos técnicos',
                ].map((item, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2.5 ${
                    isDark ? 'bg-slate-950/80 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}>
                    <div className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsection 2.3: Laudos e Inspeções */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
            }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2.5 rounded-xl ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700'}`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className={`font-display font-bold text-xl sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Laudos e Inspeções
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  'Laudos técnicos',
                  'Inspeções elétricas',
                  'Diagnóstico de instalações',
                  'Avaliações para adequações',
                  'Estudos de conformidade com normas técnicas',
                  'Apoio técnico para regularizações',
                ].map((item, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2.5 ${
                    isDark ? 'bg-slate-950/80 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}>
                    <div className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Execução completa da obra */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Execução completa da obra
          </h2>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Além da engenharia, executamos todas as etapas da instalação elétrica, entregando a infraestrutura pronta para operação.
          </p>
          <p className={`text-sm sm:text-base leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Nossa equipe realiza desde pequenas adequações até empreendimentos completos. Entre os serviços executados estão:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              'Entrada de energia',
              'Padrões de entrada',
              'Infraestrutura elétrica',
              'Eletrodutos & cabeamento',
              'Quadros elétricos',
              'Cabines primárias',
              'Subestações',
              'Instalações industriais',
              'Instalações comerciais',
              'Obras residenciais',
              'Hospitais',
              'Condomínios',
              'Centros logísticos',
              'Empreendimentos completos',
            ].map((serv, idx) => (
              <div key={idx} className={`p-4 rounded-2xl border font-bold text-xs sm:text-sm transition-all flex items-center gap-2.5 ${
                isDark
                  ? 'bg-slate-900/60 border-white/10 text-slate-200 hover:border-emerald-500/40'
                  : 'bg-white border-slate-300/80 text-slate-900 shadow-sm hover:border-emerald-500'
              }`}>
                <Check className={`w-4 h-4 flex-shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                <span>{serv}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Integração com soluções energéticas */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/70 border-emerald-500/30' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
              <Layers className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Integração com soluções energéticas
            </h2>
          </div>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nossa engenharia também é responsável pela implantação e integração de outras soluções oferecidas pela E Future:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {[
              'Sistemas de Energia Solar',
              'Armazenamento de Energia (BESS)',
              'Infraestrutura para Mobilidade Elétrica',
              'Carregadores para Veículos Elétricos',
              'Soluções para Mercado Livre de Energia',
            ].map((sol, idx) => (
              <div key={idx} className={`p-4 rounded-xl border text-xs font-bold flex items-center gap-3 ${
                isDark ? 'bg-slate-950 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                <span>{sol}</span>
              </div>
            ))}
          </div>
          <div className={`p-4 rounded-xl border text-sm font-extrabold ${
            isDark ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}>
            Um único parceiro para desenvolver, integrar e executar toda a infraestrutura energética do seu projeto.
          </div>
        </div>

        {/* Section 5: Já possui equipamentos ou materiais? */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-700'}`}>
              <Wrench className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Já possui equipamentos ou materiais?
            </h2>
          </div>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Também executamos instalações utilizando equipamentos fornecidos pelo cliente ou adquiridos de terceiros.
          </p>
          <p className={`text-sm sm:text-base leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Antes do início da obra, realizamos uma avaliação técnica para verificar a compatibilidade dos equipamentos, as condições da instalação e a conformidade com as normas aplicáveis. Quando necessário, orientamos sobre adequações para garantir segurança, desempenho e confiabilidade da operação.
          </p>
        </div>

        {/* Section 6: Atendimento em todo o Brasil */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Atendimento em todo o Brasil
          </h2>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            A E Future atende projetos em todas as regiões do país, oferecendo suporte técnico desde a fase de planejamento até a conclusão da obra.
          </p>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Independentemente da localização ou do porte do empreendimento, nossa equipe trabalha para entregar soluções seguras, eficientes e alinhadas às necessidades de cada cliente.
          </p>
        </div>

        {/* Section 7: Da engenharia à obra concluída */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-12 ${
          isDark ? 'bg-slate-900/70 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Da engenharia à obra concluída
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Mais do que executar instalações, entregamos projetos completos. Coordenamos todas as etapas necessárias para que o cliente tenha um único parceiro responsável pela engenharia, documentação, infraestrutura e execução, reduzindo retrabalho, facilitando a comunicação e garantindo maior controle sobre o projeto.
          </p>

          <div className={`p-6 rounded-2xl border text-sm font-bold leading-relaxed mb-8 ${
            isDark ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}>
            Solicite uma análise técnica e conte com uma equipe preparada para desenvolver sua obra do início ao fim.
          </div>
          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_25px_rgba(52,211,153,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicitar Análise Técnica</span>
            <ArrowRight className="w-4 h-4" />
          </button>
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
                O principal diferencial desta página
              </span>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                Enquanto muitas empresas dizem apenas <em>"fazemos projetos elétricos"</em>, a <strong>E Future</strong> assume a responsabilidade por todo o ciclo do projeto: análise, engenharia, documentação, relacionamento com concessionárias e órgãos públicos, execução, integração de sistemas e entrega final. Isso posiciona a empresa como uma parceira técnica capaz de conduzir empreendimentos completos.
              </p>
            </div>
          </div>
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
            <span>Qual é o seu objetivo?</span>
          </div>

          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Qual é o seu objetivo?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <button
              onClick={() => handleObjectiveClick('Quero desenvolver um projeto elétrico')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-emerald-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Desenvolvimento</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-emerald-300' : 'text-slate-900 group-hover:text-emerald-700'}`}>
                Quero desenvolver um projeto elétrico
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-emerald-400' : 'text-slate-600 group-hover:text-emerald-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Preciso regularizar uma instalação')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-cyan-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-cyan-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">Regularização</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-900 group-hover:text-cyan-700'}`}>
                Preciso regularizar uma instalação
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-cyan-400' : 'text-slate-600 group-hover:text-cyan-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero executar uma obra elétrica completa')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-amber-500/20 hover:border-amber-400 hover:bg-amber-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-amber-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Execução de Obra</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-amber-300' : 'text-slate-900 group-hover:text-amber-700'}`}>
                Quero executar uma obra elétrica completa
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-amber-400' : 'text-slate-600 group-hover:text-amber-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Preciso de suporte técnico para ampliar minha infraestrutura')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-purple-500/20 hover:border-purple-400 hover:bg-purple-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-purple-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-purple-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Ampliação &amp; Suporte</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-purple-300' : 'text-slate-900 group-hover:text-purple-700'}`}>
                Preciso de suporte técnico para ampliar minha infraestrutura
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
