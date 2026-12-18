import { ArrowUpRight, Camera, Code2, Download, Pencil } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import { TechBadgeIcon } from './TechIcons';

export default function HeroSection() {
  const { data, isAdmin, openAdminAtTab, showToast } = usePortfolio();
  const { hero } = data;

  const handleDownloadCv = () => {
    if (hero.cvUrl && hero.cvUrl.trim()) {
      const a = document.createElement('a');
      a.href = hero.cvUrl;
      const defaultExt = hero.cvUrl.startsWith('data:application/pdf') ? '.pdf' : '';
      a.download =
        hero.cvFileName ||
        `${(hero.name || 'Portfolio').replace(/\s+/g, '_')}_CV${defaultExt}`;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
      return;
    }

    // Generate a clean downloadable resume summary file if no custom CV file was uploaded
    const summaryText = [
      `${hero.name} — Web Developer`,
      `${hero.headline}`,
      '',
      hero.bio,
      '',
      `Skills: ${data.skills.items.map((s) => `${s.name} (${s.percentage}%)`).join(', ')}`,
      '',
      `Email: ${data.contact.email}`,
      `Phone: ${data.contact.phone}`,
    ].join('\n');

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(hero.name || 'Kamalesh').replace(/\s+/g, '_')}_Resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CV summary downloaded! Admin can attach a custom PDF/URL in Admin Studio.');
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-glow" aria-hidden="true" />
      <div className="container hero-grid">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="section-pill">{hero.badge}</span>
            {isAdmin && (
              <button
                type="button"
                className="admin-inline-chip"
                onClick={() => openAdminAtTab('hero')}
              >
                <Pencil size={12} /> Edit Hero
              </button>
            )}
          </div>

          <h1 className="hero-title">
            {hero.greeting}{' '}
            <span className="hero-name-accent">{hero.name}</span>
            <br />
            {hero.headline}
          </h1>

          <p className="hero-bio">{hero.bio}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn-primary">
              <span>{hero.primaryCta}</span>
              <ArrowUpRight size={16} />
            </a>
            <button type="button" className="btn-outline" onClick={handleDownloadCv}>
              <span>{hero.secondaryCta}</span>
              <Download size={15} />
            </button>
          </div>

          <div className="hero-tech-wrap">
            <div className="hero-tech-label">{hero.techLabel}</div>
            <div className="hero-tech-icons">
              {hero.techStack.map((tech) => (
                <div key={tech.id} className="hero-tech-item" title={tech.name}>
                  <TechBadgeIcon iconKey={tech.iconKey} name={tech.name} size={27} />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Portrait + Code Card Column */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="hero-dots-decor" aria-hidden="true" />

          {/* Curved Hand-Drawn Arrow Decoration */}
          <svg
            className="hero-arrow-decor"
            width="46"
            height="56"
            viewBox="0 0 46 56"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M36 48C18 46 8 34 15 21C19 13 28 16 26 24C24 31 12 29 14 14L15 6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M10 11L15 5L20 11"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Circular Glow Portrait */}
          <div className="hero-circle-glow">
            <img
              src={hero.profileImage || DEFAULT_PORTFOLIO_DATA.hero.profileImage}
              alt={`${hero.name} portrait`}
              className="hero-portrait"
            />
            {isAdmin && (
              <button
                type="button"
                onClick={() => openAdminAtTab('hero')}
                title="Change Profile Picture"
                style={{
                  position: 'absolute',
                  top: 14,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 12px',
                  borderRadius: 999,
                  background: 'rgba(6, 7, 20, 0.85)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.25)',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer',
                  zIndex: 5,
                }}
              >
                <Camera size={12} /> Change Photo
              </button>
            )}
          </div>

          {/* Floating Code Editor Card */}
          <motion.div
            className="code-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
          >
            <div className="code-card-header">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Code2 size={12} />
                {hero.codeCard.title}
              </span>
              <span className="code-dot-green" />
            </div>
            <pre className="code-card-body">
              <span style={{ color: '#c084fc' }}>const</span>{' '}
              <span style={{ color: '#38bdf8' }}>{hero.codeCard.objectName}</span>{' '}
              <span style={{ color: '#94a3b8' }}>=</span> {'{\n'}
              {'  '}name: <span style={{ color: '#a3e635' }}>"{hero.codeCard.nameValue}"</span>
              {',\n'}
              {'  '}skills: [
              {hero.codeCard.skillsList.map((s, idx) => (
                <span key={`${s}-${idx}`}>
                  <span style={{ color: '#fbbf24' }}>"{s}"</span>
                  {idx < hero.codeCard.skillsList.length - 1 ? ', ' : ''}
                </span>
              ))}
              {'],\n'}
              {'  '}passion:{' '}
              <span style={{ color: '#a3e635' }}>"{hero.codeCard.passionValue}"</span>
              {'\n};'}
            </pre>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
