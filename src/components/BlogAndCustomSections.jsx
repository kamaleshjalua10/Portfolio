import { ArrowUpRight, BookOpen, Pencil, Trash2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function BlogAndCustomSections({ onOpenBlogModal }) {
  const {
    data,
    isAdmin,
    openAdminAtTab,
    deleteCustomSection,
    showToast,
  } = usePortfolio();

  const { blog, sectionsVisibility, customSections } = data;

  return (
    <>
      {/* Optional On-Page Blog Section (toggled in Admin Studio) */}
      {sectionsVisibility.blog && (
        <section id="blog" className="custom-section">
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
                <span className="section-pill">{blog.badge}</span>
                {isAdmin && (
                  <button
                    type="button"
                    className="admin-inline-chip"
                    onClick={() => openAdminAtTab('blog')}
                  >
                    <Pencil size={12} /> Manage Blog
                  </button>
                )}
              </div>
              <h2 className="section-title-center">{blog.title}</h2>
            </div>

            <div className="custom-cards-grid">
              {blog.items.map((post) => (
                <article key={post.id} className="custom-card">
                  <div
                    style={{
                      fontSize: 11.5,
                      color: 'var(--accent)',
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    {post.date} • {post.readTime}
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{post.title}</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {post.excerpt}
                  </p>
                  <button
                    type="button"
                    className="view-project-btn"
                    style={{ marginTop: 14 }}
                    onClick={() => onOpenBlogModal(post)}
                  >
                    <BookOpen size={14} /> Read Article
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Admin-Created Custom Sections */}
      {customSections
        .filter((sec) => sec.visible !== false)
        .map((sec) => (
          <section key={sec.id} id={sec.id} className="custom-section">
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
                  {sec.badge && <span className="section-pill">{sec.badge}</span>}
                  {isAdmin && (
                    <>
                      <button
                        type="button"
                        className="admin-inline-chip"
                        onClick={() => openAdminAtTab('sections')}
                      >
                        <Pencil size={12} /> Edit Section
                      </button>
                      <button
                        type="button"
                        className="admin-inline-chip"
                        style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.4)' }}
                        onClick={() => {
                          deleteCustomSection(sec.id);
                          showToast(`Deleted section "${sec.title}".`);
                        }}
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </>
                  )}
                </div>
                <h2 className="section-title-center">{sec.title}</h2>
                {sec.subtitle && (
                  <p
                    style={{
                      marginTop: 10,
                      maxWidth: 620,
                      marginInline: 'auto',
                      fontSize: 14.5,
                      color: 'var(--text-muted)',
                    }}
                  >
                    {sec.subtitle}
                  </p>
                )}
              </div>

              {sec.items && sec.items.length > 0 && (
                <div className="custom-cards-grid">
                  {sec.items.map((item) => (
                    <div key={item.id} className="custom-card">
                      {item.tag && (
                        <span
                          style={{
                            display: 'inline-block',
                            fontSize: 11,
                            fontWeight: 700,
                            color: 'var(--accent)',
                            marginBottom: 8,
                          }}
                        >
                          {item.tag}
                        </span>
                      )}
                      <h3 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 8 }}>
                        {item.heading}
                      </h3>
                      <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {sec.ctaText && (
                <div style={{ textAlign: 'center', marginTop: 28 }}>
                  <a
                    href={sec.ctaLink || '#contact'}
                    className="btn-primary"
                    target={sec.ctaLink?.startsWith('http') ? '_blank' : undefined}
                    rel={sec.ctaLink?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <span>{sec.ctaText}</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              )}
            </div>
          </section>
        ))}
    </>
  );
}
