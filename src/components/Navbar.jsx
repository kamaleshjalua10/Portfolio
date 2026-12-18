import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Lock,
  Menu,
  Moon,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const ACCENT_PRESETS = ['#7c5cff', '#3b82f6', '#10b981', '#ec4899', '#f59e0b', '#06b6d4'];
const DARK_TEXT_PRESETS = ['#ffffff', '#e2e8f0', '#dbeafe', '#d1fae5', '#fef3c7'];
const LIGHT_TEXT_PRESETS = ['#0f172a', '#1e293b', '#312e81', '#064e3b', '#4c1d95'];

export default function Navbar({ onOpenHireModal, onOpenBlogModal }) {
  const {
    data,
    isAdmin,
    toggleThemeMode,
    updateTheme,
    openAdminAtTab,
    setLoginModalOpen,
  } = usePortfolio();

  const { navbar, theme, sectionsVisibility } = data;
  const [activeNav, setActiveNav] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const popoverRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const ids = ['home', 'about', 'skills', 'projects', 'blog', 'contact'];
      const scrollPos = window.scrollY + 130;
      for (let i = ids.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(`#${ids[i]}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    setMobileOpen(false);
    if (href === '#blog' && !sectionsVisibility.blog) {
      e.preventDefault();
      setActiveNav('#blog');
      onOpenBlogModal();
      return;
    }
    setActiveNav(href);
  };

  const isDark = theme.mode === 'dark';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand-logo" onClick={() => setActiveNav('#home')}>
          <span className="brand-icon">
            <Code2 size={22} strokeWidth={2.4} />
          </span>
          <span>{navbar.brandName}</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {navbar.links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`nav-link ${activeNav === link.href ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            className="icon-btn"
            onClick={toggleThemeMode}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle dark or light mode"
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Text Color & Theme Customizer */}
          <div style={{ position: 'relative' }} ref={popoverRef}>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              title="Customize Text Color & Accent"
              aria-label="Customize text color and accent"
            >
              <Palette size={17} />
            </button>

            {themeMenuOpen && (
              <div className="theme-popover">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 700 }}>Appearance & Text Color</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateTheme({
                        accentColor: '#7c5cff',
                        textColorEnabled: false,
                        darkTextColor: '#f8fafc',
                        lightTextColor: '#0f172a',
                      })
                    }
                    title="Reset colors"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 11,
                    }}
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                </div>

                {/* Dark / Light Switch */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: 'var(--bg-input)',
                    border: '1px solid var(--border-color)',
                    marginBottom: 12,
                  }}
                >
                  <span style={{ fontSize: 12.5, fontWeight: 600 }}>
                    {isDark ? 'Dark Mode On' : 'Light Mode On'}
                  </span>
                  <button
                    type="button"
                    onClick={toggleThemeMode}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      border: 'none',
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: 'var(--accent)',
                      color: '#fff',
                    }}
                  >
                    {isDark ? 'Turn Off' : 'Turn On'}
                  </button>
                </div>

                {/* Custom Text Color Toggle */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Custom Text Color
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateTheme({ textColorEnabled: !theme.textColorEnabled })
                    }
                    style={{
                      padding: '3px 9px',
                      borderRadius: 999,
                      border: '1px solid var(--border-strong)',
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: theme.textColorEnabled ? 'var(--accent)' : 'transparent',
                      color: theme.textColorEnabled ? '#fff' : 'var(--text-muted)',
                    }}
                  >
                    {theme.textColorEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14 }}>
                  {(isDark ? DARK_TEXT_PRESETS : LIGHT_TEXT_PRESETS).map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() =>
                        updateTheme({
                          textColorEnabled: true,
                          ...(isDark ? { darkTextColor: col } : { lightTextColor: col }),
                        })
                      }
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: col,
                        border:
                          (isDark ? theme.darkTextColor : theme.lightTextColor) === col &&
                          theme.textColorEnabled
                            ? '2px solid var(--accent)'
                            : '1px solid var(--border-strong)',
                        cursor: 'pointer',
                      }}
                      aria-label={`Select text color ${col}`}
                    />
                  ))}
                  <input
                    type="color"
                    value={isDark ? theme.darkTextColor : theme.lightTextColor}
                    onChange={(e) =>
                      updateTheme({
                        textColorEnabled: true,
                        ...(isDark
                          ? { darkTextColor: e.target.value }
                          : { lightTextColor: e.target.value }),
                      })
                    }
                    title="Pick any text color"
                    style={{
                      width: 26,
                      height: 24,
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                    }}
                  />
                </div>

                {/* Accent Color Picker */}
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                    marginBottom: 8,
                  }}
                >
                  Accent Color
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  {ACCENT_PRESETS.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => updateTheme({ accentColor: col })}
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: col,
                        border:
                          theme.accentColor === col
                            ? '2px solid var(--text-primary)'
                            : '1px solid transparent',
                        cursor: 'pointer',
                      }}
                      aria-label={`Select accent color ${col}`}
                    />
                  ))}
                  <input
                    type="color"
                    value={theme.accentColor}
                    onChange={(e) => updateTheme({ accentColor: e.target.value })}
                    title="Pick custom accent color"
                    style={{
                      width: 26,
                      height: 24,
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Admin Login / Studio Button (desktop/tablet; moved to mobile drawer on <=760px) */}
          {isAdmin ? (
            <button
              type="button"
              className="admin-inline-chip nav-admin-desktop"
              onClick={() => openAdminAtTab('hero')}
              title="Open Admin Studio"
            >
              <ShieldCheck size={14} />
              <span>Admin</span>
            </button>
          ) : (
            <button
              type="button"
              className="icon-btn nav-admin-desktop"
              onClick={() => setLoginModalOpen(true)}
              title="Admin Login"
              aria-label="Admin Login"
            >
              <Lock size={15} />
            </button>
          )}

          {/* Hire Me CTA */}
          <button type="button" className="btn-primary nav-hire-btn" onClick={onOpenHireModal}>
            <span>{navbar.hireMeText}</span>
            <ArrowUpRight size={15} />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileOpen && (
        <div className="mobile-nav-drawer">
          {navbar.links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`mobile-nav-link ${activeNav === link.href ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}

          <div className="mobile-nav-footer">
            {isAdmin ? (
              <button
                type="button"
                className="admin-inline-chip"
                style={{ padding: '7px 14px', fontSize: 12.5 }}
                onClick={() => {
                  setMobileOpen(false);
                  openAdminAtTab('hero');
                }}
              >
                <ShieldCheck size={14} />
                <span>Open Admin Studio</span>
              </button>
            ) : (
              <button
                type="button"
                className="btn-outline"
                style={{ padding: '7px 14px', fontSize: 12.5 }}
                onClick={() => {
                  setMobileOpen(false);
                  setLoginModalOpen(true);
                }}
              >
                <Lock size={13} />
                <span>Admin Login</span>
              </button>
            )}

            <button
              type="button"
              className="btn-primary"
              style={{ padding: '8px 16px', fontSize: 12.5 }}
              onClick={() => {
                setMobileOpen(false);
                onOpenHireModal();
              }}
            >
              <span>{navbar.hireMeText}</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
