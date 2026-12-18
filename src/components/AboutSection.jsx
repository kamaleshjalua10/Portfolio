import { Calendar, Code2, Pencil, Smile, Trophy, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

function StatIcon({ name }) {
  switch ((name || '').toLowerCase()) {
    case 'calendar':
      return <Calendar size={20} />;
    case 'code':
      return <Code2 size={20} />;
    case 'smile':
      return <Smile size={20} />;
    case 'trophy':
    default:
      return <Trophy size={20} />;
  }
}

export default function AboutSection({ onOpenAboutModal }) {
  const { data, isAdmin, openAdminAtTab } = usePortfolio();
  const { about } = data;

  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="section-pill">{about.badge}</span>
            {isAdmin && (
              <button
                type="button"
                className="admin-inline-chip"
                onClick={() => openAdminAtTab('about')}
              >
                <Pencil size={12} /> Edit About
              </button>
            )}
          </div>

          <h2 className="about-title">{about.title}</h2>
          <p className="about-desc">{about.description}</p>

          <div className="about-btn-wrap">
            <button type="button" className="btn-outline" onClick={onOpenAboutModal}>
              <span>{about.buttonText}</span>
              <User size={15} />
            </button>
          </div>
        </motion.div>

        <motion.div
          className="stats-crosshair-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {about.stats.map((stat) => (
            <div key={stat.id} className="stat-cell">
              <div className="stat-icon-box">
                <StatIcon name={stat.icon} />
              </div>
              <div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
