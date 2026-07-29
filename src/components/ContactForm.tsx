import { useState } from 'react';
import { CheckCircle2, Phone, Mail, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ContactForm() {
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
    <section id="contato" className="py-24 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section 7 CTA BANNER HEADER */}
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 border border-white/10 shadow-2xl mb-16 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl text-left relative z-10 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest">
              Compromisso E Future
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              Vamos construir o futuro da energia juntos?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Independentemente do porte ou da complexidade, estamos preparados para desenvolver a solução ideal para sua necessidade.
            </p>
          </div>
        </div>

        {/* Form and Contact Info Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Credentials */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div>
              <h3 className="font-display font-bold text-2xl text-white mb-4">
                Solicite uma Proposta Técnica
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Nossa equipe de engenharia e atendimento especializado analisará sua demanda e apresentará uma solução dimensionada com precisão.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Retorno Ágil</h4>
                  <p className="text-xs text-slate-400">Atendimento e análise inicial com rapidez e objetividade.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Garantia de Qualidade</h4>
                  <p className="text-xs text-slate-400">Responsabilidade total da concepção ao comissionamento.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <a href="mailto:contato@efuture.com.br" className="flex items-center gap-3 text-slate-300 hover:text-emerald-400 transition-colors text-sm font-medium">
                <Mail className="w-4 h-4 text-emerald-400" /> contato@efuture.com.br
              </a>
              <a href="tel:+5511999999999" className="flex items-center gap-3 text-slate-300 hover:text-emerald-400 transition-colors text-sm font-medium">
                <Phone className="w-4 h-4 text-emerald-400" /> +55 (11) 99999-9999
              </a>
            </div>
          </div>

          {/* Right Column: High Performance Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/80 border border-white/10 shadow-2xl relative">
              
              {isSubmitted ? (
                <div className="py-16 text-center space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mb-4 border border-emerald-500/30">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">Solicitação Recebida com Sucesso!</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                    Sua solicitação de orçamento foi encaminhada diretamente à equipe técnica da E Future. Entraremos em contato em breve.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Enviar nova solicitação
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="font-display font-bold text-xl text-white mb-2 pb-3 border-b border-white/10">
                    Solicitar Orçamento
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nome Completo *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="Seu nome ou da sua empresa"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 focus:border-emerald-400 text-white text-sm outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2 text-left">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">E-mail Corporativo *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="seuemail@empresa.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 focus:border-emerald-400 text-white text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Telefone / WhatsApp *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formState.phone}
                        onChange={handleInputChange}
                        placeholder="(11) 99999-9999"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 focus:border-emerald-400 text-white text-sm outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2 text-left">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Solução Desejada</label>
                      <select
                        name="solution"
                        value={formState.solution}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 focus:border-emerald-400 text-white text-sm outline-none transition-colors cursor-pointer"
                      >
                        <option value="solar">Energia Solar</option>
                        <option value="instalacoes">Instalações Elétricas</option>
                        <option value="bess">BESS (Armazenamento)</option>
                        <option value="mobilidade">Mobilidade Elétrica (EV)</option>
                        <option value="mercado-livre">Mercado Livre de Energia</option>
                        <option value="investimentos">Investimentos em Energia</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Segmento</label>
                      <select
                        name="segment"
                        value={formState.segment}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 focus:border-emerald-400 text-white text-sm outline-none transition-colors cursor-pointer"
                      >
                        <option value="residencial">Residência</option>
                        <option value="comercial">Empresa / Comércio</option>
                        <option value="industrial">Indústria</option>
                        <option value="hospitalar">Hospital / Saúde</option>
                        <option value="agronegocio">Agronegócio</option>
                        <option value="condominio">Condomínio</option>
                        <option value="logistica">Centro Logístico</option>
                        <option value="infraestrutura">Infraestrutura</option>
                      </select>
                    </div>

                    <div className="space-y-2 text-left">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estimativa de Investimento / Gasto</label>
                      <select
                        name="bill"
                        value={formState.bill}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 focus:border-emerald-400 text-white text-sm outline-none transition-colors cursor-pointer"
                      >
                        <option value="under-2000">Até R$ 2.000 / mês</option>
                        <option value="2000-10000">R$ 2.000 a R$ 10.000 / mês</option>
                        <option value="10000-50000">R$ 10.000 a R$ 50.000 / mês</option>
                        <option value="above-50000">Acima de R$ 50.000 / mês</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 text-left">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Descrição do Projeto</label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Descreva detalhes como localização, prazos desejados ou especificações técnicas..."
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 focus:border-emerald-400 text-white text-sm outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Green CTA Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl text-base font-black text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_25px_rgba(52,211,153,0.3)] hover:shadow-[0_0_35px_rgba(52,211,153,0.5)] transition-all flex items-center justify-center gap-3 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Enviando solicitação...</span>
                    ) : (
                      <>
                        <span>Solicitar Orçamento</span>
                        <ArrowRight className="w-5 h-5 text-slate-950" />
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
