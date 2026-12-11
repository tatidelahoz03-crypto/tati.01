import React, { useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { BRAND_COLORS } from '../data/portfolioData';

interface AboutBrandSystemProps {
  onOpenPdfModal: () => void;
}

export const AboutBrandSystem: React.FC<AboutBrandSystemProps> = ({
  onOpenPdfModal,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1800);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1800);
    }
  };

  return (
    <section id="sobre-mi" className="py-16 sm:py-20 bg-white border-y border-[#123244]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Columna izquierda: Perfil y enfoque visual */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#465F6C] mb-3">
              01. Sobre Tatiana &amp; Sistema Visual
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123244] [text-wrap:balance] leading-tight mb-5">
              Un universo visual sutil, artesanal y reconocible.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#123244]/80 mb-5">
              Cada proyecto parte de escuchar la historia detrás de la marca para
              traducirla en un lenguaje visual coherente. Tomando como caso insignia el
              rediseño integral del BrandBook de{' '}
              <strong className="font-semibold text-[#123244]">
                SUKHA Cookies &amp; Cakes
              </strong>
              , combino amplio espacio en blanco, trazos lineales delicados y una paleta
              serena que transmite cercanía y confianza.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenPdfModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EBF1ED] text-[#123244] border border-[#123244]/15 text-xs font-semibold hover:bg-[#B7D1C0]/60 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Ver BrandBook Original (5 págs.)</span>
              </button>
            </div>
          </div>

          {/* Columna derecha: Paleta cromática interactiva y jerarquía tipográfica */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-display text-xl font-semibold text-[#123244]">
                  Paleta Cromática del Sistema
                </h3>
                <span className="text-xs text-[#465F6C]">
                  Haz clic en un color para copiar su código
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {BRAND_COLORS.map((color) => {
                  const isCopied = copiedHex === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => handleCopyHex(color.hex)}
                      className="group text-left rounded-xl border border-[#123244]/12 bg-[#F8F6EE]/60 p-3.5 hover:border-[#123244]/35 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123244]"
                    >
                      <div
                        className="w-full h-16 rounded-lg border border-[#123244]/10 mb-3 flex items-end justify-end p-2"
                        style={{ backgroundColor: color.hex }}
                      >
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded ${
                            color.lightText
                              ? 'bg-white/15 text-[#F8F6EE]'
                              : 'bg-[#123244]/10 text-[#123244]'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 opacity-75 group-hover:opacity-100" aria-hidden="true" />
                              <span className="tabular-nums">{color.hex}</span>
                            </>
                          )}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#123244]">
                        {color.name}
                      </p>
                      <p className="text-[11px] text-[#465F6C] leading-snug mt-0.5">
                        {color.role}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Jerarquía tipográfica */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#123244]/10">
              <div className="py-3">
                <p className="text-[11px] font-semibold tracking-wider text-[#465F6C] mb-1">
                  Tipografía Principal · Títulos
                </p>
                <p className="font-display text-2xl text-[#123244] mb-1">
                  Playfair Display
                </p>
                <p className="text-xs text-[#465F6C] leading-relaxed">
                  Aporta elegancia editorial, calidez y protagonismo en encabezados y frases
                  destacadas.
                </p>
              </div>
              <div className="py-3">
                <p className="text-[11px] font-semibold tracking-wider text-[#465F6C] mb-1">
                  Tipografía Secundaria · Textos
                </p>
                <p className="text-2xl font-medium text-[#123244] mb-1">
                  Montserrat
                </p>
                <p className="text-xs text-[#465F6C] leading-relaxed">
                  Mantiene la lectura clara, limpia y ordenada en descripciones, datos y
                  botones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
