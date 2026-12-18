import { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Lock,
  Mail,
  Send,
  ShieldAlert,
  User,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SocialBrandIcon } from './TechIcons';

export function AdminLoginModal() {
  const { loginModalOpen, setLoginModalOpen, login } = usePortfolio();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!loginModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error);
    } else {
      setError('');
      setEmail('');
      setPassword('');
    }
  };

  return (
    <div className="modal-backdrop" onClick={() => setLoginModalOpen(false)}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="stat-icon-box" style={{ width: 38, height: 38 }}>
              <Lock size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>Admin Login</h3>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Portfolio visitors do not need to sign in. Admin only.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setLoginModalOpen(false)}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-field">
            <label className="form-label" htmlFor="admin-email">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              className="form-input"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="admin-password">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              className="form-input"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 12px',
                borderRadius: 8,
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#f87171',
                fontSize: 12.5,
              }}
            >
              <ShieldAlert size={16} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ marginTop: 6 }}>
            Sign In as Admin
          </button>
        </form>
      </div>
    </div>
  );
}

export function ProjectDetailModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel modal-panel-lg" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <span className="section-pill">PROJECT {project.number || 'SHOWCASE'}</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            borderRadius: 12,
            overflow: 'hidden',
            border: '1px solid var(--border-color)',
            marginBottom: 18,
            aspectRatio: '16 / 9',
          }}
        >
          <img
            src={project.image || '/images/project-ecommerce.jpg'}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <h3 style={{ fontSize: 22, fontWeight: 800 }}>{project.title}</h3>
        <p style={{ marginTop: 10, fontSize: 14.5, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
          {project.fullDescription || project.description}
        </p>

        {project.tags && project.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
            {project.tags.map((tag, idx) => (
              <span
                key={`${tag}-${idx}`}
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 600,
                  background: 'rgba(var(--accent-rgb), 0.14)',
                  color: 'var(--accent)',
                  border: '1px solid rgba(var(--accent-rgb), 0.3)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <ExternalLink size={15} /> Live Demo
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <SocialBrandIcon platform="github" size={15} /> Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function AboutDetailModal({ open, onClose }) {
  const { data } = usePortfolio();
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <span className="section-pill">
            <User size={12} /> {data.about.badge}
          </span>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <h3 style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.3 }}>{data.about.title}</h3>
        <p style={{ marginTop: 12, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          {data.about.description}
        </p>
        {data.about.extendedBio && (
          <p
            style={{
              marginTop: 12,
              fontSize: 14,
              color: 'var(--text-muted)',
              lineHeight: 1.7,
            }}
          >
            {data.about.extendedBio}
          </p>
        )}
      </div>
    </div>
  );
}

export function HireMeModal({ open, onClose }) {
  const { data, showToast } = usePortfolio();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(`Thanks ${form.name}! Your message has been prepared for ${data.contact.email}.`);
    setForm({ name: '', email: '', message: '' });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}
        >
          <span className="section-pill">
            <Mail size={12} /> {data.contact.badge}
          </span>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <h3 style={{ fontSize: 21, fontWeight: 800 }}>{data.contact.title}</h3>
        <p style={{ marginTop: 6, fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 18 }}>
          Send a note directly to {data.contact.email}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div className="form-field">
            <label className="form-label">Your Name</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="Jane Doe"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              required
              className="form-input"
              placeholder="jane@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Project Details</label>
            <textarea
              rows={4}
              required
              className="form-textarea"
              placeholder="Tell me about your project timeline and goals..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: 4 }}>
            <Send size={15} /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export function BlogReaderModal({ open, initialPost, onClose }) {
  const { data } = usePortfolio();
  const [selected, setSelected] = useState(initialPost);

  if (!open) return null;

  const activePost = selected || initialPost;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel modal-panel-lg" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <span className="section-pill">
            <BookOpen size={12} /> {data.blog.badge}
          </span>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {activePost ? (
          <div>
            <button
              type="button"
              className="btn-outline"
              style={{ marginBottom: 16, padding: '6px 12px', fontSize: 12 }}
              onClick={() => setSelected(null)}
            >
              ← All Articles
            </button>
            <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>
              {activePost.date} • {activePost.readTime}
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>{activePost.title}</h3>
            <p
              style={{
                marginTop: 14,
                fontSize: 14.5,
                lineHeight: 1.75,
                color: 'var(--text-secondary)',
              }}
            >
              {activePost.content || activePost.excerpt}
            </p>
          </div>
        ) : (
          <div>
            <h3 style={{ fontSize: 21, fontWeight: 800, marginBottom: 16 }}>{data.blog.title}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {data.blog.items.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setSelected(post)}
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-input)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: 11.5, color: 'var(--accent)', fontWeight: 600 }}>
                    {post.date} • {post.readTime}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>{post.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6 }}>
                    {post.excerpt}
                  </div>
                </div>
              ))}
              {data.blog.items.length === 0 && (
                <p style={{ color: 'var(--text-muted)', fontSize: 13.5 }}>
                  No blog posts published yet.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
