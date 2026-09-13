import { 
  Zap, 
  Cpu, 
  Plug, 
  ShieldCheck, 
  Sliders, 
  Building2, 
  Globe, 
  Lightbulb, 
  Sun, 
  PackageCheck, 
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface MateriaisEletricosSectionProps {
  onContactClick?: () => void;
  showIntroHeader?: boolean;
}

export default function MateriaisEletricosSection({ 
  onContactClick,
  showIntroHeader = true 
}: MateriaisEletricosSectionProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const handleCtaClick = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      const contactElem = document.getElementById('contato');
      if (contactElem) {
        contactElem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const categories = [
    {
      id: 'distribuicao',
      emoji: '⚡',
      title: 'Distribuição e Transformação',
      icon: Zap,
      iconColor: isDark ? 'text-amber-400' : 'text-amber-600',
      iconBg: isDark ? 'bg-amber-500/10 border-amber-500/20' : 'bg-amber-50 border-amber-200',
      items: [
        'Painéis e quadros elétricos',
        'QGBT e CCM',
        'Cubículos de média tensão',
        'Materiais para cabines primárias'
      ]
    },
    {
      id: 'transformadores',
      emoji: '🔧',
      title: 'Transformadores',
      icon: Cpu,
      iconColor: isDark ? 'text-blue-400' : 'text-blue-600',
      iconBg: isDark ? 'bg-blue-500/10 border-blue-500/20' : 'bg-blue-50 border-blue-200',
      items: [
        'Transformadores de distribuição',
        'Transformadores a óleo e a seco',
        'Transformadores de média e alta tensão',
        'Acessórios e componentes para transformadores'
      ]
    },
    {
      id: 'cabos',
      emoji: '🔌',
      title: 'Cabos e Conexões',
      icon: Plug,
      iconColor: isDark ? 'text-cyan-400' : 'text-cyan-600',
      iconBg: isDark ? 'bg-cyan-500/10 border-cyan-500/20' : 'bg-cyan-50 border-cyan-200',
      items: [
        'Cabos e condutores',
        'Cabos de potência',
        'Cabos de média tensão',
        'Terminais e conectores',
        'Barramentos',
        'Emendas e terminações'
      ]
    },
    {
      id: 'protecao',
      emoji: '🛡️',
      title: 'Proteção e Seccionamento',
      icon: ShieldCheck,
      iconColor: isDark ? 'text-emerald-400' : 'text-emerald-600',
      iconBg: isDark ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-emerald-50 border-emerald-200',
      items: [
        'Disjuntores',
        'Fusíveis',
        'DPS e DR',
        'Relés de proteção',
        'Chaves seccionadoras',
        'Chaves fusíveis',
        'Para-raios'
      ]
    },
    {
      id: 'automacao',
      emoji: '⚙️',
      title: 'Comando e Automação',
      icon: Sliders,
      iconColor: isDark ? 'text-indigo-400' : 'text-indigo-600',
      iconBg: isDark ? 'bg-indigo-500/10 border-indigo-500/20' : 'bg-indigo-50 border-indigo-200',
      items: [
        'Contatores',
        'Relés',
        'Inversores de frequência',
        'Soft starters',
        'CLPs',
        'Sensores',
        'Fontes e componentes de comando'
      ]
    },
    {
      id: 'infraestrutura',
      emoji: '🏗️',
      title: 'Infraestrutura Elétrica',
      icon: Building2,
      iconColor: isDark ? 'text-orange-400' : 'text-orange-600',
      iconBg: isDark ? 'bg-orange-500/10 border-orange-500/20' : 'bg-orange-50 border-orange-200',
      items: [
        'Eletrocalhas',
        'Leitos',
        'Perfilados',
        'Eletrodutos',
        'Canaletas',
        'Conduletes',
        'Caixas e acessórios'
      ]
    },
    {
      id: 'aterramento',
      emoji: '🌎',
      title: 'Aterramento e Proteção',
      icon: Globe,
      iconColor: isDark ? 'text-teal-400' : 'text-teal-600',
      iconBg: isDark ? 'bg-teal-500/10 border-teal-500/20' : 'bg-teal-50 border-teal-200',
      items: [
        'Materiais para aterramento',
        'SPDA',
        'Barramentos de terra',
        'Hastes e conectores',
        'Equipamentos de proteção contra surtos'
      ]
    },
    {
      id: 'iluminacao',
      emoji: '💡',
      title: 'Iluminação e Utilidades',
      icon: Lightbulb,
      iconColor: isDark ? 'text-yellow-400' : 'text-yellow-600',
      iconBg: isDark ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-yellow-50 border-yellow-200',
      items: [
        'Luminárias',
        'Refletores',
        'Iluminação industrial',
        'Iluminação pública',
        'Iluminação de emergência',
        'Tomadas e interruptores'
      ]
    },
    {
      id: 'solucoes-energia',
      emoji: '☀️',
      title: 'Soluções em Energia',
      icon: Sun,
      iconColor: isDark ? 'text-yellow-500' : 'text-amber-600',
      iconBg: isDark ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-amber-50 border-amber-200',
      items: [
        'Equipamentos para energia solar',
        'BESS e armazenamento de energia',
        'Carregadores para veículos elétricos',
        'Infraestrutura para mobilidade elétrica'
      ]
    }
  ];

  return (
    <section id="materiais-eletricos" className="relative z-10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header & Intro */}
        {showIntroHeader && (
          <div className="mb-16">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 ${
              isDark ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-emerald-100 border border-emerald-300 text-emerald-800'
            }`}>
              <PackageCheck className="w-4 h-4" />
              <span>Linha Completa de Fornecimento</span>
            </div>

            <h2 className={`font-display font-black text-3xl sm:text-5xl tracking-tight leading-tight mb-8 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Materiais Elétricos
            </h2>

            <div className={`space-y-4 max-w-4xl text-base sm:text-lg leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              <p className="font-semibold text-emerald-400">
                A E Future comercializa todo tipo de material elétrico, além de oferecer instalação e soluções completas.
              </p>
              <p>
                Fornecemos materiais e equipamentos para baixa, média e alta tensão, atendendo instalações residenciais, comerciais, industriais, obras, integradores, instaladores, revendas e grandes projetos.
              </p>
              <p>
                Além da comercialização, nossa equipe atua com projetos, especificações técnicas, homologações junto às concessionárias, laudos, adequações e instalação, oferecendo uma solução completa para cada necessidade.
              </p>
            </div>
          </div>
        )}

        {/* Subtitle */}
        <div className="mb-10 flex items-center justify-between border-b pb-4 border-slate-700/40">
          <div>
            <h3 className={`font-display font-bold text-2xl sm:text-3xl ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Principais categorias
            </h3>
            <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Explore as linhas de suprimentos e equipamentos fornecidos pela E Future
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            <Layers className="w-3.5 h-3.5" />
            <span>9 Categorias de Suprimentos</span>
          </div>
        </div>

        {/* Categories Grid (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.id}
                className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between group ${
                  isDark
                    ? 'bg-slate-900/70 border-white/10 hover:border-emerald-500/40 hover:bg-slate-900/90 hover:shadow-[0_0_25px_rgba(52,211,153,0.12)]'
                    : 'bg-white border-slate-200 hover:border-emerald-400 hover:shadow-lg'
                }`}
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-start gap-3.5 mb-5">
                    <div className={`p-3 rounded-xl border flex-shrink-0 transition-transform group-hover:scale-110 ${cat.iconBg}`}>
                      <IconComponent className={`w-6 h-6 ${cat.iconColor}`} />
                    </div>
                    <div>
                      <span className="text-sm mr-1">{cat.emoji}</span>
                      <h4 className={`font-display font-bold text-lg leading-tight transition-colors ${
                        isDark ? 'text-white group-hover:text-emerald-400' : 'text-slate-900 group-hover:text-emerald-700'
                      }`}>
                        {cat.title}
                      </h4>
                      <span className={`text-[10px] uppercase font-bold tracking-widest mt-1 block ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                        {cat.items.length} itens catalogados
                      </span>
                    </div>
                  </div>

                  {/* Items List */}
                  <ul className="space-y-2.5 my-2">
                    {cat.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          isDark ? 'text-emerald-400' : 'text-emerald-600'
                        }`} />
                        <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`pt-4 mt-4 border-t text-[11px] font-semibold flex items-center justify-between ${
                  isDark ? 'border-white/5 text-slate-400' : 'border-slate-100 text-slate-500'
                }`}>
                  <span>Pronta entrega & Sob encomenda</span>
                  <span className="text-emerald-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Cotar <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Card Final de Destaque: Fornecimento Sob Demanda */}
        <div className={`p-8 sm:p-10 rounded-3xl border-2 transition-all duration-300 relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/60 border-emerald-500/40 shadow-[0_0_40px_rgba(52,211,153,0.15)]'
            : 'bg-gradient-to-br from-emerald-50/80 via-white to-cyan-50/80 border-emerald-400 shadow-xl'
        }`}>
          {/* Subtle Ambient Background Light */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Atendimento Especializado</span>
              </div>

              <h3 className={`font-display font-black text-2xl sm:text-4xl ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Fornecimento sob demanda
              </h3>

              <div className={`space-y-3 text-sm sm:text-base leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                <p className="font-semibold text-emerald-400">
                  Amplo portfólio de materiais e equipamentos elétricos, incluindo itens e especificações além das categorias apresentadas.
                </p>
                <p>
                  Envie sua lista de materiais e nossa equipe comercial cuidará da cotação e do fornecimento.
                </p>
                <p className={`font-bold italic text-base sm:text-lg pt-1 ${
                  isDark ? 'text-cyan-300' : 'text-cyan-800'
                }`}>
                  "Do material individual à solução completa: a E Future fornece, estrutura e executa."
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <button
                onClick={handleCtaClick}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 shadow-[0_0_30px_rgba(52,211,153,0.4)] hover:shadow-[0_0_40px_rgba(52,211,153,0.6)] transition-all cursor-pointer inline-flex items-center justify-center gap-3 text-sm uppercase tracking-wider transform hover:-translate-y-0.5"
              >
                <span>Solicitar orçamento</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className={`text-[11px] mt-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Atendimento rápido para empresas e profissionais
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
