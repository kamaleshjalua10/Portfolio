import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import {
  getSavedAdminSession,
  saveAdminSession,
  verifyAdminCredentials,
} from '../config/auth';

const STORAGE_KEY = 'codecraft_portfolio_data_v1';
const SKILLS_MIGRATION_KEY = 'codecraft_skills_v2_migrated';
const TECHSTACK_MIGRATION_KEY = 'codecraft_techstack_v3_migrated';
const PUBLIC_ASSETS_MIGRATION_KEY = 'codecraft_public_assets_v3_migrated';

const PortfolioContext = createContext(null);

function loadStoredPortfolio() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw);
    const shouldMigrateSkills = !localStorage.getItem(SKILLS_MIGRATION_KEY);
    if (shouldMigrateSkills) {
      localStorage.setItem(SKILLS_MIGRATION_KEY, '1');
    }
    const shouldMigrateTechStack = !localStorage.getItem(TECHSTACK_MIGRATION_KEY);
    if (shouldMigrateTechStack) {
      localStorage.setItem(TECHSTACK_MIGRATION_KEY, '1');
    }
    const shouldMigratePublicAssets = !localStorage.getItem(PUBLIC_ASSETS_MIGRATION_KEY);
    if (shouldMigratePublicAssets) {
      localStorage.setItem(PUBLIC_ASSETS_MIGRATION_KEY, '1');
    }
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      theme: { ...DEFAULT_PORTFOLIO_DATA.theme, ...(parsed.theme || {}) },
      sectionsVisibility: {
        ...DEFAULT_PORTFOLIO_DATA.sectionsVisibility,
        ...(parsed.sectionsVisibility || {}),
      },
      navbar: { ...DEFAULT_PORTFOLIO_DATA.navbar, ...(parsed.navbar || {}) },
      hero: {
        ...DEFAULT_PORTFOLIO_DATA.hero,
        ...(parsed.hero || {}),
        ...(shouldMigratePublicAssets ||
        parsed.hero?.profileImage === '/images/alex-portrait.jpg'
          ? {
              profileImage: DEFAULT_PORTFOLIO_DATA.hero.profileImage,
              cvUrl: DEFAULT_PORTFOLIO_DATA.hero.cvUrl,
              cvFileName: DEFAULT_PORTFOLIO_DATA.hero.cvFileName,
            }
          : {}),
        ...(shouldMigrateTechStack
          ? { techStack: DEFAULT_PORTFOLIO_DATA.hero.techStack }
          : {}),
        codeCard: {
          ...DEFAULT_PORTFOLIO_DATA.hero.codeCard,
          ...(parsed.hero?.codeCard || {}),
        },
      },
      about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about || {}) },
      skills: shouldMigrateSkills
        ? DEFAULT_PORTFOLIO_DATA.skills
        : { ...DEFAULT_PORTFOLIO_DATA.skills, ...(parsed.skills || {}) },
      projects: { ...DEFAULT_PORTFOLIO_DATA.projects, ...(parsed.projects || {}) },
      blog: { ...DEFAULT_PORTFOLIO_DATA.blog, ...(parsed.blog || {}) },
      contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : DEFAULT_PORTFOLIO_DATA.testimonials,
      customSections: Array.isArray(parsed.customSections)
        ? parsed.customSections
        : [],
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

