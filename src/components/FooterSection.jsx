import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  Mail,
  Pencil,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SocialBrandIcon } from './TechIcons';

function SocialIcon({ platform }) {
  return <SocialBrandIcon platform={platform} size={16} />;
}

export default function FooterSection({ onOpenHireModal }) {
  const { data, isAdmin, openAdminAtTab, setLoginModalOpen } = usePortfolio();
  const { contact, testimonials } = data;
  const [tIndex, setTIndex] = useState(0);

  const safeIdx = testimonials.length ? tIndex % testimonials.length : 0;
  const activeTestimonial = testimonials[safeIdx] || {
    quote:
      'Kamalesh is an exceptional developer who delivers high-quality work on time. His attention to detail and problem-solving skills are outstanding.',
    author: 'Sarah Johnson',
    role: 'CEO, TechStart',
    avatar: '',
  };

  const initials = (activeTestimonial.author || 'SJ')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <footer id="contact" className="footer-section">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Let's Work Together */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span className="follow-heading">{contact.badge}</span>
              {isAdmin && (
                <button
                  type="button"
                  className="admin-inline-chip"
                  onClick={() => openAdminAtTab('contact')}
                >
                  <Pencil size={11} /> Edit Footer
                </button>
              )}
            </div>

            <h2 className="footer-cta-title">{contact.title}</h2>
            <p className="footer-cta-desc">{contact.description}</p>

            <div style={{ marginTop: 22 }}>
              <button type="button" className="btn-primary" onClick={onOpenHireModal}>
                <span>{contact.buttonText}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          {/* Column 2: Testimonial Card */}
          <div className="testimonial-card">
            <div className="testimonial-quote-mark">“</div>
            <p className="testimonial-text">{activeTestimonial.quote}</p>

            <div className="testimonial-author-row">
              <div className="testimonial-author-info">
                {activeTestimonial.avatar ? (
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.author}
                    className="testimonial-avatar"
                  />
                ) : (
                  <div className="testimonial-avatar">{initials}</div>
                )}
                <div>
                  <div className="testimonial-name">{activeTestimonial.author}</div>
                  <div className="testimonial-role">{activeTestimonial.role}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {testimonials.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ width: 28, height: 28 }}
                      onClick={() =>
                        setTIndex((prev) =>
                          prev === 0 ? testimonials.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ width: 28, height: 28 }}
                      onClick={() => setTIndex((prev) => (prev + 1) % testimonials.length)}
                      aria-label="Next testimonial"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </>
                )}
                {isAdmin && (
                  <button
                    type="button"
                    className="admin-inline-chip"
                    onClick={() => openAdminAtTab('blog')}
                  >
                    <Pencil size={11} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Column 3: Follow Me & Direct Contact */}
          <div>
            <div className="follow-heading">{contact.followLabel}</div>
            <div className="social-circles">
              {contact.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle-btn"
                  title={soc.label || soc.platform}
                  aria-label={soc.label || soc.platform}
                >
                  <SocialIcon platform={soc.platform} />
                </a>
              ))}
            </div>

            <div className="contact-meta-list">
              <a href={`mailto:${contact.email}`} className="contact-meta-item">
                <span className="contact-meta-icon">
                  <Mail size={15} />
                </span>
                <span>{contact.email}</span>
              </a>
              <a href={`tel:${contact.phone}`} className="contact-meta-item">
                <span className="contact-meta-icon">
                  <Phone size={15} />
                </span>
                <span>{contact.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <div>{contact.copyright}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              type="button"
              onClick={() =>
                isAdmin ? openAdminAtTab('hero') : setLoginModalOpen(true)
              }
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                fontSize: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                cursor: 'pointer',
              }}
            >
              {isAdmin ? <ShieldCheck size={13} /> : <Lock size={12} />}
              <span>{isAdmin ? 'Admin Studio' : 'Admin Login'}</span>
            </button>
            <span>{contact.madeWith}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
