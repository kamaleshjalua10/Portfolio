import { useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  LogOut,
  Palette,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import { processImageUpload } from '../utils/imageUtils';
import { TECH_ICON_OPTIONS } from './TechIcons';

const TABS = [
  { id: 'hero', label: 'Hero & Photo' },
  { id: 'about', label: 'About & Stats' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Testimonials & Blog' },
  { id: 'contact', label: 'Contact & Footer' },
  { id: 'sections', label: 'All Sections' },
  { id: 'theme', label: 'Theme & Colors' },
];

export default function AdminStudio() {
  const {
    data,
    isAdmin,
    logout,
    adminDrawerOpen,
    setAdminDrawerOpen,
    adminTab,
    setAdminTab,
    updateNavbar,
    updateHero,
    updateAbout,
    updateSkills,
    updateProjects,
    updateBlog,
    setTestimonials,
    updateContact,
    updateTheme,
    toggleThemeMode,
    toggleSectionVisibility,
    addCustomSection,
    updateCustomSection,
    deleteCustomSection,
    resetAllData,
    importPortfolioJson,
    showToast,
  } = usePortfolio();

  // Local form states for "Add New" items
  const [newTech, setNewTech] = useState({ name: '', iconKey: 'react' });
  const [newNav, setNewNav] = useState({ label: '', href: '#' });
  const [newStat, setNewStat] = useState({ value: '10+', label: 'New Metric', icon: 'code' });
  const [newSkill, setNewSkill] = useState({ name: '', percentage: 85, iconKey: 'react' });
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    fullDescription: '',
    tags: 'React, CSS',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    image: '/images/project-ecommerce.jpg',
  });
  const [newTestimonial, setNewTestimonial] = useState({
    quote: '',
    author: '',
    role: '',
    avatar: '',
  });
  const [newBlog, setNewBlog] = useState({
    title: '',
    date: 'Dec 2024',
    readTime: '4 min read',
    excerpt: '',
    content: '',
  });
  const [newSocial, setNewSocial] = useState({
    platform: 'github',
    label: 'GitHub',
    url: 'https://github.com',
  });
  const [newSection, setNewSection] = useState({
    badge: 'SERVICES',
    title: 'What I Offer',
    subtitle: 'End-to-end modern web development services.',
    ctaText: 'Start a Project',
    ctaLink: '#contact',
  });
  const [newCardInputs, setNewCardInputs] = useState({});

  if (!isAdmin) return null;

  const handleProfilePicUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await processImageUpload(file, 800, 0.88);
      updateHero({ profileImage: dataUrl });
      showToast('Profile picture updated!');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      showToast('Please select a CV file under 2.5 MB (or place it in public/cv/ and paste /cv/yourfile.pdf).', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => showToast('Failed to read CV file.', 'error');
    reader.onload = (ev) => {
      updateHero({
        cvUrl: String(ev.target?.result || ''),
        cvFileName: file.name,
      });
      showToast(`Uploaded CV: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  const handleProjectImageUpload = async (e, projectId = null) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await processImageUpload(file, 960, 0.84);
      if (projectId) {
        updateProjects({
          items: data.projects.items.map((p) =>
            p.id === projectId ? { ...p, image: dataUrl } : p
          ),
        });
        showToast('Project image updated!');
      } else {
        setNewProject((prev) => ({ ...prev, image: dataUrl }));
        showToast('New project image ready!');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codecraft-portfolio-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Portfolio JSON exported.');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => importPortfolioJson(String(ev.target.result || ''));
    reader.readAsText(file);
  };

  return (
    <>
      {/* Floating Admin Bar visible when logged in */}
      <div className="admin-floating-bar">
        <span className="admin-bar-label">
          <ShieldCheck size={15} />
          <span className="admin-bar-label-text">Admin Mode</span>
        </span>
        <button
          type="button"
          className="btn-primary admin-bar-studio-btn"
          onClick={() => setAdminDrawerOpen(true)}
        >
          <Sliders size={13} />
          <span>Admin Studio</span>
        </button>
        <button
          type="button"
          onClick={toggleThemeMode}
          title="Toggle Dark / Light Mode"
          className="admin-bar-mode-btn"
        >
          {data.theme.mode === 'dark' ? 'Light' : 'Dark'}
        </button>
        <button
          type="button"
          onClick={logout}
          title="Sign Out"
          className="admin-bar-logout-btn"
        >
          <LogOut size={12} />
          <span>Logout</span>
        </button>
      </div>

      {/* Admin Slide-Over Studio Drawer */}
      {adminDrawerOpen && (
        <div className="admin-drawer-backdrop" onClick={() => setAdminDrawerOpen(false)}>
          <aside className="admin-drawer" onClick={(e) => e.stopPropagation()}>
            {/* Drawer Header */}
            <div
              style={{
                padding: '18px 22px',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 800 }}>Admin Portfolio Studio</h2>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Changes save automatically to your browser and update live.
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setAdminDrawerOpen(false)}
                aria-label="Close Admin Studio"
              >
                <X size={17} />
              </button>
            </div>

            {/* Tabs Strip */}
            <div
              style={{
                display: 'flex',
                gap: 6,
                padding: '12px 22px',
                borderBottom: '1px solid var(--border-color)',
                overflowX: 'auto',
                flexShrink: 0,
              }}
            >
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setAdminTab(t.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: 8,
                    border: '1px solid',
                    borderColor:
                      adminTab === t.id ? 'var(--accent)' : 'var(--border-color)',
                    background:
                      adminTab === t.id ? 'rgba(var(--accent-rgb), 0.16)' : 'transparent',
                    color: adminTab === t.id ? 'var(--accent)' : 'var(--text-muted)',
                    fontSize: 12,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Drawer Scroll Body */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '20px 22px 44px',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              {/* TAB 1: HERO & PROFILE PICTURE */}
              {adminTab === 'hero' && (
                <>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>
                      Profile Picture
                    </h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                      <img
                        src={data.hero.profileImage || DEFAULT_PORTFOLIO_DATA.hero.profileImage}
                        alt="Profile preview"
                        style={{
                          width: 78,
                          height: 78,
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '2px solid var(--accent)',
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 200, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <label
                          className="btn-primary"
                          style={{ width: 'fit-content', padding: '8px 14px', fontSize: 12.5 }}
                        >
                          <Upload size={14} /> Upload New Picture
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleProfilePicUpload}
                            style={{ display: 'none' }}
                          />
                        </label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Or paste image URL"
                          value={data.hero.profileImage}
                          onChange={(e) => updateHero({ profileImage: e.target.value })}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateHero({ profileImage: DEFAULT_PORTFOLIO_DATA.hero.profileImage })
                          }
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-muted)',
                            fontSize: 11.5,
                            textAlign: 'left',
                            cursor: 'pointer',
                          }}
                        >
                          Reset to default portrait
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Navbar & Brand */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Navbar & Brand</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div className="form-field">
                        <label className="form-label">Brand Name</label>
                        <input
                          className="form-input"
                          value={data.navbar.brandName}
                          onChange={(e) => updateNavbar({ brandName: e.target.value })}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Hire Button Text</label>
                        <input
                          className="form-input"
                          value={data.navbar.hireMeText}
                          onChange={(e) => updateNavbar({ hireMeText: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-label" style={{ marginTop: 4 }}>
                      Navigation Links
                    </div>
                    {data.navbar.links.map((lk) => (
                      <div key={lk.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <input
                          className="form-input"
                          value={lk.label}
                          onChange={(e) =>
                            updateNavbar({
                              links: data.navbar.links.map((x) =>
                                x.id === lk.id ? { ...x, label: e.target.value } : x
                              ),
                            })
                          }
                        />
                        <input
                          className="form-input"
                          value={lk.href}
                          onChange={(e) =>
                            updateNavbar({
                              links: data.navbar.links.map((x) =>
                                x.id === lk.id ? { ...x, href: e.target.value } : x
                              ),
                            })
                          }
                        />
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() =>
                            updateNavbar({
                              links: data.navbar.links.filter((x) => x.id !== lk.id),
                            })
                          }
                          title="Delete nav link"
                        >
                          <Trash2 size={14} color="#ef4444" />
                        </button>
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input
                        className="form-input"
                        placeholder="Label (e.g. Services)"
                        value={newNav.label}
                        onChange={(e) => setNewNav({ ...newNav, label: e.target.value })}
                      />
                      <input
                        className="form-input"
                        placeholder="Target (#services)"
                        value={newNav.href}
                        onChange={(e) => setNewNav({ ...newNav, href: e.target.value })}
                      />
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          if (!newNav.label.trim()) return;
                          updateNavbar({
                            links: [
                              ...data.navbar.links,
                              { id: `nav-${Date.now()}`, ...newNav },
                            ],
                          });
                          setNewNav({ label: '', href: '#' });
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Hero Copy */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Hero Copy & Floating Code Card</h4>
                    <div className="form-field">
                      <label className="form-label">Role Badge</label>
                      <input
                        className="form-input"
                        value={data.hero.badge}
                        onChange={(e) => updateHero({ badge: e.target.value })}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div className="form-field">
                        <label className="form-label">Greeting</label>
                        <input
                          className="form-input"
                          value={data.hero.greeting}
                          onChange={(e) => updateHero({ greeting: e.target.value })}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Highlighted Name</label>
                        <input
                          className="form-input"
                          value={data.hero.name}
                          onChange={(e) => updateHero({ name: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label className="form-label">Headline</label>
                      <input
                        className="form-input"
                        value={data.hero.headline}
                        onChange={(e) => updateHero({ headline: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Bio</label>
                      <textarea
                        rows={3}
                        className="form-textarea"
                        value={data.hero.bio}
                        onChange={(e) => updateHero({ bio: e.target.value })}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div className="form-field">
                        <label className="form-label">Primary CTA</label>
                        <input
                          className="form-input"
                          value={data.hero.primaryCta}
                          onChange={(e) => updateHero({ primaryCta: e.target.value })}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Secondary CTA</label>
                        <input
                          className="form-input"
                          value={data.hero.secondaryCta}
                          onChange={(e) => updateHero({ secondaryCta: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label className="form-label">Real CV / Resume (Upload PDF or Paste URL)</label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                        <label
                          className="btn-primary"
                          style={{ padding: '8px 14px', fontSize: 12, cursor: 'pointer' }}
                        >
                          <Upload size={14} /> Upload CV (PDF/DOC)
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,application/pdf"
                            onChange={handleCvUpload}
                            style={{ display: 'none' }}
                          />
                        </label>
                        {data.hero.cvUrl && (
                          <button
                            type="button"
                            className="btn-outline"
                            style={{ padding: '7px 11px', fontSize: 12, color: '#ef4444' }}
                            onClick={() => updateHero({ cvUrl: '', cvFileName: '' })}
                          >
                            <Trash2 size={13} /> Clear CV
                          </button>
                        )}
                      </div>
                      {data.hero.cvFileName && (
                        <span style={{ fontSize: 11.5, color: 'var(--accent)', fontWeight: 600 }}>
                          Attached: {data.hero.cvFileName}
                        </span>
                      )}
                      <input
                        className="form-input"
                        placeholder="Or paste URL (e.g. /cv/Kamalesh_CV.pdf or https://...)"
                        value={data.hero.cvUrl?.startsWith('data:') ? '' : data.hero.cvUrl}
                        onChange={(e) =>
                          updateHero({ cvUrl: e.target.value, cvFileName: '' })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label className="form-label">Code Card Name & Passion</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        <input
                          className="form-input"
                          value={data.hero.codeCard.nameValue}
                          onChange={(e) =>
                            updateHero({
                              codeCard: { ...data.hero.codeCard, nameValue: e.target.value },
                            })
                          }
                        />
                        <input
                          className="form-input"
                          value={data.hero.codeCard.passionValue}
                          onChange={(e) =>
                            updateHero({
                              codeCard: { ...data.hero.codeCard, passionValue: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label className="form-label">Code Card Skills (comma-separated)</label>
                      <input
                        className="form-input"
                        value={data.hero.codeCard.skillsList.join(', ')}
                        onChange={(e) =>
                          updateHero({
                            codeCard: {
                              ...data.hero.codeCard,
                              skillsList: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            },
                          })
                        }
                      />
                    </div>
                  </div>

                  {/* Hero Tech Stack Icons */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Hero Tech Stack Icons</h4>
                    {data.hero.techStack.map((tech) => (
                      <div key={tech.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <input
                          className="form-input"
                          value={tech.name}
                          onChange={(e) =>
                            updateHero({
                              techStack: data.hero.techStack.map((t) =>
                                t.id === tech.id ? { ...t, name: e.target.value } : t
                              ),
                            })
                          }
                        />
                        <select
                          className="form-select"
                          value={tech.iconKey}
                          onChange={(e) =>
                            updateHero({
                              techStack: data.hero.techStack.map((t) =>
                                t.id === tech.id ? { ...t, iconKey: e.target.value } : t
                              ),
                            })
                          }
                        >
                          {TECH_ICON_OPTIONS.map((opt) => (
                            <option key={opt.key} value={opt.key}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() =>
                            updateHero({
                              techStack: data.hero.techStack.filter((t) => t.id !== tech.id),
                            })
                          }
                        >
                          <Trash2 size={14} color="#ef4444" />
                        </button>
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                      <input
                        className="form-input"
                        placeholder="Tech name (e.g. Docker)"
                        value={newTech.name}
                        onChange={(e) => setNewTech({ ...newTech, name: e.target.value })}
                      />
                      <select
                        className="form-select"
                        value={newTech.iconKey}
                        onChange={(e) => setNewTech({ ...newTech, iconKey: e.target.value })}
                      >
                        {TECH_ICON_OPTIONS.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          if (!newTech.name.trim()) return;
                          updateHero({
                            techStack: [
                              ...data.hero.techStack,
                              { id: `ts-${Date.now()}`, ...newTech },
                            ],
                          });
                          setNewTech({ name: '', iconKey: 'react' });
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* TAB 2: ABOUT & STATS */}
              {adminTab === 'about' && (
                <>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>About Me Content</h4>
                    <div className="form-field">
                      <label className="form-label">Section Badge</label>
                      <input
                        className="form-input"
                        value={data.about.badge}
                        onChange={(e) => updateAbout({ badge: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Heading</label>
                      <input
                        className="form-input"
                        value={data.about.title}
                        onChange={(e) => updateAbout({ title: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Description</label>
                      <textarea
                        rows={3}
                        className="form-textarea"
                        value={data.about.description}
                        onChange={(e) => updateAbout({ description: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Extended Bio (Modal)</label>
                      <textarea
                        rows={3}
                        className="form-textarea"
                        value={data.about.extendedBio}
                        onChange={(e) => updateAbout({ extendedBio: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Button Text</label>
                      <input
                        className="form-input"
                        value={data.about.buttonText}
                        onChange={(e) => updateAbout({ buttonText: e.target.value })}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Stats Grid</h4>
                    {data.about.stats.map((st) => (
                      <div key={st.id} style={{ display: 'grid', gridTemplateColumns: '85px 1fr 110px 36px', gap: 8 }}>
                        <input
                          className="form-input"
                          value={st.value}
                          onChange={(e) =>
                            updateAbout({
                              stats: data.about.stats.map((x) =>
                                x.id === st.id ? { ...x, value: e.target.value } : x
                              ),
                            })
                          }
                        />
                        <input
                          className="form-input"
                          value={st.label}
                          onChange={(e) =>
                            updateAbout({
                              stats: data.about.stats.map((x) =>
                                x.id === st.id ? { ...x, label: e.target.value } : x
                              ),
                            })
                          }
                        />
                        <select
                          className="form-select"
                          value={st.icon}
                          onChange={(e) =>
                            updateAbout({
                              stats: data.about.stats.map((x) =>
                                x.id === st.id ? { ...x, icon: e.target.value } : x
                              ),
                            })
                          }
                        >
                          <option value="calendar">Calendar</option>
                          <option value="code">Code</option>
                          <option value="smile">Smile</option>
                          <option value="trophy">Trophy</option>
                        </select>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() =>
                            updateAbout({
                              stats: data.about.stats.filter((x) => x.id !== st.id),
                            })
                          }
                        >
                          <Trash2 size={14} color="#ef4444" />
                        </button>
                      </div>
                    ))}

                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 12, display: 'grid', gridTemplateColumns: '85px 1fr 110px auto', gap: 8 }}>
                      <input
                        className="form-input"
                        placeholder="Value"
                        value={newStat.value}
                        onChange={(e) => setNewStat({ ...newStat, value: e.target.value })}
                      />
                      <input
                        className="form-input"
                        placeholder="Label"
                        value={newStat.label}
                        onChange={(e) => setNewStat({ ...newStat, label: e.target.value })}
                      />
                      <select
                        className="form-select"
                        value={newStat.icon}
                        onChange={(e) => setNewStat({ ...newStat, icon: e.target.value })}
                      >
                        <option value="calendar">Calendar</option>
                        <option value="code">Code</option>
                        <option value="smile">Smile</option>
                        <option value="trophy">Trophy</option>
                      </select>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          if (!newStat.value.trim()) return;
                          updateAbout({
                            stats: [
                              ...data.about.stats,
                              { id: `stat-${Date.now()}`, ...newStat },
                            ],
                          });
                          setNewStat({ value: '15+', label: 'Awards', icon: 'trophy' });
                          showToast('Stat added!');
                        }}
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* TAB 3: SKILLS */}
              {adminTab === 'skills' && (
                <>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 10,
                    }}
                  >
                    <div className="form-field">
                      <label className="form-label">Section Badge</label>
                      <input
                        className="form-input"
                        value={data.skills.badge}
                        onChange={(e) => updateSkills({ badge: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Section Title</label>
                      <input
                        className="form-input"
                        value={data.skills.title}
                        onChange={(e) => updateSkills({ title: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Add Skill */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Add New Skill</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 130px', gap: 10 }}>
                      <input
                        className="form-input"
                        placeholder="Skill Name (e.g. Python)"
                        value={newSkill.name}
                        onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                      />
                      <select
                        className="form-select"
                        value={newSkill.iconKey}
                        onChange={(e) => setNewSkill({ ...newSkill, iconKey: e.target.value })}
                      >
                        {TECH_ICON_OPTIONS.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: 12.5, minWidth: 95 }}>
                        Level: <strong>{newSkill.percentage}%</strong>
                      </span>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={newSkill.percentage}
                        onChange={(e) =>
                          setNewSkill({ ...newSkill, percentage: Number(e.target.value) })
                        }
                        style={{ flex: 1, accentColor: 'var(--accent)' }}
                      />
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          if (!newSkill.name.trim()) return;
                          updateSkills({
                            items: [
                              ...data.skills.items,
                              { id: `sk-${Date.now()}`, ...newSkill },
                            ],
                          });
                          setNewSkill({ name: '', percentage: 85, iconKey: 'react' });
                          showToast('Skill added!');
                        }}
                      >
                        <Plus size={14} /> Add Skill
                      </button>
                    </div>
                  </div>

                  {/* Existing Skills */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>
                      Manage Existing Skills ({data.skills.items.length})
                    </h4>
                    {data.skills.items.map((sk) => (
                      <div
                        key={sk.id}
                        style={{
                          padding: 10,
                          borderRadius: 10,
                          border: '1px solid var(--border-color)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                        }}
                      >
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <input
                            className="form-input"
                            value={sk.name}
                            onChange={(e) =>
                              updateSkills({
                                items: data.skills.items.map((x) =>
                                  x.id === sk.id ? { ...x, name: e.target.value } : x
                                ),
                              })
                            }
                          />
                          <select
                            className="form-select"
                            style={{ maxWidth: 140 }}
                            value={sk.iconKey}
                            onChange={(e) =>
                              updateSkills({
                                items: data.skills.items.map((x) =>
                                  x.id === sk.id ? { ...x, iconKey: e.target.value } : x
                                ),
                              })
                            }
                          >
                            {TECH_ICON_OPTIONS.map((opt) => (
                              <option key={opt.key} value={opt.key}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() =>
                              updateSkills({
                                items: data.skills.items.filter((x) => x.id !== sk.id),
                              })
                            }
                          >
                            <Trash2 size={14} color="#ef4444" />
                          </button>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 42 }}>
                            {sk.percentage}%
                          </span>
                          <input
                            type="range"
                            min={10}
                            max={100}
                            value={sk.percentage}
                            onChange={(e) =>
                              updateSkills({
                                items: data.skills.items.map((x) =>
                                  x.id === sk.id
                                    ? { ...x, percentage: Number(e.target.value) }
                                    : x
                                ),
                              })
                            }
                            style={{ flex: 1, accentColor: 'var(--accent)' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* TAB 4: PROJECTS */}
              {adminTab === 'projects' && (
                <>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 10,
                    }}
                  >
                    <div className="form-field">
                      <label className="form-label">Section Badge</label>
                      <input
                        className="form-input"
                        value={data.projects.badge}
                        onChange={(e) => updateProjects({ badge: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Section Title</label>
                      <input
                        className="form-input"
                        value={data.projects.title}
                        onChange={(e) => updateProjects({ title: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Add Project */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Add New Project</h4>
                    <input
                      className="form-input"
                      placeholder="Project Title"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    />
                    <input
                      className="form-input"
                      placeholder="Short Card Description"
                      value={newProject.description}
                      onChange={(e) =>
                        setNewProject({ ...newProject, description: e.target.value })
                      }
                    />
                    <textarea
                      rows={2}
                      className="form-textarea"
                      placeholder="Detailed Modal Description"
                      value={newProject.fullDescription}
                      onChange={(e) =>
                        setNewProject({ ...newProject, fullDescription: e.target.value })
                      }
                    />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <input
                        className="form-input"
                        placeholder="Tags (comma-separated)"
                        value={newProject.tags}
                        onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                      />
                      <label
                        className="btn-outline"
                        style={{ justifyContent: 'center', fontSize: 12, padding: '8px 12px' }}
                      >
                        <Upload size={14} /> Upload Cover Image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleProjectImageUpload(e)}
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <input
                        className="form-input"
                        placeholder="Live Demo URL"
                        value={newProject.liveUrl}
                        onChange={(e) => setNewProject({ ...newProject, liveUrl: e.target.value })}
                      />
                      <input
                        className="form-input"
                        placeholder="GitHub Repo URL"
                        value={newProject.repoUrl}
                        onChange={(e) => setNewProject({ ...newProject, repoUrl: e.target.value })}
                      />
                    </div>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        if (!newProject.title.trim()) return;
                        const nextNum = String(data.projects.items.length + 1).padStart(2, '0');
                        updateProjects({
                          items: [
                            ...data.projects.items,
                            {
                              id: `proj-${Date.now()}`,
                              number: nextNum,
                              title: newProject.title,
                              description: newProject.description,
                              fullDescription:
                                newProject.fullDescription || newProject.description,
                              image: newProject.image,
                              tags: newProject.tags
                                .split(',')
                                .map((t) => t.trim())
                                .filter(Boolean),
                              liveUrl: newProject.liveUrl,
                              repoUrl: newProject.repoUrl,
                            },
                          ],
                        });
                        setNewProject({
                          title: '',
                          description: '',
                          fullDescription: '',
                          tags: 'React, Node.js',
                          liveUrl: 'https://example.com',
                          repoUrl: 'https://github.com',
                          image: '/images/project-ecommerce.jpg',
                        });
                        showToast('Project added!');
                      }}
                    >
                      <Plus size={14} /> Add Project
                    </button>
                  </div>

                  {/* Existing Projects */}
                  {data.projects.items.map((proj) => (
                    <div
                      key={proj.id}
                      style={{
                        padding: 16,
                        borderRadius: 12,
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 13, fontWeight: 700 }}>
                          #{proj.number} — {proj.title}
                        </span>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() =>
                            updateProjects({
                              items: data.projects.items.filter((x) => x.id !== proj.id),
                            })
                          }
                        >
                          <Trash2 size={14} color="#ef4444" />
                        </button>
                      </div>
                      <input
                        className="form-input"
                        value={proj.title}
                        onChange={(e) =>
                          updateProjects({
                            items: data.projects.items.map((x) =>
                              x.id === proj.id ? { ...x, title: e.target.value } : x
                            ),
                          })
                        }
                      />
                      <input
                        className="form-input"
                        value={proj.description}
                        onChange={(e) =>
                          updateProjects({
                            items: data.projects.items.map((x) =>
                              x.id === proj.id ? { ...x, description: e.target.value } : x
                            ),
                          })
                        }
                      />
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <input
                          className="form-input"
                          placeholder="Image URL"
                          value={proj.image}
                          onChange={(e) =>
                            updateProjects({
                              items: data.projects.items.map((x) =>
                                x.id === proj.id ? { ...x, image: e.target.value } : x
                              ),
                            })
                          }
                        />
                        <label
                          className="btn-outline"
                          style={{ whiteSpace: 'nowrap', fontSize: 12, padding: '8px 12px' }}
                        >
                          <Upload size={13} /> Image
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleProjectImageUpload(e, proj.id)}
                            style={{ display: 'none' }}
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {/* TAB 5: TESTIMONIALS & BLOG */}
              {adminTab === 'blog' && (
                <>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Client Testimonials</h4>
                    {data.testimonials.map((t) => (
                      <div
                        key={t.id}
                        style={{
                          padding: 10,
                          borderRadius: 10,
                          border: '1px solid var(--border-color)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                        }}
                      >
                        <textarea
                          rows={2}
                          className="form-textarea"
                          value={t.quote}
                          onChange={(e) =>
                            setTestimonials((prev) =>
                              prev.map((x) =>
                                x.id === t.id ? { ...x, quote: e.target.value } : x
                              )
                            )
                          }
                        />
                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            className="form-input"
                            value={t.author}
                            onChange={(e) =>
                              setTestimonials((prev) =>
                                prev.map((x) =>
                                  x.id === t.id ? { ...x, author: e.target.value } : x
                                )
                              )
                            }
                          />
                          <input
                            className="form-input"
                            value={t.role}
                            onChange={(e) =>
                              setTestimonials((prev) =>
                                prev.map((x) =>
                                  x.id === t.id ? { ...x, role: e.target.value } : x
                                )
                              )
                            }
                          />
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() =>
                              setTestimonials((prev) => prev.filter((x) => x.id !== t.id))
                            }
                          >
                            <Trash2 size={14} color="#ef4444" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <textarea
                        rows={2}
                        className="form-textarea"
                        placeholder="New testimonial quote..."
                        value={newTestimonial.quote}
                        onChange={(e) =>
                          setNewTestimonial({ ...newTestimonial, quote: e.target.value })
                        }
                      />
                      <div style={{ display: 'flex', gap: 8 }}>
                        <input
                          className="form-input"
                          placeholder="Author Name"
                          value={newTestimonial.author}
                          onChange={(e) =>
                            setNewTestimonial({ ...newTestimonial, author: e.target.value })
                          }
                        />
                        <input
                          className="form-input"
                          placeholder="Role / Company"
                          value={newTestimonial.role}
                          onChange={(e) =>
                            setNewTestimonial({ ...newTestimonial, role: e.target.value })
                          }
                        />
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => {
                            if (!newTestimonial.quote.trim() || !newTestimonial.author.trim()) return;
                            setTestimonials((prev) => [
                              ...prev,
                              { id: `test-${Date.now()}`, ...newTestimonial },
                            ]);
                            setNewTestimonial({ quote: '', author: '', role: '', avatar: '' });
                            showToast('Testimonial added!');
                          }}
                        >
                          <Plus size={14} /> Add
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Blog Manager */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h4 style={{ fontSize: 14, fontWeight: 700 }}>Blog Posts</h4>
                      <button
                        type="button"
                        className="admin-inline-chip"
                        onClick={() => toggleSectionVisibility('blog')}
                      >
                        {data.sectionsVisibility.blog ? <Eye size={12} /> : <EyeOff size={12} />}
                        {data.sectionsVisibility.blog ? 'Shown on Page' : 'Modal Only'}
                      </button>
                    </div>

                    {data.blog.items.map((post) => (
                      <div
                        key={post.id}
                        style={{
                          padding: 10,
                          borderRadius: 10,
                          border: '1px solid var(--border-color)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 700 }}>{post.title}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                            {post.date} • {post.readTime}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() =>
                            updateBlog({
                              items: data.blog.items.filter((x) => x.id !== post.id),
                            })
                          }
                        >
                          <Trash2 size={14} color="#ef4444" />
                        </button>
                      </div>
                    ))}

                    <input
                      className="form-input"
                      placeholder="New Article Title"
                      value={newBlog.title}
                      onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                    />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        className="form-input"
                        placeholder="Date (e.g. Dec 2024)"
                        value={newBlog.date}
                        onChange={(e) => setNewBlog({ ...newBlog, date: e.target.value })}
                      />
                      <input
                        className="form-input"
                        placeholder="Read Time"
                        value={newBlog.readTime}
                        onChange={(e) => setNewBlog({ ...newBlog, readTime: e.target.value })}
                      />
                    </div>
                    <textarea
                      rows={2}
                      className="form-textarea"
                      placeholder="Short excerpt..."
                      value={newBlog.excerpt}
                      onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                    />
                    <textarea
                      rows={3}
                      className="form-textarea"
                      placeholder="Full article content..."
                      value={newBlog.content}
                      onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                    />
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        if (!newBlog.title.trim()) return;
                        updateBlog({
                          items: [...data.blog.items, { id: `blog-${Date.now()}`, ...newBlog }],
                        });
                        setNewBlog({
                          title: '',
                          date: 'Dec 2024',
                          readTime: '4 min read',
                          excerpt: '',
                          content: '',
                        });
                        showToast('Blog post added!');
                      }}
                    >
                      <Plus size={14} /> Publish Article
                    </button>
                  </div>
                </>
              )}

              {/* TAB 6: CONTACT & FOOTER */}
              {adminTab === 'contact' && (
                <>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Contact & Footer Info</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div className="form-field">
                        <label className="form-label">Badge</label>
                        <input
                          className="form-input"
                          value={data.contact.badge}
                          onChange={(e) => updateContact({ badge: e.target.value })}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">CTA Button</label>
                        <input
                          className="form-input"
                          value={data.contact.buttonText}
                          onChange={(e) => updateContact({ buttonText: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="form-field">
                      <label className="form-label">Heading</label>
                      <input
                        className="form-input"
                        value={data.contact.title}
                        onChange={(e) => updateContact({ title: e.target.value })}
                      />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Description</label>
                      <textarea
                        rows={2}
                        className="form-textarea"
                        value={data.contact.description}
                        onChange={(e) => updateContact({ description: e.target.value })}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div className="form-field">
                        <label className="form-label">Email</label>
                        <input
                          className="form-input"
                          value={data.contact.email}
                          onChange={(e) => updateContact({ email: e.target.value })}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Phone</label>
                        <input
                          className="form-input"
                          value={data.contact.phone}
                          onChange={(e) => updateContact({ phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div className="form-field">
                        <label className="form-label">Copyright</label>
                        <input
                          className="form-input"
                          value={data.contact.copyright}
                          onChange={(e) => updateContact({ copyright: e.target.value })}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Right Footer Note</label>
                        <input
                          className="form-input"
                          value={data.contact.madeWith}
                          onChange={(e) => updateContact({ madeWith: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Social Links</h4>
                    {data.contact.socials.map((soc) => (
                      <div key={soc.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <select
                          className="form-select"
                          style={{ maxWidth: 120 }}
                          value={soc.platform}
                          onChange={(e) =>
                            updateContact({
                              socials: data.contact.socials.map((x) =>
                                x.id === soc.id ? { ...x, platform: e.target.value } : x
                              ),
                            })
                          }
                        >
                          <option value="github">GitHub</option>
                          <option value="linkedin">LinkedIn</option>
                          <option value="twitter">Twitter</option>
                          <option value="instagram">Instagram</option>
                          <option value="globe">Website</option>
                        </select>
                        <input
                          className="form-input"
                          value={soc.url}
                          onChange={(e) =>
                            updateContact({
                              socials: data.contact.socials.map((x) =>
                                x.id === soc.id ? { ...x, url: e.target.value } : x
                              ),
                            })
                          }
                        />
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() =>
                            updateContact({
                              socials: data.contact.socials.filter((x) => x.id !== soc.id),
                            })
                          }
                        >
                          <Trash2 size={14} color="#ef4444" />
                        </button>
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                      <select
                        className="form-select"
                        style={{ maxWidth: 120 }}
                        value={newSocial.platform}
                        onChange={(e) =>
                          setNewSocial({
                            ...newSocial,
                            platform: e.target.value,
                            label: e.target.value,
                          })
                        }
                      >
                        <option value="github">GitHub</option>
                        <option value="linkedin">LinkedIn</option>
                        <option value="twitter">Twitter</option>
                        <option value="instagram">Instagram</option>
                        <option value="globe">Website</option>
                      </select>
                      <input
                        className="form-input"
                        placeholder="https://..."
                        value={newSocial.url}
                        onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
                      />
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          if (!newSocial.url.trim()) return;
                          updateContact({
                            socials: [
                              ...data.contact.socials,
                              { id: `soc-${Date.now()}`, ...newSocial },
                            ],
                          });
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* TAB 7: SECTION VISIBILITY & CUSTOM SECTIONS */}
              {adminTab === 'sections' && (
                <>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>
                      Built-In Sections (Show / Hide)
                    </h4>
                    {[
                      { key: 'hero', label: 'Hero Section' },
                      { key: 'about', label: 'About Me & Stats' },
                      { key: 'skills', label: 'My Skills' },
                      { key: 'projects', label: 'Featured Projects' },
                      { key: 'game', label: 'Career Journey Game' },
                      { key: 'blog', label: 'Blog Section (On-Page)' },
                      { key: 'contact', label: 'Footer & Contact' },
                    ].map((s) => (
                      <div
                        key={s.key}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 12px',
                          borderRadius: 8,
                          background: 'var(--bg-input)',
                        }}
                      >
                        <span style={{ fontSize: 13.5, fontWeight: 600 }}>{s.label}</span>
                        <button
                          type="button"
                          onClick={() => toggleSectionVisibility(s.key)}
                          className="admin-inline-chip"
                        >
                          {data.sectionsVisibility[s.key] ? (
                            <>
                              <Eye size={12} /> Visible
                            </>
                          ) : (
                            <>
                              <EyeOff size={12} /> Hidden
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add Custom Section */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Add Custom Section</h4>
                    <input
                      className="form-input"
                      placeholder="Badge (e.g. SERVICES)"
                      value={newSection.badge}
                      onChange={(e) => setNewSection({ ...newSection, badge: e.target.value })}
                    />
                    <input
                      className="form-input"
                      placeholder="Section Title"
                      value={newSection.title}
                      onChange={(e) => setNewSection({ ...newSection, title: e.target.value })}
                    />
                    <input
                      className="form-input"
                      placeholder="Subtitle / Description"
                      value={newSection.subtitle}
                      onChange={(e) => setNewSection({ ...newSection, subtitle: e.target.value })}
                    />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        className="form-input"
                        placeholder="CTA Button Text (optional)"
                        value={newSection.ctaText}
                        onChange={(e) => setNewSection({ ...newSection, ctaText: e.target.value })}
                      />
                      <input
                        className="form-input"
                        placeholder="CTA Link (#contact)"
                        value={newSection.ctaLink}
                        onChange={(e) => setNewSection({ ...newSection, ctaLink: e.target.value })}
                      />
                    </div>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        if (!newSection.title.trim()) return;
                        addCustomSection({
                          id: `custom-${Date.now()}`,
                          ...newSection,
                          visible: true,
                          items: [
                            {
                              id: `ci-${Date.now()}`,
                              tag: '01',
                              heading: 'Full-Stack Web Apps',
                              description: 'Modern React & Node.js applications built for speed.',
                            },
                          ],
                        });
                        showToast(`Added custom section "${newSection.title}"!`);
                      }}
                    >
                      <Plus size={14} /> Add Section to Portfolio
                    </button>
                  </div>

                  {/* Manage Custom Sections */}
                  {data.customSections.map((sec) => {
                    const cardDraft = newCardInputs[sec.id] || {
                      tag: '',
                      heading: '',
                      description: '',
                    };
                    return (
                      <div
                        key={sec.id}
                        style={{
                          padding: 16,
                          borderRadius: 12,
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-color)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{sec.title}</span>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => deleteCustomSection(sec.id)}
                          >
                            <Trash2 size={14} color="#ef4444" />
                          </button>
                        </div>
                        <input
                          className="form-input"
                          value={sec.title}
                          onChange={(e) =>
                            updateCustomSection(sec.id, { title: e.target.value })
                          }
                        />
                        <input
                          className="form-input"
                          value={sec.subtitle}
                          onChange={(e) =>
                            updateCustomSection(sec.id, { subtitle: e.target.value })
                          }
                        />

                        {sec.items?.map((item) => (
                          <div key={item.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <input
                              className="form-input"
                              value={item.heading}
                              onChange={(e) =>
                                updateCustomSection(sec.id, {
                                  items: sec.items.map((x) =>
                                    x.id === item.id ? { ...x, heading: e.target.value } : x
                                  ),
                                })
                              }
                            />
                            <button
                              type="button"
                              className="icon-btn"
                              onClick={() =>
                                updateCustomSection(sec.id, {
                                  items: sec.items.filter((x) => x.id !== item.id),
                                })
                              }
                            >
                              <Trash2 size={13} color="#ef4444" />
                            </button>
                          </div>
                        ))}

                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            className="form-input"
                            placeholder="Card title"
                            value={cardDraft.heading}
                            onChange={(e) =>
                              setNewCardInputs({
                                ...newCardInputs,
                                [sec.id]: { ...cardDraft, heading: e.target.value },
                              })
                            }
                          />
                          <input
                            className="form-input"
                            placeholder="Card text"
                            value={cardDraft.description}
                            onChange={(e) =>
                              setNewCardInputs({
                                ...newCardInputs,
                                [sec.id]: { ...cardDraft, description: e.target.value },
                              })
                            }
                          />
                          <button
                            type="button"
                            className="btn-primary"
                            onClick={() => {
                              if (!cardDraft.heading.trim()) return;
                              updateCustomSection(sec.id, {
                                items: [
                                  ...(sec.items || []),
                                  {
                                    id: `ci-${Date.now()}`,
                                    tag: cardDraft.tag || 'FEATURE',
                                    heading: cardDraft.heading,
                                    description: cardDraft.description,
                                  },
                                ],
                              });
                              setNewCardInputs({
                                ...newCardInputs,
                                [sec.id]: { tag: '', heading: '', description: '' },
                              });
                            }}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}

              {/* TAB 8: THEME, TEXT COLOR & BACKUP */}
              {adminTab === 'theme' && (
                <>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 14,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Palette size={15} /> Theme Mode & Dynamic Colors
                    </h4>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13 }}>Dark Mode / Light Mode</span>
                      <button type="button" className="btn-primary" onClick={toggleThemeMode}>
                        {data.theme.mode === 'dark' ? 'Dark Mode ON (Switch Light)' : 'Light Mode ON (Switch Dark)'}
                      </button>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13 }}>Custom Text Color Override</span>
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={() =>
                          updateTheme({ textColorEnabled: !data.theme.textColorEnabled })
                        }
                      >
                        {data.theme.textColorEnabled ? 'Enabled (Turn Off)' : 'Disabled (Turn On)'}
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                      <div className="form-field">
                        <label className="form-label">Accent Color</label>
                        <input
                          type="color"
                          value={data.theme.accentColor}
                          onChange={(e) => updateTheme({ accentColor: e.target.value })}
                          style={{ width: '100%', height: 38, borderRadius: 8, cursor: 'pointer' }}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Dark Text Color</label>
                        <input
                          type="color"
                          value={data.theme.darkTextColor}
                          onChange={(e) =>
                            updateTheme({ textColorEnabled: true, darkTextColor: e.target.value })
                          }
                          style={{ width: '100%', height: 38, borderRadius: 8, cursor: 'pointer' }}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Light Text Color</label>
                        <input
                          type="color"
                          value={data.theme.lightTextColor}
                          onChange={(e) =>
                            updateTheme({ textColorEnabled: true, lightTextColor: e.target.value })
                          }
                          style={{ width: '100%', height: 38, borderRadius: 8, cursor: 'pointer' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 style={{ fontSize: 14, fontWeight: 700 }}>Backup & Reset</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      <button type="button" className="btn-outline" onClick={handleExportJson}>
                        <Download size={14} /> Export JSON
                      </button>
                      <label className="btn-outline" style={{ cursor: 'pointer' }}>
                        <Upload size={14} /> Import JSON
                        <input
                          type="file"
                          accept=".json,application/json"
                          onChange={handleImportJson}
                          style={{ display: 'none' }}
                        />
                      </label>
                      <button
                        type="button"
                        className="btn-outline"
                        style={{ color: '#ef4444', borderColor: 'rgba(239,68,68,0.45)' }}
                        onClick={resetAllData}
                      >
                        <RotateCcw size={14} /> Reset Default
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
