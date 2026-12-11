import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, User } from 'lucide-react';
import { PROFILE_PHOTO_PATH } from '../data/portfolioData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="inicio" className="pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Columna izquierda: Jerarquía tipográfica y llamada a la acción */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium text-[#465F6C] tracking-wide mb-4">
              Creadora de Contenidos Digitales · Branding &amp; Dirección Visual
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-[#123244] [text-wrap:balance] mb-6">
              Diseño visual artesanal que conecta con las emociones.
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.7] text-[#123244]/80 max-w-xl mb-8">
              Soy <strong className="font-semibold text-[#123244]">Tatiana de la Hoz</strong>.
              Transformo la esencia de marcas y emprendimientos en identidades memorables,
              ilustraciones lineales, piezas para redes sociales y flyers listos para cautivar.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('portafolio')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#123244] text-[#F8F6EE] text-sm font-semibold hover:bg-[#1b465e] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123244]"
              >
                <span>Ver Portafolio</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contacto')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-[#123244]/25 bg-white text-[#123244] text-sm font-semibold hover:bg-[#B7D1C0]/35 hover:border-[#123244]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123244]"
              >
                <span>Contactar</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Columna derecha: Foto de perfil de Tatiana de la Hoz */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:h-full min-h-[360px] sm:min-h-[420px]">
              {/* Marco decorativo Verde nube */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 sm:-inset-3 rounded-3xl bg-[#B7D1C0]/45 translate-x-2 translate-y-2"
              />
              <div className="relative h-full w-full rounded-2xl bg-white p-3 border border-[#123244]/12 flex flex-col">
                <div className="relative flex-1 min-h-[320px] rounded-xl overflow-hidden bg-[#EBF1ED]">
                  {!imgError ? (
                    <img
                      src={PROFILE_PHOTO_PATH}
                      alt="Retrato profesional de Tatiana de la Hoz, creadora de contenidos digitales"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="absolute inset-0 w-full h-full object-cover object-[50%_42%] rotate-90 scale-[1.22]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EBF1ED] text-[#123244]">
                      <User className="w-12 h-12 text-[#8CA996] mb-3" />
                      <p className="font-display text-lg">Tatiana de la Hoz</p>
                      <p className="text-xs text-[#123244]/70 mt-1">
                        Creadora de Contenidos Digitales
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#123244]/75">
                  <span className="font-medium text-[#123244]">Tatiana de la Hoz</span>
                  <span>Portafolio Creativo · 2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Franja inferior de métricas / especialidades (ancho completo debajo del split) */}
        <div className="mt-12 sm:mt-16 border-y border-[#123244]/12 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="flex flex-col">
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#123244] tabular-nums">
              04
            </span>
            <span className="text-xs sm:text-sm text-[#465F6C] mt-1">
              Categorías creativas integradas
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#123244] tabular-nums">
              05 Págs.
            </span>
            <span className="text-xs sm:text-sm text-[#465F6C] mt-1">
              BrandBook SUKHA montado
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#123244] tabular-nums">
              12 Piezas
            </span>
            <span className="text-xs sm:text-sm text-[#465F6C] mt-1">
              Diseños listos para explorar
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#123244] tabular-nums">
              100%
            </span>
            <span className="text-xs sm:text-sm text-[#465F6C] mt-1">
              Adaptado a digital e impreso
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
