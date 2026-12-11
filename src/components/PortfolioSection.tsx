import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, FileText } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  PORTFOLIO_ITEMS,
  type FilterCategory,
  type PortfolioItem,
} from '../data/portfolioData';
import { SukhaArtwork } from './SukhaArtwork';

interface PortfolioSectionProps {
  activeCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  onOpenProject: (item: PortfolioItem) => void;
  onOpenPdfModal: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenProject,
  onOpenPdfModal,
}) => {
  const filteredItems =
    activeCategory === 'todas'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="portafolio" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Encabezado de sección + filtros interactivos */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#465F6C] mb-2">
              02. Portafolio Seleccionado
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123244] [text-wrap:balance] leading-tight">
              Diseños montados por categoría
            </h2>
            <p className="text-[15px] text-[#123244]/75 mt-2 max-w-xl leading-relaxed">
              Explora las cuatro disciplinas clave del portafolio: Branding,
              Ilustraciones, Redes Sociales y Flyers desarrollados con consistencia visual.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Pestañas interactivas de filtro (4 categorías + Todas) */}
            <div
              role="tablist"
              aria-label="Filtrar portafolio por categoría"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-white border border-[#123244]/12"
            >
              {CATEGORY_OPTIONS.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#123244] ${
                      isActive
                        ? 'bg-[#123244] text-[#F8F6EE]'
                        : 'text-[#123244]/75 hover:text-[#123244] hover:bg-[#EBF1ED]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Grilla de piezas */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const spanClass =
                activeCategory === 'todas' && item.featured
                  ? 'md:col-span-2 lg:col-span-1'
                  : '';

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`group rounded-2xl bg-white border border-[#123244]/12 overflow-hidden flex flex-col hover:border-[#123244]/30 hover:-translate-y-1 transition-all duration-200 ${spanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(item)}
                    className="w-full text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#123244]"
                  >
                    {/* Montaje visual de la pieza */}
                    <div className="relative w-full overflow-hidden border-b border-[#123244]/10">
                      <SukhaArtwork type={item.artworkType} />
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-[#123244] text-[#F8F6EE] text-[11px] font-medium px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ampliar</span>
                      </div>
                    </div>

                    {/* Contenido editorial limpio (Zero-Pill metadata) */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#465F6C] mb-2">
                          <span className="font-semibold text-[#123244]">
                            {item.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.client}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.year}</span>
                        </div>

                        <h3 className="font-display text-xl font-semibold text-[#123244] leading-snug mb-2 group-hover:text-[#1a455d] transition-colors">
                          {item.title}
                        </h3>

                        <p className="text-sm text-[#123244]/75 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-[#123244]/10 flex items-center justify-between text-xs font-semibold text-[#123244]">
                        <span>Ver detalles del diseño</span>
                        <span className="inline-flex items-center gap-1.5">
                          {item.palette.map((c) => (
                            <span
                              key={c.hex}
                              title={`${c.name} (${c.hex})`}
                              className="w-3 h-3 rounded-full border border-[#123244]/15"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Barra de acceso directo al PDF original montado */}
        <div className="mt-10 rounded-2xl bg-[#EBF1ED] border border-[#123244]/12 px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-semibold text-[#123244]">
              Manual Completo: BrandBook SUKHA Cookies &amp; Cakes
            </p>
            <p className="text-xs sm:text-sm text-[#465F6C] mt-0.5">
              Documento fuente de 5 páginas con identidad visual, esencia, tipografías,
              recursos gráficos y aplicaciones reales.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPdfModal}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#123244] text-[#F8F6EE] text-xs font-semibold hover:bg-[#1a455d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Abrir PDF Completo</span>
          </button>
        </div>
      </div>
    </section>
  );
};
