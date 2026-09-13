import { ArrowLeft, PackageCheck } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import MateriaisEletricosSection from '../MateriaisEletricosSection';

interface MateriaisEletricosPageProps {
  onBack: () => void;
  onContactClick: () => void;
}

export default function MateriaisEletricosPage({ onBack, onContactClick }: MateriaisEletricosPageProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen pt-28 pb-20 relative overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'
    }`}>
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Back Button */}
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition-all mb-8 group cursor-pointer ${
            isDark
              ? 'bg-slate-900/80 border-white/10 text-slate-300 hover:text-white hover:border-emerald-500/40'
              : 'bg-white border-slate-300 text-slate-700 hover:text-slate-900 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-wider">Voltar ao Início</span>
        </button>

        {/* Page Header */}
        <div className="mb-4">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 ${
            isDark ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-emerald-100 border border-emerald-300 text-emerald-900'
          }`}>
            <PackageCheck className="w-4 h-4" />
            <span>Suprimentos & Materiais Elétricos</span>
          </div>
        </div>

        {/* Section Component with All Content, Cards & CTA */}
        <MateriaisEletricosSection onContactClick={onContactClick} showIntroHeader={true} />
      </div>
    </div>
  );
}
