/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutBrandSystem } from './components/AboutBrandSystem';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { PdfViewerModal, ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import type {
  FilterCategory,
  PortfolioCategory,
  PortfolioItem,
} from './data/portfolioData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('todas');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [contactService, setContactService] = useState<PortfolioCategory>('branding');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestSimilar = (category: PortfolioCategory) => {
    setContactService(category);
    scrollToSection('contacto');
  };

  const handleFilterFromService = (category: FilterCategory) => {
    setActiveCategory(category);
    scrollToSection('portafolio');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6EE] text-[#123244]">
      <Header onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero onNavigate={scrollToSection} />

        <AboutBrandSystem onOpenPdfModal={() => setPdfModalOpen(true)} />

        <PortfolioSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenProject={setSelectedProject}
          onOpenPdfModal={() => setPdfModalOpen(true)}
        />

        <ServicesSection
          onSelectServiceForContact={handleRequestSimilar}
          onFilterPortfolio={handleFilterFromService}
        />

        <ContactSection
          selectedService={contactService}
          onChangeService={setContactService}
          onNavigatePortfolio={() => scrollToSection('portafolio')}
        />
      </main>

      <Footer onNavigate={scrollToSection} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />

      <PdfViewerModal open={pdfModalOpen} onClose={() => setPdfModalOpen(false)} />
    </div>
  );
}
