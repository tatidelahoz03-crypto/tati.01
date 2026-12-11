import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OrganicWaveTop } from './SukhaArtwork';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'portafolio', label: 'Portafolio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'contacto', label: 'Contacto' },
];

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F6EE]/95 backdrop-blur-sm border-b border-[#123244]/10">
      <OrganicWaveTop />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zona 1: Wordmark único */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('inicio');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#123244] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123244]"
        >
          Tatiana de la Hoz
        </a>

        {/* Zona 2: Enlaces de navegación */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#123244]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#123244] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#123244] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123244]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción principal + menú móvil */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contacto')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide rounded-lg bg-[#123244] text-[#F8F6EE] hover:bg-[#1a455d] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123244]"
          >
            Contactar
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#123244]/15 text-[#123244] hover:bg-[#B7D1C0]/30 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#123244]/10 bg-[#F8F6EE] px-5 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#123244] hover:bg-[#B7D1C0]/30 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('contacto')}
            className="w-full mt-2 py-3 px-4 rounded-lg bg-[#123244] text-[#F8F6EE] text-sm font-semibold hover:bg-[#1a455d] transition-colors cursor-pointer"
          >
            Contactar
          </button>
        </div>
      )}
    </header>
  );
};
