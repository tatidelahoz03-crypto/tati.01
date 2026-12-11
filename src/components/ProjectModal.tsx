import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Download, X } from 'lucide-react';
import {
  BRAND_PDF_PATH,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolioData';
import { SukhaArtwork } from './SukhaArtwork';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onRequestSimilar: (category: PortfolioCategory) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#123244]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F8F6EE] border border-[#123244]/15 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#F8F6EE]/95 backdrop-blur-xs border-b border-[#123244]/10">
          <div className="flex items-center gap-2 text-xs text-[#465F6C]">
            <span className="font-semibold text-[#123244]">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista de proyecto"
            className="w-10 h-10 rounded-lg border border-[#123244]/15 bg-white text-[#123244] hover:bg-[#B7D1C0]/40 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#123244]/12 bg-white">
            <SukhaArtwork type={project.artworkType} expanded />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#123244] leading-tight mb-3"
              >
                {project.title}
              </h3>
              <p className="text-sm text-[#123244]/80 leading-relaxed">
                {project.brief}
              </p>
            </div>

            <div className="border-t border-[#123244]/10 pt-4">
              <p className="text-xs font-semibold text-[#465F6C] mb-2.5">
                Entregables incluidos
              </p>
              <ul className="space-y-2">
                {project.deliverables.map((del) => (
                  <li
                    key={del}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#123244]/85"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#8CA996] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#123244]/10 pt-4">
              <p className="text-xs font-semibold text-[#465F6C] mb-2.5">
                Paleta aplicada
              </p>
              <div className="flex flex-wrap gap-3">
                {project.palette.map((color) => (
                  <div key={color.hex} className="flex items-center gap-2 text-xs">
                    <span
                      className="w-5 h-5 rounded-full border border-[#123244]/15"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="font-medium text-[#123244]">{color.name}</span>
                    <span className="text-[#465F6C] tabular-nums">{color.hex}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  const cat = project.category;
                  onClose();
                  onRequestSimilar(cat);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#123244] text-[#F8F6EE] text-sm font-semibold hover:bg-[#1a455d] transition-colors cursor-pointer"
              >
                <span>Solicitar un proyecto similar</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PdfViewerModalProps {
  open: boolean;
  onClose: () => void;
}

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#123244]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[88vh] rounded-2xl bg-[#F8F6EE] border border-[#123244]/15 shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 bg-white border-b border-[#123244]/10">
          <div>
            <h3
              id="pdf-modal-title"
              className="font-display text-lg font-semibold text-[#123244]"
            >
              BrandBook SUKHA Cookies &amp; Cakes (5 páginas)
            </h3>
            <p className="text-xs text-[#465F6C]">
              Archivo original diseñado y montado en el portafolio
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={BRAND_PDF_PATH}
              download="BrandBook_SUKHA_Tatiana_de_la_Hoz.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#123244] text-[#F8F6EE] text-xs font-semibold hover:bg-[#1a455d] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Descargar PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar visor PDF"
              className="w-9 h-9 rounded-lg border border-[#123244]/15 bg-[#F8F6EE] text-[#123244] hover:bg-[#B7D1C0]/40 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#EBF1ED] p-3 sm:p-4">
          <object
            data={BRAND_PDF_PATH}
            type="application/pdf"
            className="w-full h-full rounded-xl border border-[#123244]/10 bg-white"
          >
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <p className="font-display text-xl text-[#123244] mb-2">
                Vista previa integrada no disponible en este navegador
              </p>
              <p className="text-sm text-[#465F6C] mb-5 max-w-md">
                Puedes descargar directamente el BrandBook de 5 páginas para revisarlo en
                alta resolución.
              </p>
              <a
                href={BRAND_PDF_PATH}
                download="BrandBook_SUKHA_Tatiana_de_la_Hoz.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#123244] text-[#F8F6EE] text-sm font-semibold hover:bg-[#1a455d] transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Descargar BrandBook PDF</span>
              </a>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
};
