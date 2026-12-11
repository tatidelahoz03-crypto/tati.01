import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  SERVICES_LIST,
  type FilterCategory,
  type PortfolioCategory,
} from '../data/portfolioData';
import {
  CupcakeIcon,
  HeartLineIcon,
  PipingBagIcon,
  SukhaFlameMark,
} from './SukhaArtwork';

interface ServicesSectionProps {
  onSelectServiceForContact: (category: PortfolioCategory) => void;
  onFilterPortfolio: (category: FilterCategory) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
  onFilterPortfolio,
}) => {
  const renderIcon = (iconType: (typeof SERVICES_LIST)[number]['iconType']) => {
    switch (iconType) {
      case 'logo':
        return <SukhaFlameMark color="#123244" className="w-7 h-7" />;
      case 'cupcake':
        return <CupcakeIcon color="#123244" className="w-7 h-7" />;
      case 'social':
        return <HeartLineIcon color="#123244" className="w-7 h-7" />;
      case 'package':
        return <PipingBagIcon color="#123244" className="w-7 h-7" />;
    }
  };

  return (
    <section
      id="servicios"
      className="py-16 sm:py-24 bg-white border-y border-[#123244]/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#465F6C] mb-2">
              03. Servicios &amp; Productos Creativos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123244] [text-wrap:balance] leading-tight">
              Soluciones visuales listas para tu marca
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#123244]/75 max-w-md leading-relaxed">
            Desde el concepto y manual de identidad hasta los empaques, ilustraciones y
            publicaciones diarias que dan vida a tu proyecto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.number}
              className="rounded-2xl bg-[#F8F6EE]/70 border border-[#123244]/12 p-6 sm:p-8 flex flex-col justify-between hover:border-[#123244]/30 transition-colors duration-200"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-13 h-13 rounded-xl bg-[#B7D1C0]/60 border border-[#8CA996]/30 flex items-center justify-center shrink-0">
                    {renderIcon(service.iconType)}
                  </div>
                  <span className="font-display text-xl font-semibold text-[#8CA996] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#123244] mb-1">
                  {service.title}
                </h3>
                <p className="text-xs font-medium text-[#465F6C] mb-3">
                  {service.subtitle}
                </p>
                <p className="text-sm text-[#123244]/80 leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2 border-t border-[#123244]/10 pt-4 mb-6">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#123244]/85"
                    >
                      <Check
                        className="w-4 h-4 text-[#8CA996] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectServiceForContact(service.category)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#123244] text-[#F8F6EE] text-xs font-semibold hover:bg-[#1a455d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Cotizar servicio</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onFilterPortfolio(service.category)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#123244]/20 bg-white text-[#123244] text-xs font-semibold hover:bg-[#EBF1ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Ver ejemplos</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