function hexToRgb(hex) {
  const clean = String(hex || '#7c5cff').replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return '124, 92, 255';
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(loadStoredPortfolio);
  const [isAdmin, setIsAdmin] = useState(getSavedAdminSession);
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false);
  const [adminTab, setAdminTab] = useState('hero');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persist data to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error('Storage save failed:', err);
    }
  }, [data]);

  // Keep browser tab title synced with brand & developer name
  useEffect(() => {
    const brand = data.navbar?.brandName || 'Code by Kamalesh';
    const devName = data.hero?.name || 'Kamalesh';
    document.title = `${brand} — ${devName} | Developer Portfolio`;
  }, [data.navbar?.brandName, data.hero?.name]);

  // Sync theme variables onto document root
  useEffect(() => {
    const { mode, accentColor, textColorEnabled, darkTextColor, lightTextColor } =
      data.theme;
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.classList.toggle('dark', mode === 'dark');
    root.classList.toggle('light', mode === 'light');
    root.style.setProperty('--accent', accentColor || '#7c5cff');
    root.style.setProperty('--accent-rgb', hexToRgb(accentColor));

    if (textColorEnabled) {
      const activeText = mode === 'dark' ? darkTextColor : lightTextColor;
      root.style.setProperty('--text-primary', activeText);
      root.style.setProperty('--text-secondary', activeText);
      root.style.setProperty('--text-custom-active', '1');
    } else {
      root.style.removeProperty('--text-primary');
      root.style.removeProperty('--text-secondary');
      root.style.setProperty('--text-custom-active', '0');
    }
  }, [data.theme]);

  // Auth actions
  const login = useCallback(
    (email, password) => {
      if (verifyAdminCredentials(email, password)) {
        setIsAdmin(true);
        saveAdminSession(true);
        setLoginModalOpen(false);
        setAdminDrawerOpen(true);
        showToast('Welcome back, Admin! Full edit mode enabled.');
        return { ok: true };
      }
      return {
        ok: false,
        error: 'Access denied. Only the authorized admin email and password can sign in.',
      };
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setIsAdmin(false);
    saveAdminSession(false);
    setAdminDrawerOpen(false);
    showToast('Signed out of Admin mode.');
  }, [showToast]);

  // Theme actions (Dark/Light toggle & text color can also be toggled by visitor or admin)
  const toggleThemeMode = useCallback(() => {
    setData((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        mode: prev.theme.mode === 'dark' ? 'light' : 'dark',
      },
    }));
  }, []);

  const updateTheme = useCallback((partial) => {
    setData((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...partial },
    }));
  }, []);

  // Admin mutation helpers
  const updateNavbar = useCallback((partial) => {
    setData((prev) => ({ ...prev, navbar: { ...prev.navbar, ...partial } }));
  }, []);

  const updateHero = useCallback((partial) => {
    setData((prev) => ({ ...prev, hero: { ...prev.hero, ...partial } }));
  }, []);

  const updateAbout = useCallback((partial) => {
    setData((prev) => ({ ...prev, about: { ...prev.about, ...partial } }));
  }, []);

  const updateSkills = useCallback((partial) => {
    setData((prev) => ({ ...prev, skills: { ...prev.skills, ...partial } }));
  }, []);

  const updateProjects = useCallback((partial) => {
    setData((prev) => ({ ...prev, projects: { ...prev.projects, ...partial } }));
  }, []);

  const updateBlog = useCallback((partial) => {
    setData((prev) => ({ ...prev, blog: { ...prev.blog, ...partial } }));
  }, []);

  const setTestimonials = useCallback((updater) => {
    setData((prev) => ({
      ...prev,
      testimonials:
        typeof updater === 'function' ? updater(prev.testimonials) : updater,
    }));
  }, []);

  const updateContact = useCallback((partial) => {
    setData((prev) => ({ ...prev, contact: { ...prev.contact, ...partial } }));
  }, []);

  const toggleSectionVisibility = useCallback((key) => {
    setData((prev) => ({
      ...prev,
      sectionsVisibility: {
        ...prev.sectionsVisibility,
        [key]: !prev.sectionsVisibility[key],
      },
    }));
  }, []);

  const addCustomSection = useCallback((section) => {
    setData((prev) => ({
      ...prev,
      customSections: [...prev.customSections, section],
    }));
  }, []);

  const updateCustomSection = useCallback((id, partial) => {
    setData((prev) => ({
      ...prev,
      customSections: prev.customSections.map((sec) =>
        sec.id === id ? { ...sec, ...partial } : sec
      ),
    }));
  }, []);

  const deleteCustomSection = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      customSections: prev.customSections.filter((sec) => sec.id !== id),
    }));
  }, []);

  const resetAllData = useCallback(() => {
    setData(DEFAULT_PORTFOLIO_DATA);
    showToast('Portfolio reset to default CodeCraft layout.');
  }, [showToast]);

  const importPortfolioJson = useCallback(
    (rawJson) => {
      try {
        const parsed = JSON.parse(rawJson);
        setData({ ...DEFAULT_PORTFOLIO_DATA, ...parsed });
        showToast('Portfolio configuration imported successfully.');
        return true;
      } catch {
        showToast('Invalid JSON backup file.', 'error');
        return false;
      }
    },
    [showToast]
  );

  const openAdminAtTab = useCallback(
    (tab) => {
      if (!isAdmin) {
        setLoginModalOpen(true);
        return;
      }
      if (tab) setAdminTab(tab);
      setAdminDrawerOpen(true);
    },
    [isAdmin]
  );

  return (
    <PortfolioContext.Provider
      value={{
        data,
        setData,
        isAdmin,
        login,
        logout,
        loginModalOpen,
        setLoginModalOpen,
        adminDrawerOpen,
        setAdminDrawerOpen,
        adminTab,
        setAdminTab,
        openAdminAtTab,
        toast,
        showToast,
        toggleThemeMode,
        updateTheme,
        updateNavbar,
        updateHero,
        updateAbout,
        updateSkills,
        updateProjects,
        updateBlog,
        setTestimonials,
        updateContact,
        toggleSectionVisibility,
        addCustomSection,
        updateCustomSection,
        deleteCustomSection,
        resetAllData,
        importPortfolioJson,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
