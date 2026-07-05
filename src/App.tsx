import React, { useState, useEffect } from 'react';
import { PageType, EquipmentItem, ProjectItem } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { EquipmentDetailModal } from './components/EquipmentDetailModal';
import { ProjectLightboxModal } from './components/ProjectLightboxModal';
import { AiHireAdvisorModal } from './components/AiHireAdvisorModal';

import { HomePage } from './pages/HomePage';
import { EquipmentPage } from './pages/EquipmentPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteInitialEquipmentId, setQuoteInitialEquipmentId] = useState<string | undefined>(undefined);
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState(false);

  // Scroll to top on page navigation
  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuoteModal = (equipmentId?: string) => {
    setQuoteInitialEquipmentId(equipmentId);
    setIsQuoteModalOpen(true);
  };

  const handleOpenQuoteModalWithItems = (ids: string[]) => {
    if (ids.length > 0) {
      setQuoteInitialEquipmentId(ids[0]);
    }
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Navigation */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        onOpenAiAdvisorModal={() => setIsAiAdvisorOpen(true)}
      />

      {/* Main Page Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenQuoteModal={handleOpenQuoteModal}
            onSelectEquipment={(eq) => setSelectedEquipment(eq)}
            onOpenAiAdvisorModal={() => setIsAiAdvisorOpen(true)}
          />
        )}

        {currentPage === 'equipment' && (
          <EquipmentPage
            onOpenQuoteModal={handleOpenQuoteModal}
            onSelectEquipment={(eq) => setSelectedEquipment(eq)}
            onOpenAiAdvisorModal={() => setIsAiAdvisorOpen(true)}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onSelectProject={(proj) => setSelectedProject(proj)}
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onOpenQuoteModal={() => handleOpenQuoteModal()}
          />
        )}

        {currentPage === 'privacy' && (
          <PrivacyPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === '404' && (
          <NotFoundPage
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Industrial Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
      />

      {/* Interactive Modals */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialEquipmentId={quoteInitialEquipmentId}
      />

      <EquipmentDetailModal
        equipment={selectedEquipment}
        onClose={() => setSelectedEquipment(null)}
        onRequestQuote={(id) => handleOpenQuoteModal(id)}
      />

      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={() => handleOpenQuoteModal()}
      />

      <AiHireAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        onRequestQuoteWithItems={handleOpenQuoteModalWithItems}
      />

    </div>
  );
}
