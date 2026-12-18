import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

export default function ProjectsSection({ onSelectProject }) {
  const { data, isAdmin, openAdminAtTab, updateProjects, showToast } = usePortfolio();
  const { projects } = data;
  const [page, setPage] = useState(0);

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(projects.items.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const visibleProjects = projects.items.slice(
    safePage * pageSize,
    safePage * pageSize + pageSize
  );

  const handleDeleteProject = (id, title) => {
    updateProjects({
      items: projects.items.filter((p) => p.id !== id),
    });
    showToast(`Deleted project "${title}".`);
  };

  const handlePrevPage = () => {
    setPage((prev) => Math.max(0, Math.min(prev, totalPages - 1) - 1));
  };

  const handleNextPage = () => {
    setPage((prev) => Math.min(totalPages - 1, Math.min(prev, totalPages - 1) + 1));
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header-center">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <span className="section-pill">{projects.badge}</span>
            {isAdmin && (
              <button
                type="button"
                className="admin-inline-chip"
                onClick={() => openAdminAtTab('projects')}
              >
                <Pencil size={12} /> Manage Projects
              </button>
            )}
          </div>
          <h2 className="section-title-center">{projects.title}</h2>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, idx) => {
            const displayNumber =
              project.number || String(safePage * pageSize + idx + 1).padStart(2, '0');

            return (
              <motion.article
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="project-thumb-wrap">
                  <img
                    src={project.image || '/images/project-ecommerce.jpg'}
                    alt={project.title}
                    className="project-thumb"
                  />
                  <span className="project-number-badge">{displayNumber}</span>

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project.id, project.title)}
                      title={`Delete ${project.title}`}
                      style={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        width: 28,
                        height: 28,
                        borderRadius: 6,
                        border: 'none',
                        background: 'rgba(239, 68, 68, 0.9)',
                        color: '#fff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-footer-link">
                    <button
                      type="button"
                      className="view-project-btn"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>View Project</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Carousel / Pagination Controls (Previous, Dots, Next) */}
        <div className="projects-pagination" aria-label="Projects pagination">
          <button
            type="button"
            className="carousel-nav-btn"
            onClick={handlePrevPage}
            disabled={safePage === 0}
            aria-label="Previous projects"
          >
            <ChevronLeft size={16} />
            <span>Previous</span>
          </button>

          <div className="carousel-dots">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`carousel-dot ${safePage === idx ? 'active' : ''}`}
                onClick={() => setPage(idx)}
                aria-label={`Projects page ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            className="carousel-nav-btn"
            onClick={handleNextPage}
            disabled={safePage >= totalPages - 1}
            aria-label="Next projects"
          >
            <span>Next</span>
            <ChevronRight size={16} />
          </button>
        </div>

        {isAdmin && (
          <div style={{ textAlign: 'center', marginTop: 26 }}>
            <button
              type="button"
              className="btn-outline"
              onClick={() => openAdminAtTab('projects')}
            >
              <Plus size={15} /> Add New Project
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
