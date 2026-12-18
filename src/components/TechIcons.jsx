import React from 'react';

export const TECH_ICON_OPTIONS = [
  { key: 'java', label: 'Java' },
  { key: 'springboot', label: 'Spring Boot' },
  { key: 'hibernate', label: 'Hibernate' },
  { key: 'mysql', label: 'MySQL' },
  { key: 'react', label: 'React.js' },
  { key: 'js', label: 'JavaScript' },
  { key: 'git', label: 'Git' },
  { key: 'github', label: 'GitHub' },
  { key: 'ai', label: 'AI' },
  { key: 'html', label: 'HTML5' },
  { key: 'css', label: 'CSS3' },
  { key: 'ts', label: 'TypeScript' },
  { key: 'node', label: 'Node.js' },
  { key: 'nextjs', label: 'Next.js' },
  { key: 'tailwind', label: 'Tailwind CSS' },
  { key: 'python', label: 'Python' },
  { key: 'docker', label: 'Docker' },
  { key: 'custom', label: 'Code Badge' },
];

export function TechBadgeIcon({ iconKey = 'custom', name = '', size = 26 }) {
  const key = (iconKey || name || '').toLowerCase();

  if (key.includes('html')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#E44D26" />
        <path d="M16 5v22.1l7.3-2.8L25 5H16z" fill="#F16529" />
        <path
          d="M16 13.5h-4.1l-.3-3.2H16V7.2H8.4l.8 9.4H16v-3.1zm0 7.7l-3.4-.9-.2-2.4H9.3l.4 4.8L16 24.4v-3.2z"
          fill="#EBEBEB"
        />
        <path
          d="M16 13.5v3.1h3.8l-.4 3.7-3.4.9v3.2l6.3-1.7.8-9.2H16zm0-6.3v3.1h7.3l.3-3.1H16z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key.includes('css')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#1572B6" />
        <path d="M16 5v22.1l7.3-2.8L25 5H16z" fill="#33A9DC" />
        <path
          d="M16 13.5h-4.1l-.3-3.2H16V7.2H8.4l.8 9.4H16v-3.1zm0 7.7l-3.4-.9-.2-2.4H9.3l.4 4.8L16 24.4v-3.2z"
          fill="#EBEBEB"
        />
        <path
          d="M16 13.5v3.1h3.8l-.4 3.7-3.4.9v3.2l6.3-1.7.8-9.2H16zm0-6.3v3.1h7.3l.3-3.1H16z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === 'js' || key.includes('javascript')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
        <path
          d="M18.6 22.5c.6 1 1.4 1.7 2.8 1.7 1.2 0 1.9-.6 1.9-1.4 0-1-.8-1.3-2.1-1.9l-.7-.3c-2.1-.9-3.4-2-3.4-4.3 0-2.1 1.6-3.7 4.2-3.7 1.8 0 3.1.6 4 2.3l-2.2 1.4c-.5-.9-1-1.2-1.8-1.2-.8 0-1.4.5-1.4 1.2 0 .9.5 1.2 1.8 1.8l.7.3c2.4 1 3.8 2.1 3.8 4.5 0 2.6-2 4-4.7 4-2.6 0-4.3-1.3-5.2-2.9l2.3-1.5zm-9.5.2c.4.8.8 1.4 1.7 1.4.9 0 1.5-.3 1.5-1.7v-9.2h2.7v9.3c0 2.8-1.7 4.1-4.1 4.1-2.2 0-3.5-1.1-4.1-2.5l2.3-1.4z"
          fill="#111827"
        />
      </svg>
    );
  }

  if (key === 'ts' || key.includes('typescript')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="4" fill="#3178C6" />
        <path
          d="M18.1 15.6H15v10.2h-2.7V15.6H9.2v-2.3h8.9v2.3zm8.2 7.2c0 2.1-1.6 3.3-4.1 3.3-1.8 0-3.3-.6-4.2-1.5l1.3-2c.8.8 1.7 1.2 2.9 1.2 1 0 1.5-.4 1.5-1 0-.7-.5-1-2-1.5-2.2-.7-3.4-1.6-3.4-3.5 0-2 1.6-3.3 3.9-3.3 1.5 0 2.8.4 3.8 1.2l-1.2 1.9c-.8-.6-1.6-.9-2.5-.9-.9 0-1.4.4-1.4.9 0 .6.4.9 2 1.4 2.2.7 3.4 1.6 3.4 3.8z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key.includes('react')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.6" />
        <ellipse
          cx="16"
          cy="16"
          rx="12"
          ry="4.6"
          transform="rotate(60 16 16)"
          stroke="#61DAFB"
          strokeWidth="1.6"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="12"
          ry="4.6"
          transform="rotate(120 16 16)"
          stroke="#61DAFB"
          strokeWidth="1.6"
        />
      </svg>
    );
  }

  if (key.includes('node')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 3L27 9.3v13.4L16 29 5 22.7V9.3L16 3z"
          fill="#539E43"
          fillOpacity="0.2"
          stroke="#68A063"
          strokeWidth="2"
        />
        <text
          x="16"
          y="19"
          textAnchor="middle"
          fill="#78C26F"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          JS
        </text>
      </svg>
    );
  }

  if (key.includes('next')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="12.5" fill="#111827" stroke="currentColor" strokeOpacity="0.25" />
        <path d="M12 21V11l9.8 11.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M20.5 11v6.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('tailwind')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 9c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C20.3 10.4 18.9 9 16 9zM10 16.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.6 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.6-2.6-5.5-2.6z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  if (key.includes('github')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#1F2937" stroke="#6B7280" strokeOpacity="0.4" />
        <path
          d="M16 7.5c-4.7 0-8.5 3.8-8.5 8.5 0 3.76 2.44 6.95 5.82 8.07.43.08.58-.18.58-.41 0-.2-.01-.87-.01-1.58-2.14.4-2.7-.52-2.87-1-.1-.25-.52-1-.88-1.2-.3-.16-.73-.56-.01-.57.68-.01 1.16.62 1.32.88.78 1.3 2.02.94 2.52.71.08-.56.3-.94.55-1.15-1.9-.21-3.88-.95-3.88-4.21 0-.93.33-1.69.88-2.29-.09-.22-.39-1.09.08-2.26 0 0 .72-.23 2.34.87a8.1 8.1 0 0 1 4.26 0c1.62-1.11 2.34-.87 2.34-.87.47 1.17.17 2.04.08 2.26.55.6.88 1.36.88 2.29 0 3.27-1.99 4-3.89 4.21.31.27.58.79.58 1.6 0 1.15-.01 2.08-.01 2.37 0 .23.15.5.59.41A8.5 8.5 0 0 0 24.5 16c0-4.7-3.8-8.5-8.5-8.5z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key.includes('git')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect
          x="16"
          y="3"
          width="18.4"
          height="18.4"
          rx="3"
          transform="rotate(45 16 3)"
          fill="#F05032"
        />
        <circle cx="16" cy="11.5" r="2" fill="#FFFFFF" />
        <circle cx="16" cy="20.5" r="2" fill="#FFFFFF" />
        <circle cx="20.5" cy="16" r="2" fill="#FFFFFF" />
        <path d="M16 11.5v9M16 13.5l4.5 2.5" stroke="#FFFFFF" strokeWidth="1.8" />
      </svg>
    );
  }

  if (key.includes('python')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="6" fill="#3776AB" />
        <text x="16" y="20" textAnchor="middle" fill="#FFD43B" fontSize="11" fontWeight="800">
          Py
        </text>
      </svg>
    );
  }

  if (key === 'java' || (key.includes('java') && !key.includes('javascript'))) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="#EA2D2E" fillOpacity="0.16" stroke="#F89820" strokeWidth="1.4" />
        <path
          d="M12.5 21.5c2.2.7 6.8.6 8.3-.5M11.5 18.6c2.6.6 6.7.5 8.4-.4"
          stroke="#5382A1"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16.2 7.5c1.5 1.8-1.8 3.2-.4 5.2M18.6 8.4c1 1.4-1.2 2.5-.2 4"
          stroke="#F89820"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M10.5 24.2h11" stroke="#F89820" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('spring')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="12.5" fill="#6DB33F" />
        <path
          d="M21.5 10.5c-4.5.3-9 3.6-9.5 8.4-.2 1.8.6 3.1 2.2 3.4 3 .5 6.8-2.3 7.5-7.4.2-1.6.1-3-.2-4.4z"
          fill="#FFFFFF"
        />
        <path d="M11 22.5c2.4-2.1 5.3-4.6 8.5-7" stroke="#6DB33F" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('hibernate')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M9.5 6h6.5l3.5 6-3.5 6H9.5L6 12l3.5-6z" fill="#BCAE79" />
        <path d="M16 14h6.5l3.5 6-3.5 6H16l-3.5-6 3.5-6z" fill="#59666C" />
      </svg>
    );
  }

  if (key.includes('mysql') || key.includes('sql')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="26" height="24" rx="6" fill="#00758F" />
        <text
          x="16"
          y="19.5"
          textAnchor="middle"
          fill="#F29111"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          SQL
        </text>
      </svg>
    );
  }

  if (key === 'ai' || key.includes('artificial')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="aiGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="26" height="26" rx="7" fill="url(#aiGrad)" />
        <path
          d="M16 8l1.6 4.4L22 14l-4.4 1.6L16 20l-1.6-4.4L10 14l4.4-1.6L16 8z"
          fill="#FFFFFF"
        />
        <circle cx="22.5" cy="21.5" r="1.5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key.includes('docker')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="6" fill="#2496ED" />
        <rect x="9" y="13" width="4" height="4" fill="#FFFFFF" rx="0.6" />
        <rect x="14" y="13" width="4" height="4" fill="#FFFFFF" rx="0.6" />
        <rect x="19" y="13" width="4" height="4" fill="#FFFFFF" rx="0.6" />
        <rect x="14" y="8.5" width="4" height="4" fill="#FFFFFF" rx="0.6" />
      </svg>
    );
  }

  const initials = (name || iconKey || 'DEV').slice(0, 2).toUpperCase();
  return (
    <span
      style={{ width: size, height: size }}
      className="inline-flex items-center justify-center rounded-md text-[11px] font-bold bg-[var(--accent)]/20 text-[var(--accent)] border border-[var(--accent)]/40"
    >
      {initials}
    </span>
  );
}

export function SocialBrandIcon({ platform = 'globe', size = 16 }) {
  switch ((platform || '').toLowerCase()) {
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.15 12.15 0 0 1 3.05 4.8a4.28 4.28 0 0 0 1.32 5.72 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.1a12.12 12.12 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 22.46 6z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
  }
}
