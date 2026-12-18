import { Pencil, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { TechBadgeIcon } from './TechIcons';

export default function SkillsSection() {
  const { data, isAdmin, openAdminAtTab, updateSkills, showToast } = usePortfolio();
  const { skills } = data;

  const handleDeleteSkill = (id, name) => {
    updateSkills({
      items: skills.items.filter((item) => item.id !== id),
    });
    showToast(`Removed skill "${name}".`);
  };

  return (
    <section id="skills" className="skills-section">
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
            <span className="section-pill">{skills.badge}</span>
            {isAdmin && (
              <button
                type="button"
                className="admin-inline-chip"
                onClick={() => openAdminAtTab('skills')}
              >
                <Pencil size={12} /> Manage Skills
              </button>
            )}
          </div>
          <h2 className="section-title-center">{skills.title}</h2>
        </div>

        <div className="skills-grid">
          {skills.items.map((skill, idx) => (
            <motion.div
              key={skill.id}
              className="skill-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
            >
              <div className="skill-top">
                <div className="skill-name-wrap">
                  <TechBadgeIcon iconKey={skill.iconKey} name={skill.name} size={22} />
                  <span>{skill.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="skill-pct">{skill.percentage}%</span>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => handleDeleteSkill(skill.id, skill.name)}
                      title={`Delete ${skill.name}`}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ef4444',
                        cursor: 'pointer',
                        display: 'inline-flex',
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>

              <div className="skill-bar-track">
                <motion.div
                  className="skill-bar-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, delay: 0.1 + idx * 0.04 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {isAdmin && (
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button
              type="button"
              className="btn-outline"
              onClick={() => openAdminAtTab('skills')}
            >
              <Plus size={15} /> Add or Edit Skills
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
