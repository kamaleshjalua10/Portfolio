import { useState } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CareerJourneyGame from './components/CareerJourneyGame';
import BlogAndCustomSections from './components/BlogAndCustomSections';
import FooterSection from './components/FooterSection';
import AdminStudio from './components/AdminStudio';
import {
  AboutDetailModal,
  AdminLoginModal,
  BlogReaderModal,
  HireMeModal,
  ProjectDetailModal,
} from './components/PortfolioModals';

function PortfolioAppContent() {
  const { data, toast } = usePortfolio();
  const { sectionsVisibility } = data;

  const [selectedProject, setSelectedProject] = useState(null);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [blogModalState, setBlogModalState] = useState({ open: false, post: null });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        onOpenHireModal={() => setHireModalOpen(true)}
        onOpenBlogModal={() => setBlogModalState({ open: true, post: null })}
      />

      <main style={{ flex: 1 }}>
        {sectionsVisibility.hero && <HeroSection />}

        {sectionsVisibility.about && (
          <AboutSection onOpenAboutModal={() => setAboutModalOpen(true)} />
        )}

        {sectionsVisibility.skills && <SkillsSection />}

        {sectionsVisibility.projects && (
          <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />
        )}

        {sectionsVisibility.game !== false && (
          <CareerJourneyGame onOpenHireModal={() => setHireModalOpen(true)} />
        )}

        <BlogAndCustomSections
          onOpenBlogModal={(post) => setBlogModalState({ open: true, post })}
        />
      </main>

      {sectionsVisibility.contact && (
        <FooterSection onOpenHireModal={() => setHireModalOpen(true)} />
      )}

      {/* Visitor & Admin Modals */}
      <AdminLoginModal />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <AboutDetailModal
        open={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />
      <HireMeModal
        open={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
      />
      <BlogReaderModal
        open={blogModalState.open}
        initialPost={blogModalState.post}
        onClose={() => setBlogModalState({ open: false, post: null })}
      />

      {/* Admin Slide-Over Studio & Floating Toolbar */}
      <AdminStudio />

      {/* Toast Notification */}
      {toast && (
        <div
          className="toast-banner"
          style={{
            borderColor: toast.type === 'error' ? '#ef4444' : 'var(--accent)',
          }}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioAppContent />
    </PortfolioProvider>
  );
}
