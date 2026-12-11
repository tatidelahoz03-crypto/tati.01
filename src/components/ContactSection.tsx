import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import type { PortfolioCategory } from '../data/portfolioData';

interface ContactSectionProps {
  selectedService: PortfolioCategory;
  onChangeService: (category: PortfolioCategory) => void;
  onNavigatePortfolio: () => void;
}

const SERVICE_OPTIONS: { id: PortfolioCategory; label: string }[] = [
  { id: 'branding', label: 'Branding & BrandBook' },
  { id: 'ilustraciones', label: 'Ilustraciones & Patrones' },
  { id: 'redes-sociales', label: 'Redes Sociales' },
  { id: 'flyer', label: 'Flyer & Empaques' },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
  onChangeService,
  onNavigatePortfolio,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [service, setService] = useState<PortfolioCategory>(selectedService);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  const contactEmail = 'contacto@tatianadelahoz.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Por favor completa tu nombre, correo y detalles del proyecto.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Ingresa una dirección de correo electrónico válida.');
      return;
    }

    setSubmitted(true);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg(null);
  };

  return (
    <section id="contacto" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Columna izquierda: Invitación a contactar */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#465F6C] mb-2">
                04. Contacto Directo
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123244] [text-wrap:balance] leading-tight mb-4">
                Hagamos realidad la identidad visual de tu marca.
              </h2>
              <p className="text-[15px] text-[#123244]/80 leading-relaxed">
                ¿Necesitas un BrandBook completo, ilustraciones exclusivas, piezas para
                redes sociales o flyers que destaquen? Cuéntame tu idea y construyamos un
                universo visual coherente.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#123244]/12 p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#EBF1ED] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#123244]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#465F6C]">Correo profesional</p>
                    <p className="text-sm font-semibold text-[#123244] truncate">
                      {contactEmail}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#123244]/15 bg-[#F8F6EE] text-xs font-semibold text-[#123244] hover:bg-[#B7D1C0]/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#123244]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="border-t border-[#123244]/10 pt-3.5 flex items-center justify-between text-xs text-[#465F6C]">
                <span>Especialidades</span>
                <span className="font-medium text-[#123244]">
                  Branding · Ilustración · Redes · Flyer
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onNavigatePortfolio}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123244] hover:text-[#1a455d] underline underline-offset-4 cursor-pointer"
            >
              <span>Volver a explorar el portafolio</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Columna derecha: Formulario funcional */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#123244]/12 p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#B7D1C0]/60 mx-auto flex items-center justify-center">
                    <CheckCircle2
                      className="w-7 h-7 text-[#123244]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#123244]">
                    ¡Mensaje recibido, {name}!
                  </h3>
                  <p className="text-sm text-[#123244]/80 max-w-md mx-auto leading-relaxed">
                    Tu solicitud sobre{' '}
                    <strong className="font-semibold text-[#123244]">
                      {SERVICE_OPTIONS.find((s) => s.id === service)?.label}
                    </strong>{' '}
                    ha sido registrada. Tatiana de la Hoz se pondrá en contacto contigo al
                    correo <span className="font-medium">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl border border-[#123244]/20 bg-[#F8F6EE] text-xs font-semibold text-[#123244] hover:bg-[#B7D1C0]/40 transition-colors cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-xs font-semibold text-[#123244] mb-2"
                    >
                      ¿Qué categoría necesitas?
                    </label>
                    <div
                      id="service-select"
                      className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                    >
                      {SERVICE_OPTIONS.map((opt) => {
                        const isSelected = service === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setService(opt.id);
                              onChangeService(opt.id);
                            }}
                            className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-150 text-center cursor-pointer ${
                              isSelected
                                ? 'bg-[#123244] text-[#F8F6EE] border-[#123244]'
                                : 'bg-[#F8F6EE]/60 text-[#123244]/80 border-[#123244]/15 hover:bg-[#EBF1ED]'
                            }`}
                          >
                            {opt.label.split(' ')[0]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#123244] mb-1.5"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Laura Gómez"
                        className="w-full rounded-xl border border-[#123244]/20 bg-[#F8F6EE]/50 px-4 py-3 text-sm text-[#123244] placeholder:text-[#465F6C]/60 focus:outline-none focus:border-[#123244] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#123244] mb-1.5"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@marca.com"
                        className="w-full rounded-xl border border-[#123244]/20 bg-[#F8F6EE]/50 px-4 py-3 text-sm text-[#123244] placeholder:text-[#465F6C]/60 focus:outline-none focus:border-[#123244] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#123244] mb-1.5"
                    >
                      Cuéntame sobre tu proyecto
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe tu marca, objetivos y las piezas gráficas que deseas desarrollar..."
                      className="w-full rounded-xl border border-[#123244]/20 bg-[#F8F6EE]/50 px-4 py-3 text-sm text-[#123244] placeholder:text-[#465F6C]/60 focus:outline-none focus:border-[#123244] focus:bg-white transition-colors resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl bg-[#123244]/5 border border-[#123244]/20 px-4 py-3 text-xs font-medium text-[#123244]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs text-[#465F6C]">
                      Categoría seleccionada:{' '}
                      <strong className="text-[#123244]">
                        {SERVICE_OPTIONS.find((s) => s.id === service)?.label}
                      </strong>
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#123244] text-[#F8F6EE] text-sm font-semibold hover:bg-[#1a455d] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Enviar solicitud</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
