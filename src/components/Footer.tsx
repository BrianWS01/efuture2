import { Mail } from 'lucide-react';

interface FooterProps {
  onNavigatePage?: (pageId: string) => void;
}

export default function Footer({ onNavigatePage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleSolutionClick = (pageId: string) => {
    if (onNavigatePage) {
      onNavigatePage(pageId);
    } else {
      const element = document.getElementById('solucoes');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-16 pb-8 relative overflow-hidden text-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12 text-left">
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div 
              onClick={() => {
                if (onNavigatePage) onNavigatePage('home');
                else scrollToSection('hero');
              }} 
              className="flex items-center gap-3 cursor-pointer group inline-flex"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 p-0.5 shadow-[0_0_15px_rgba(52,211,153,0.3)]">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <span className="font-display font-black text-emerald-400 text-sm">E</span>
                </div>
              </div>
              <span className="font-display font-black text-xl tracking-wider text-white">
                E FUTURE
              </span>
            </div>
            
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Projetamos, fornecemos, instalamos e entregamos soluções completas em infraestrutura energética para residências, empresas e indústrias em todo o Brasil.
            </p>

            <div className="flex gap-3">
              <a href="mailto:contato@efuture.com.br" className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-emerald-400 hover:border-emerald-400/40 transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Soluções Col */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs text-emerald-400 tracking-widest uppercase">Soluções</h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <button onClick={() => handleSolutionClick('energia-solar')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Energia Solar
                </button>
              </li>
              <li>
                <button onClick={() => handleSolutionClick('engenharia-instalacoes')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Engenharia e Instalações Elétricas
                </button>
              </li>
              <li>
                <button onClick={() => handleSolutionClick('materiais-eletricos')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Materiais Elétricos
                </button>
              </li>
              <li>
                <button onClick={() => handleSolutionClick('bess')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  BESS &amp; Armazenamento
                </button>
              </li>
              <li>
                <button onClick={() => handleSolutionClick('mobilidade-eletrica')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Infraestrutura para Mobilidade Elétrica
                </button>
              </li>
              <li>
                <button onClick={() => handleSolutionClick('carregadores-ev')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Carregadores para Veículos Elétricos
                </button>
              </li>
              <li>
                <button onClick={() => handleSolutionClick('mercado-livre')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Mercado Livre de Energia
                </button>
              </li>
            </ul>
          </div>

          {/* Navegação Col */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-xs text-emerald-400 tracking-widest uppercase">Institucional</h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <button onClick={() => handleSolutionClick('atendimento-nacional')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left font-semibold text-purple-400">
                  Atendimento Nacional
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('segmentos')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Segmentos
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('porque-efuture')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Diferenciais
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('experiencia')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Experiência
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('como-trabalhamos')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">
                  Como Trabalhamos
                </button>
              </li>
            </ul>
          </div>

          {/* Atendimento Col */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-xs text-emerald-400 tracking-widest uppercase">Atendimento</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Atuação em todo o Brasil</li>
              <li className="text-white font-semibold">contato@efuture.com.br</li>
              <li>Segunda a Sexta, 8h às 18h</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom info */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            &copy; {currentYear} E Future. Todos os direitos reservados.
          </div>
          <div className="font-medium text-slate-300">
            E Future &mdash; Soluções Inteligentes para Toda a Infraestrutura Energética.
          </div>
        </div>

      </div>
    </footer>
  );
}
