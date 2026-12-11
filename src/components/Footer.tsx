import React from 'react';
import { BRAND_PDF_PATH } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#123244]/12 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-xl font-semibold text-[#123244]">
            Tatiana de la Hoz
          </p>
          <p className="text-xs text-[#465F6C] mt-1">
            Creadora de Contenidos Digitales · Branding, Ilustración, Redes y Flyers
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#123244]/80"
        >
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('inicio');
            }}
            className="hover:text-[#123244] transition-colors"
          >
            Inicio
          </a>
          <a
            href="#portafolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('portafolio');
            }}
            className="hover:text-[#123244] transition-colors"
          >
            Portafolio
          </a>
          <a
            href="#servicios"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('servicios');
            }}
            className="hover:text-[#123244] transition-colors"
          >
            Servicios
          </a>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contacto');
            }}
            className="hover:text-[#123244] transition-colors"
          >
            Contacto
          </a>
          <a
            href={BRAND_PDF_PATH}
            download="BrandBook_SUKHA_Tatiana_de_la_Hoz.pdf"
            className="hover:text-[#123244] underline underline-offset-4 transition-colors"
          >
            BrandBook PDF
          </a>
        </nav>

        <p className="text-xs text-[#465F6C]">
          © 2026 Tatiana de la Hoz. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};
