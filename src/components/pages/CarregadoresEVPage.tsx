import { Check, ArrowLeft, ArrowRight, Car, Wrench, Users, Sliders, Battery, Sparkles, Layers } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface DedicatedPageProps {
  onBack: () => void;
  onContactClick: () => void;
}

export default function CarregadoresEVPage({ onBack, onContactClick }: DedicatedPageProps) {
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
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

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
            <span>Equipamentos e Infraestrutura de Recarga</span>
          </div>

          <h1 className={`font-display font-black text-4xl sm:text-6xl tracking-tight leading-[1.1] mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Carregadores para Veículos Elétricos
          </h1>

          <p className={`font-display font-bold text-xl sm:text-2xl mb-6 leading-snug ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>
            Carregadores AC e DC para residências, empresas, condomínios, frotas e eletropostos.
          </p>

          <p className={`text-base sm:text-lg leading-relaxed mb-6 max-w-3xl font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            A E Future fornece carregadores para veículos elétricos de diferentes fabricantes e potências, oferecendo desde soluções residenciais até equipamentos de recarga rápida para operações comerciais e infraestrutura pública.
          </p>

          <p className={`text-sm sm:text-base leading-relaxed mb-8 max-w-3xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Além do fornecimento dos equipamentos, oferecemos análise técnica, instalação, configuração, manutenção e suporte em todo o Brasil.
          </p>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicite uma cotação e encontre o carregador ideal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <hr className={`${isDark ? 'border-white/10' : 'border-slate-300'} mb-16`} />

        {/* Section: Encontre o carregador ideal para o seu projeto */}
        <div className="mb-16">
          <h2 className={`font-display font-black text-2xl sm:text-4xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Encontre o carregador ideal para o seu projeto
          </h2>
          <p className={`text-base leading-relaxed mb-8 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Cada veículo e cada instalação possuem necessidades diferentes. Por isso, oferecemos soluções para diferentes aplicações e níveis de potência.
          </p>

          <div className="space-y-8">
            {/* 1. Carregadores Portáteis */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
            }`}>
              <h3 className={`font-display font-bold text-xl sm:text-2xl mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Carregadores Portáteis
              </h3>
              <p className={`text-sm mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Ideais para quem busca praticidade e mobilidade, permitindo realizar recargas em diferentes locais quando houver uma instalação elétrica compatível.
              </p>
              <div className="flex flex-wrap gap-3">
                {['1,6 kW', '3,2 kW'].map((pot, idx) => (
                  <span key={idx} className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                    isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-amber-100 border-amber-300 text-amber-900'
                  }`}>
                    ✓ {pot}
                  </span>
                ))}
              </div>
            </div>

            {/* 2. Wallbox AC */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
            }`}>
              <h3 className={`font-display font-bold text-xl sm:text-2xl mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Wallbox AC
              </h3>
              <p className={`text-sm mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                A solução mais utilizada para residências, condomínios, empresas e estacionamentos. Maior segurança, velocidade de recarga e praticidade para o uso diário.
              </p>

              <div className="mb-6">
                <span className={`text-xs font-bold uppercase tracking-widest block mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Potências Disponíveis:
                </span>
                <div className="flex flex-wrap gap-3">
                  {['7 kW / 7,4 kW', '11 kW', '22 kW'].map((pot, idx) => (
                    <span key={idx} className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                      isDark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-emerald-100 border-emerald-300 text-emerald-900'
                    }`}>
                      ✓ {pot}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className={`text-xs font-bold uppercase tracking-widest block mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Aplicações Principais:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {['Residências', 'Condomínios', 'Empresas', 'Hotéis', 'Estacionamentos', 'Escritórios'].map((app, idx) => (
                    <div key={idx} className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                      isDark ? 'bg-slate-950 border-white/5 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Carregadores Rápidos DC */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
            }`}>
              <h3 className={`font-display font-bold text-xl sm:text-2xl mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Carregadores Rápidos DC
              </h3>
              <p className={`text-sm mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Projetados para operações de alta demanda e menor tempo de recarga. Indicados para eletropostos, rodovias, concessionárias, frotas, centros logísticos e shoppings.
              </p>

              <div className="mb-6">
                <span className={`text-xs font-bold uppercase tracking-widest block mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Exemplos de Potência DC:
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {['20 kW', '30 kW', '40 kW', '60 kW', '80 kW', '120 kW', '160 kW', '180 kW', '240 kW', '320 kW ou superiores'].map((pot, idx) => (
                    <span key={idx} className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border ${
                      isDark ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : 'bg-cyan-100 border-cyan-300 text-cyan-900'
                    }`}>
                      ✓ {pot}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className={`text-xs font-bold uppercase tracking-widest block mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Indicados para:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {['Eletropostos', 'Rodovias', 'Concessionárias', 'Frotas', 'Centros Logísticos', 'Empresas', 'Shopping Centers'].map((app, idx) => (
                    <div key={idx} className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                      isDark ? 'bg-slate-950 border-white/5 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Não sabe qual carregador escolher? */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Não sabe qual carregador escolher?
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nossa equipe auxilia na especificação do equipamento mais adequado para sua necessidade. Antes da compra avaliamos:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {[
              'Modelo do veículo',
              'Tipo de utilização (residencial, comercial ou pública)',
              'Tempo desejado para recarga',
              'Quantidade de usuários',
              'Potência suportada pelo veículo',
              'Infraestrutura elétrica existente',
              'Capacidade disponível na instalação',
              'Possibilidade de expansão futura',
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-xl border flex items-center gap-3 ${
                isDark ? 'bg-slate-950 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className={`p-1 rounded-md flex-shrink-0 ${isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-100 text-amber-700'}`}>
                  <Check className="w-4 h-4" />
                </div>
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{item}</span>
              </div>
            ))}
          </div>
          <p className={`text-xs sm:text-sm font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            Assim, garantimos que o equipamento escolhido seja compatível com a aplicação e preparado para futuras necessidades.
          </p>
        </div>

        {/* Section: Soluções inteligentes de gerenciamento */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-100 text-cyan-700'}`}>
              <Sliders className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl sm:text-3xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Soluções inteligentes de gerenciamento
            </h2>
          </div>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Além dos carregadores, trabalhamos com soluções de gerenciamento para aplicações que exigem maior controle da operação. Conforme o projeto, é possível contar com recursos como:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'Controle de acesso por usuário',
              'Monitoramento remoto',
              'Gestão de múltiplos carregadores',
              'Relatórios de utilização',
              'Controle de consumo',
              'Cobrança pela recarga',
              'Integração com plataformas de gestão',
              'Gerenciamento para condomínios, empresas e eletropostos',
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

        {/* Section: Balanceamento inteligente de carga */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/70 border-emerald-500/30' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-100 text-emerald-700'}`}>
              <Battery className="w-5 h-5" />
            </div>
            <h2 className={`font-display font-black text-2xl sm:text-3xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Balanceamento inteligente de carga (Load Balance)
            </h2>
          </div>
          <p className={`text-base leading-relaxed mb-4 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Em instalações com múltiplos carregadores, o gerenciamento inteligente da potência disponível permite distribuir a carga entre os equipamentos, reduzindo riscos de sobrecarga e aproveitando melhor a infraestrutura elétrica existente.
          </p>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Essa tecnologia pode evitar ampliações desnecessárias da entrada de energia e proporcionar maior eficiência na operação da estação de recarga.
          </p>
        </div>

        {/* Section: Instalação completa */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Instalação completa
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Após a definição do equipamento, a E Future pode executar toda a infraestrutura necessária para colocar o sistema em operação. Nossa equipe realiza:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {[
              'Projeto elétrico',
              'Dimensionamento da instalação',
              'Adequação da infraestrutura elétrica',
              'Solicitação de aumento de carga',
              'Aprovação junto à concessionária',
              'Adequação de cabine primária',
              'Instalação elétrica e civil',
              'Configuração',
              'Comissionamento',
              'Testes operacionais',
              'Entrega pronta para utilização',
            ].map((step, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2.5 ${
                isDark ? 'bg-slate-950 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                <Check className={`w-3.5 h-3.5 flex-shrink-0 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                <span>{step}</span>
              </div>
            ))}
          </div>
          <p className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
            Atendemos projetos em todo o Brasil.
          </p>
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
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Também prestamos serviços em equipamentos adquiridos de outros fornecedores. Antes da instalação ou manutenção, realizamos uma avaliação técnica para verificar a compatibilidade do equipamento e as condições da infraestrutura elétrica.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              'Instalação',
              'Configuração',
              'Diagnóstico técnico',
              'Manutenção preventiva',
              'Manutenção corretiva',
              'Adequações da infraestrutura',
              'Ampliações e substituições',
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

        {/* Section: Integração com soluções energéticas */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-10 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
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
            Os carregadores podem ser integrados a outras soluções oferecidas pela E Future, proporcionando maior eficiência e redução dos custos operacionais.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              '☀ Energia Solar',
              '🔋 Sistemas BESS',
              '⚡ Mercado Livre de Energia',
              '🏗 Engenharia Elétrica',
            ].map((sol, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border text-xs font-bold text-center ${
                isDark ? 'bg-slate-950 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {sol}
              </div>
            ))}
          </div>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Essa combinação permite reduzir o custo da energia utilizada na recarga, aumentar a autonomia energética e preparar a infraestrutura para futuras expansões.
          </p>
        </div>

        {/* Section: Programa de Parceiros E Future */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-12 relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-amber-500/30'
            : 'bg-gradient-to-r from-amber-50 via-white to-amber-50 border-amber-300 text-slate-900 shadow-lg'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2.5 rounded-xl ${isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-200 text-amber-800'}`}>
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-500 block">
                Rede Nacional de Parcerias
              </span>
              <h2 className={`font-display font-black text-2xl sm:text-4xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Programa de Parceiros E Future
              </h2>
            </div>
          </div>

          <p className={`font-bold text-lg mb-6 ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
            Crescemos junto com quem também desenvolve o mercado da mobilidade elétrica.
          </p>

          <p className={`text-base leading-relaxed mb-8 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Estamos formando uma rede nacional de parceiros para ampliar nossa capacidade de atendimento em todo o Brasil. Se você é eletricista, instalador, integrador, empresa de engenharia ou atua com mobilidade elétrica, podemos desenvolver oportunidades comerciais em conjunto.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white border-slate-200'}`}>
              <h4 className={`font-bold text-sm mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Revenda de equipamentos</h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Fornecemos carregadores para empresas e profissionais que desejam comercializar ou instalar nossos equipamentos.
              </p>
            </div>

            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white border-slate-200'}`}>
              <h4 className={`font-bold text-sm mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Execução de obras</h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Sua empresa fechou um projeto distante? A E Future pode executar a instalação ou apoiar a execução através de parceiros locais.
              </p>
            </div>

            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white border-slate-200'}`}>
              <h4 className={`font-bold text-sm mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Indicação de oportunidades</h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Parceiros cadastrados poderão ser consultados para atender projetos em suas regiões, conforme disponibilidade e especialidade.
              </p>
            </div>

            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white border-slate-200'}`}>
              <h4 className={`font-bold text-sm mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Apoio técnico e comercial</h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Nossa equipe auxilia na especificação, análise de infraestrutura, desenvolvimento da solução e suporte operacional.
              </p>
            </div>
          </div>

          <div className={`p-5 rounded-2xl border mb-8 ${isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white border-slate-200'}`}>
            <h4 className={`font-bold text-sm mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Soluções White Label</h4>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Também avaliamos projetos para empresas interessadas em comercializar equipamentos ou plataformas com sua própria marca, conforme fabricante, volume de negócios e viabilidade comercial.
            </p>
          </div>

          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Quero ser parceiro</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Section: Vamos encontrar a melhor solução para sua operação? */}
        <div className={`mb-16 rounded-3xl border p-8 sm:p-12 ${
          isDark ? 'bg-slate-900/70 border-white/10' : 'bg-white border-slate-300/80 shadow-md'
        }`}>
          <h2 className={`font-display font-black text-2xl sm:text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Vamos encontrar a melhor solução para sua operação?
          </h2>
          <p className={`text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Nossa equipe está preparada para especificar o carregador ideal, desenvolver toda a infraestrutura necessária e entregar o sistema pronto para utilização. Seja para uma residência, empresa, condomínio, frota ou eletroposto, desenvolvemos soluções personalizadas para cada projeto.
          </p>

          <div className={`p-6 rounded-2xl border text-sm font-bold leading-relaxed mb-8 ${
            isDark ? 'bg-amber-500/10 border-amber-500/20 text-amber-300' : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}>
            Solicite uma cotação e receba uma análise técnica para encontrar a melhor solução para sua necessidade.
          </div>
          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-2xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all cursor-pointer inline-flex items-center gap-3 text-sm uppercase tracking-wider"
          >
            <span>Solicitar Cotação</span>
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
              onClick={() => handleObjectiveClick('Quero comprar um carregador')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-amber-500/20 hover:border-amber-400 hover:bg-amber-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-amber-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Compra de Carregador</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-amber-300' : 'text-slate-900 group-hover:text-amber-700'}`}>
                Quero comprar um carregador
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-amber-400' : 'text-slate-600 group-hover:text-amber-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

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
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Instalação Residencial</span>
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
              onClick={() => handleObjectiveClick('Quero equipar um condomínio ou empresa')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-cyan-500/20 hover:border-cyan-400 hover:bg-cyan-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-cyan-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-cyan-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">Empresas &amp; Condomínios</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-900 group-hover:text-cyan-700'}`}>
                Quero equipar um condomínio ou empresa
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-cyan-400' : 'text-slate-600 group-hover:text-cyan-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero implantar um eletroposto')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-indigo-500/20 hover:border-indigo-400 hover:bg-indigo-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-indigo-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Eletroposto</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-indigo-300' : 'text-slate-900 group-hover:text-indigo-700'}`}>
                Quero implantar um eletroposto
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-indigo-400' : 'text-slate-600 group-hover:text-indigo-600'}`}>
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
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Serviços Técnicos</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-purple-300' : 'text-slate-900 group-hover:text-purple-700'}`}>
                Já tenho um carregador e preciso de instalação ou manutenção
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-purple-400' : 'text-slate-600 group-hover:text-purple-600'}`}>
                <span>Iniciar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => handleObjectiveClick('Quero ser parceiro da E Future')}
              className={`p-6 rounded-2xl border transition-all text-left group cursor-pointer flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-900 border-emerald-500/20 hover:border-emerald-400 hover:bg-emerald-500/10'
                  : 'bg-slate-50 border-slate-300 hover:border-emerald-500 hover:bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">Parcerias</span>
              </div>
              <p className={`text-sm font-bold transition-colors ${isDark ? 'text-white group-hover:text-emerald-300' : 'text-slate-900 group-hover:text-emerald-700'}`}>
                Quero ser parceiro da E Future
              </p>
              <div className={`mt-4 text-xs font-semibold flex items-center gap-1 ${isDark ? 'text-slate-400 group-hover:text-emerald-400' : 'text-slate-600 group-hover:text-emerald-600'}`}>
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
