export const DEFAULT_PORTFOLIO_DATA = {
  theme: {
    mode: 'dark', // 'dark' | 'light'
    accentColor: '#7c5cff',
    textColorEnabled: false,
    darkTextColor: '#f8fafc',
    lightTextColor: '#0f172a',
  },
  sectionsVisibility: {
    hero: true,
    about: true,
    skills: true,
    projects: true,
    game: true,
    blog: false, // Accessible via Blog nav modal, or toggled on-page by Admin
    contact: true,
  },
  navbar: {
    brandName: 'Code by Kamalesh',
    hireMeText: 'Hire Me',
    links: [
      { id: 'nav-home', label: 'Home', href: '#home' },
      { id: 'nav-about', label: 'About', href: '#about' },
      { id: 'nav-skills', label: 'Skills', href: '#skills' },
      { id: 'nav-projects', label: 'Projects', href: '#projects' },
      { id: 'nav-blog', label: 'Blog', href: '#blog' },
      { id: 'nav-contact', label: 'Contact', href: '#contact' },
    ],
  },
  hero: {
    badge: "I'M A SOFTWARE DEVELOPER",
    greeting: "Hi, I'm",
    name: 'Kamalesh',
    headline: 'I build things for the web Applications.',
    bio: "I'm a passionate software developer specializing in building exceptional digital experiences with modern technologies.",
    primaryCta: 'View My Work',
    secondaryCta: 'Download CV',
    cvUrl: '/cv/Kamalesh-Jalua_FullStack_resume.pdf',
    cvFileName: 'Kamalesh-Jalua_resume.pdf',
    techLabel: 'TECHNOLOGIES I WORK WITH',
    profileImage: '/images/IMG_20261028_110432.png',
    codeCard: {
      title: 'Code',
      objectName: 'developer',
      nameValue: 'Kamalesh',
      skillsList: ['Java', 'Spring Boot','Rest API','Hibernate','MySQL', 'React'],
      passionValue: 'Building things for the web Applications',
    },
    techStack: [
      { id: 'ts-java', name: 'Java', iconKey: 'java' },
      { id: 'ts-springboot', name: 'Spring Boot', iconKey: 'springboot' },
      { id: 'ts-react', name: 'React.js', iconKey: 'react' },
      { id: 'ts-hibernate', name: 'Hibernate', iconKey: 'hibernate' },
      { id: 'ts-mysql', name: 'MySQL', iconKey: 'mysql' },
      { id: 'ts-js', name: 'JavaScript', iconKey: 'js' },
      { id: 'ts-git', name: 'Git', iconKey: 'git' },
    ],
  },
  about: {
    badge: 'ABOUT ME',
    title: "I'm passionate about creating digital solutions",
    description:
      'With 4+ years of experience in web development, I help businesses and individuals bring their ideas to life through clean, efficient, and user-friendly code.',
    extendedBio:
      'I focus on full-stack JavaScript architecture, high-craft UI engineering, accessibility, and performance optimization. Every product I build blends modern visual polish with maintainable engineering.',
    buttonText: 'Learn More About Me',
    stats: [
      { id: 'stat-1', value: '2+', label: 'Years Experience', icon: 'calendar' },
      { id: 'stat-2', value: '10+', label: 'Projects Completed', icon: 'code' },
      { id: 'stat-3', value: '10+', label: 'Happy Clients', icon: 'smile' },
      { id: 'stat-4', value: '100%', label: 'Client Satisfaction', icon: 'trophy' },
    ],
  },
  skills: {
    badge: 'MY SKILLS',
    title: 'Technologies I Master',
    items: [
      { id: 'sk-1', name: 'Java', percentage: 95, iconKey: 'java' },
      { id: 'sk-2', name: 'Spring Boot', percentage: 90, iconKey: 'springboot' },
      { id: 'sk-3', name: 'Hibernate', percentage: 85, iconKey: 'hibernate' },
      { id: 'sk-4', name: 'MySQL', percentage: 90, iconKey: 'mysql' },
      { id: 'sk-5', name: 'React.js', percentage: 85, iconKey: 'react' },
      { id: 'sk-6', name: 'JavaScript', percentage: 90, iconKey: 'js' },
      { id: 'sk-7', name: 'Git', percentage: 85, iconKey: 'git' },
      { id: 'sk-8', name: 'GitHub', percentage: 90, iconKey: 'github' },
      { id: 'sk-9', name: 'AI', percentage: 85, iconKey: 'ai' },
    ],
  },
  projects: {
    badge: 'FEATURED PROJECTS',
    title: 'Some of My Recent Work',
    items: [
      {
        id: 'proj-1',
        number: '01',
        title: 'AutoVerse ',
        description: 'Full-stack AutoVerse solution with Responsive modern UI/UX',
        fullDescription:
          'A complete full-stack AutoVerse platform featuring dynamic filtering,Payment processing with Razorpay , real-time inventory management, and a custom analytics dashboard.',
        image: '/images/autoverse.jpg',
        tags: ['React js', 'Spring Boot','Spring Security','MySQL','REST API','Hibernate', 'Tailwind CSS', 'Razorpay','Cloudinary' ],
        liveUrl: 'https://autoverse10.onrender.com/',
        repoUrl: 'https://github.com/kamaleshjalua10/AutoVerse-Portfolio-.git',
      },
      {
        id: 'proj-2',
        number: '02',
        title: 'Task Management App',
        description: 'Collaborative task management application',
        fullDescription:
          'Real-time kanban & sprint workspace enabling distributed teams to organize tasks, assign priorities, comment inline, and track delivery velocity.',
        image: '/images/project-tasks.jpg',
        tags: ['Next.js', 'TypeScript', 'WebSockets', 'Prisma'],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com',
      },
      {
        id: 'proj-3',
        number: '03',
        title: 'Crypto Dashboard',
        description: 'Real-time cryptocurrency tracking dashboard',
        fullDescription:
          'Low-latency market intelligence dashboard displaying live candlestick charts, portfolio allocation breakdowns, and automated price alerts.',
        image: '/images/project-crypto.jpg',
        tags: ['React', 'TypeScript', 'Recharts', 'REST API'],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com',
      },
        {
        id: 'proj-4',
        number: '04',
        title: 'Crypto Dashboard',
        description: 'Real-time cryptocurrency tracking dashboard',
        fullDescription:
          'Low-latency market intelligence dashboard displaying live candlestick charts, portfolio allocation breakdowns, and automated price alerts.',
        image: '/images/project-crypto.jpg',
        tags: ['React', 'TypeScript', 'Recharts', 'REST API'],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com',
      },
        {
        id: 'proj-5',
        number: '05',
        title: 'Crypto Dashboard',
        description: 'Real-time cryptocurrency tracking dashboard',
        fullDescription:
          'Low-latency market intelligence dashboard displaying live candlestick charts, portfolio allocation breakdowns, and automated price alerts.',
        image: '/images/project-crypto.jpg',
        tags: ['React', 'TypeScript', 'Recharts', 'REST API'],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com',
      },
    ],
  },
  blog: {
    badge: 'BLOG & INSIGHTS',
    title: 'Thoughts on Modern Web Engineering',
    items: [
      {
        id: 'blog-1',
        title: 'Designing High-Contrast Dark UIs That Feel Effortless',
        date: 'Dec 2024',
        readTime: '5 min read',
        excerpt:
          'How layered surface elevation, subtle borders, and controlled accent glow make dark mode portfolios feel sharp without visual fatigue.',
        content:
          'Great dark interfaces rely on depth rather than pure black. By stepping surfaces from #060714 to #0e1126 and keeping borders around 8% opacity, cards separate cleanly while preserving focus on typography and calls to action.',
      },
      {
        id: 'blog-2',
        title: 'React Performance Patterns for Interactive Dashboards',
        date: 'Nov 2024',
        readTime: '6 min read',
        excerpt:
          'Practical memoization, state colocation, and smooth CSS-driven transitions that keep frame rates locked at 60fps.',
        content:
          'Before reaching for heavy state libraries, colocate fast-changing UI state close to the leaf components and animate GPU-friendly transform and opacity properties.',
      },
    ],
  },
  testimonials: [
    {
      id: 'test-1',
      quote:
        'Kamalesh is an exceptional developer who delivers high-quality work on time. His attention to detail and problem-solving skills are outstanding.',
      author: 'Suvadip Agarwal',
      role: 'CEO, TechStart',
      avatar: '',
    },
  ],
  contact: {
    badge: "LET'S WORK TOGETHER",
    title: 'Have a project in mind?',
    description:
      "I'm always open to discussing new projects and opportunities. Let's create something amazing together!",
    buttonText: 'Get In Touch',
    followLabel: 'FOLLOW ME',
    email: 'kamalesh10j@gmail.com',
    phone: '+91 8436649103',
    copyright: '© 2024 Kamalesh Developer. All rights reserved.',
    madeWith: 'Made with ❤️ by Kamalesh',
    socials: [
      { id: 'soc-1', platform: 'github', label: 'GitHub', url: 'https://github.com/kamaleshjalua10' },
      { id: 'soc-2', platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/kamalesh-jalua-b30037257/' },
      { id: 'soc-3', platform: 'twitter', label: 'Twitter', url: 'https://twitter.com' },
      { id: 'soc-4', platform: 'instagram', label: 'Instagram', url: 'https://instagram.com' },
    ],
  },
  customSections: [],
};
