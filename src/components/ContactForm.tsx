import { useState } from 'react';
import { CheckCircle2, Phone, Mail, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ContactForm() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    solution: 'solar',
    segment: 'comercial',
    bill: '1000-5000',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contato"
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section CTA BANNER HEADER */}
        <div className={`p-10 sm:p-14 rounded-3xl border shadow-2xl mb-16 relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 border-white/10'
            : 'bg-gradient-to-r from-white via-slate-50 to-emerald-50 border-slate-200 shadow-xl'
        }`}>
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl text-left relative z-10 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
              Compromisso E Future
            </span>
            <h2 className={`font-display font-black text-3xl sm:text-5xl tracking-tight leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Vamos construir o futuro da energia juntos?
            </h2>
            <p className={`${isDark ? 'text-slate-300' : 'text-slate-600'} text-base sm:text-lg leading-relaxed`}>
              Independentemente do porte ou da complexidade, estamos preparados para desenvolver a solução ideal para sua necessidade.
            </p>
          </div>
        </div>

        {/* Form and Contact Info Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Credentials */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div>
              <h3 className={`font-display font-bold text-2xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Solicite uma Proposta Técnica
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Nossa equipe de engenharia e atendimento especializado analisará sua demanda e apresentará uma solução dimensionada com precisão.
              </p>
            </div>

            <div className="space-y-4">
              <div className={`flex items-center gap-4 p-4 rounded-2xl border ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Retorno Ágil</h4>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Atendimento e análise inicial com rapidez e objetividade.</p>
                </div>
              </div>

              <div className={`flex items-center gap-4 p-4 rounded-2xl border ${
                isDark ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Garantia de Qualidade</h4>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Responsabilidade total da concepção ao comissionamento.</p>
                </div>
              </div>
            </div>

            <div className={`pt-6 border-t space-y-3 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              <a href="mailto:contato@efuture.com.br" className={`flex items-center gap-3 transition-colors text-sm font-medium ${isDark ? 'text-slate-300 hover:text-emerald-400' : 'text-slate-700 hover:text-emerald-600'}`}>
                <Mail className="w-4 h-4 text-emerald-400" /> contato@efuture.com.br
              </a>
              <a href="tel:+5511999999999" className={`flex items-center gap-3 transition-colors text-sm font-medium ${isDark ? 'text-slate-300 hover:text-emerald-400' : 'text-slate-700 hover:text-emerald-600'}`}>
                <Phone className="w-4 h-4 text-emerald-400" /> +55 (11) 99999-9999
              </a>
            </div>
          </div>

          {/* Right Column: High Performance Form */}
          <div className="lg:col-span-7">
            <div className={`p-8 sm:p-10 rounded-3xl border shadow-2xl relative ${
              isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white border-slate-200 shadow-xl'
            }`}>
              
              {isSubmitted ? (
                <div className="py-16 text-center space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mb-4 border border-emerald-500/30">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className={`font-display font-bold text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Solicitação Recebida com Sucesso!
                  </h3>
                  <p className={`text-sm max-w-md mx-auto leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    Sua solicitação de orçamento foi encaminhada diretamente à equipe técnica da E Future. Entraremos em contato em breve.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className={`px-6 py-3 rounded-xl border text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                        : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Enviar nova solicitação
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className={`font-display font-bold text-xl mb-2 pb-3 border-b ${
                    isDark ? 'text-white border-white/10' : 'text-slate-900 border-slate-200'
                  }`}>
                    Solicitar Orçamento
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2 text-left">
                      <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Nome Completo *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="Seu nome ou da sua empresa"
                        className={`w-full px-4 py-3.5 rounded-xl border focus:border-emerald-400 text-sm outline-none transition-colors ${
                          isDark
                            ? 'bg-slate-950 border-white/10 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>

                    <div className="space-y-2 text-left">
                      <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>E-mail Corporativo *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="seuemail@empresa.com"
                        className={`w-full px-4 py-3.5 rounded-xl border focus:border-emerald-400 text-sm outline-none transition-colors ${
                          isDark
                            ? 'bg-slate-950 border-white/10 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2 text-left">
                      <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Telefone / WhatsApp *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formState.phone}
                        onChange={handleInputChange}
                        placeholder="(11) 99999-9999"
                        className={`w-full px-4 py-3.5 rounded-xl border focus:border-emerald-400 text-sm outline-none transition-colors ${
                          isDark
                            ? 'bg-slate-950 border-white/10 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>

                    <div className="space-y-2 text-left">
                      <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Solução Desejada *</label>
                      <select
                        name="solution"
                        value={formState.solution}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3.5 rounded-xl border focus:border-emerald-400 text-sm outline-none transition-colors ${
                          isDark
                            ? 'bg-slate-950 border-white/10 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      >
                        <option value="solar">Energia Solar Fotovoltaica</option>
                        <option value="bess">BESS & Armazenamento</option>
                        <option value="mobilidade">Mobilidade Elétrica (Carregadores)</option>
                        <option value="instalacoes">Instalações & Média/Alta Tensão</option>
                        <option value="outros">Consultoria & Outros</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 text-left">
                    <label className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Detalhes do Projeto / Mensagem</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Descreva brevemente sua necessidade ou o consumo mensal atual..."
                      className={`w-full px-4 py-3.5 rounded-xl border focus:border-emerald-400 text-sm outline-none transition-colors resize-none ${
                        isDark
                          ? 'bg-slate-950 border-white/10 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.3)] transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Enviando...</span>
                    ) : (
                      <>
                        <span>Solicitar Proposta Técnica</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
