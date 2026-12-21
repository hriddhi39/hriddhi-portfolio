/* ==========================================================================
   Centralized Portfolio Data — Edit once to update all 6 pages
   ========================================================================== */
window.HM_CONFIG = {
  name: 'Hriddhi Madhu',
  initials: 'HM',
  email: 'Hriddhimadhu09@gmail.com',
  github: 'https://github.com/hriddhi39',
  instagram: 'https://instagram.com/hriddhi09',
  courseHubLive: 'https://course-hub-one-opal.vercel.app',
  portraitSrc: '', // Set to 'assets/portrait.jpg' whenever you add your real photo
  themes: [
    { id: 'cream', name: 'Cream Editorial', desc: 'Warm paper & deep ink', c1: '#EDE6D8', c2: '#0E0E0D' },
    { id: 'noir',  name: 'Matte Noir',      desc: 'Matte black & cream',   c1: '#0E0E0D', c2: '#EDE6D8' },
    { id: 'glass', name: 'Liquid Glass',    desc: 'Obsidian & frosted UI', c1: '#0A0F14', c2: '#5BBFB6' },
    { id: 'sand',  name: 'Sandstone',       desc: 'Warm stone & bronze',   c1: '#DFD5C5', c2: '#9A6B2F' }
  ]
};

window.HM_CATS = {
  all: 'All',
  web: 'Web',
  app: 'Android',
  ux: 'UI/UX',
  graphic: 'Visual',
  systems: 'Systems',
  motion: 'Motion'
};

/* Add img: 'assets/your-screenshot.png' to any project when ready */
window.HM_PROJECTS = [
  {
    t: 'Course Hub — Web LMS', c: 'web', y: 2026, badge: 'Live · Next.js', img: '', featured: true,
    art: 'radial-gradient(circle at 72% 28%,#c99a2e 0 14%,transparent 15%),linear-gradient(155deg,#0E0E0D,#1f4a9a 62%,#2f7f86)',
    role: 'Full-stack developer & UI designer (Developed by Hriddhi · Owned by Lucifer)',
    pr: 'Course admins and HSC students had to juggle lecture links, PDFs, enrollment approvals, and support across scattered chats.',
    pc: 'Built a Next.js App Router + TypeScript + Supabase LMS with role-based Super Admin, Admin, and Student portals, folder curricula, live student tracking, audit logs, and real-time chat.',
    rs: 'Shipped live on Vercel with dual light/dark Liquid Glass theming and egress-optimized Postgres queries.',
    m: 'Live on Vercel',
    pal: ['#0E0E0D', '#1f4a9a', '#EDE6D8'], fonts: 'Bricolage Grotesque, Inter',
    tools: 'Next.js, TypeScript, Tailwind CSS, Framer Motion, Supabase, Vercel',
    live: 'https://course-hub-one-opal.vercel.app', repo: 'https://github.com/hriddhi39'
  },
  {
    t: 'Course Hub — Android', c: 'app', y: 2026, badge: 'Kotlin · v3.0 APK', img: '', featured: true,
    art: 'radial-gradient(circle at 30% 75%,#7ea27f 0 18%,transparent 19%),linear-gradient(160deg,#121218,#4a4460 58%,#1f4a9a)',
    role: 'Native Android developer (Developed by Hriddhi · Owned by Lucifer)',
    pr: 'Mobile students needed smooth YouTube lecture playback and offline study caching without exposing downloadable course files.',
    pc: 'Engineered in Kotlin and Jetpack Compose with Liquid Glass water-ripple touch physics, protected local caching, FCM push notifications, role-based chat routing, and GitHub Actions APK builds.',
    rs: 'Iterated through v2.3.x to v3.0.x with in-app updates, haptics toggles, and checkpointed Supabase syncing.',
    m: 'v3.0 APK shipped',
    pal: ['#121218', '#4a4460', '#EDE6D8'], fonts: 'Jetpack Compose Typography',
    tools: 'Kotlin, Jetpack Compose, Supabase, FCM, GitHub Actions',
    repo: 'https://github.com/hriddhi39/course-hub-android'
  },
  {
    t: 'FlowGuard', c: 'app', y: 2026, badge: 'Android VPN Limiter', img: '', featured: true,
    art: 'radial-gradient(circle at 72% 28%,#26D5BE 0 15%,transparent 16%),radial-gradient(circle at 26% 78%,#FF7043 0 13%,transparent 14%),linear-gradient(155deg,#0B1114,#16242A 60%,#0E0E0D)',
    role: 'Android & networking developer',
    pr: 'Stock Android lacks simple per-app bandwidth throttling, data caps, and Wi-Fi/mobile blocking without root access.',
    pc: 'Developed FlowGuard using Android VpnService with independent global and per-app KB/s & MB/s speed limits, Wi-Fi/mobile-only toggles, live notification speed display, Today’s Usage & monthly logs, and a custom teal-and-orange adaptive icon.',
    rs: 'Compiled via automated GitHub Actions CI into a lightweight, no-root Glass UI traffic-shaping APK.',
    m: 'No-root traffic shaper',
    pal: ['#0B1114', '#26D5BE', '#FF7043'], fonts: 'JetBrains Mono, Inter',
    tools: 'Kotlin, Android VpnService, Jetpack Compose, GitHub Actions',
    repo: 'https://github.com/hriddhi39'
  },
  {
    t: 'AI Keyboard', c: 'app', y: 2026, badge: 'Gemini + Groq IME', img: '', featured: false,
    art: 'radial-gradient(circle at 75% 70%,#EDE6D8 0 15%,transparent 16%),linear-gradient(140deg,#0E0E0D,#1f7377 55%,#122b2e)',
    role: 'Creator & native Android developer',
    pr: 'Switching out of chats into separate AI apps just to fix grammar or polish tone interrupts natural typing.',
    pc: 'Built a native Android keyboard featuring an Adaptive Liquid Glass Capsule Toolbar connected directly to both Gemini and Groq APIs.',
    rs: 'Provides live grammar correction, tone rewriting, and one-tap inline replacement across any Android text field.',
    m: 'Multi-AI toolbar',
    pal: ['#0E0E0D', '#1f7377', '#EDE6D8'], fonts: 'System Sans, JetBrains Mono',
    tools: 'Kotlin, Android IME API, Jetpack Compose, Gemini API, Groq API',
    repo: 'https://github.com/hriddhi39/ai-keyboard'
  },
  {
    t: 'Course Hub Telegram Sync', c: 'systems', y: 2026, badge: 'Python · Bot · CI', img: '', featured: false,
    art: 'repeating-linear-gradient(0deg,#0E0E0D 0 16px,#1b1e23 16px 32px),linear-gradient(120deg,#8a2c3a,#1f4a9a)',
    role: 'Backend & automation engineer',
    pr: 'Manually updating hundreds of HSC 2026 & 2027 course videos and backup links from Telegram channels led to malformed titles and missed lectures.',
    pc: 'Built a Python + GitHub Actions sync engine with dry-run auditing, Supabase RLS-safe upserts, multi-session channel ingestion, and automated Telegram bot alerts (@Coursehub_au_bot) for duplicates and daily upload reports.',
    rs: 'Keeps multi-batch course libraries synchronized automatically with zero manual spreadsheet tracking.',
    m: 'Automated twice-daily CI',
    pal: ['#0E0E0D', '#8a2c3a', '#EDE6D8'], fonts: 'JetBrains Mono',
    tools: 'Python, GitHub Actions, Supabase, Telegram Bot API',
    repo: 'https://github.com/hriddhi39/course-hub-telegram-sync'
  },
  {
    t: 'Liquid Glass UI Architecture', c: 'ux', y: 2026, badge: 'Web + Android System', img: '', featured: false,
    art: 'linear-gradient(135deg,#0f1f3d 0 48%,#c99a2e 48% 54%,#EDE6D8 54%)',
    role: 'UI/UX & design systems designer',
    pr: 'Cross-platform apps often feel disconnected between web browsers and Android phones, or fall back on generic neon templates.',
    pc: 'Crafted a unified frosted & Liquid Glass token system pairing dark ambient surfaces, tactile matte-black contrast, editorial serif accents, and role-based layouts across Next.js and Jetpack Compose.',
    rs: 'Reusable dual-theme components deployed consistently across Course Hub, AI Keyboard, and FlowGuard.',
    m: 'Dual light/dark tokens',
    pal: ['#0E0E0D', '#c99a2e', '#EDE6D8'], fonts: 'Bricolage Grotesque, Instrument Serif, JetBrains Mono',
    tools: 'Figma, Tailwind CSS, Jetpack Compose, Framer Motion, Custom SVG'
  },
  {
    t: 'Matte-Black Card & Logo Craft', c: 'graphic', y: 2026, badge: 'Metal & Glass Craft', img: '', featured: false,
    art: 'conic-gradient(from 200deg at 40% 60%,#c0561f,#EDE6D8,#1f4a9a,#0E0E0D,#c0561f)',
    role: 'Visual & identity designer',
    pr: 'Everyday payment cards and template app icons often lack tactile character and crisp dark/light adaptability.',
    pc: 'Designed custom matte-black and metallic-inspired debit card skins alongside frosted Liquid Glass app logos and clean white/black brand marks.',
    rs: 'Production-ready icon marks and print-aligned card skin layouts with razor-sharp contrast.',
    m: 'Print & SVG ready',
    pal: ['#0E0E0D', '#c99a2e', '#c0561f'], fonts: 'Instrument Serif, JetBrains Mono',
    tools: 'Vector SVG, Metallic Finishes, Frosted Glass Marks'
  },
  {
    t: 'Tactile Motion & Micro-UI', c: 'motion', y: 2026, badge: '60fps Choreography', img: '', featured: false,
    art: 'radial-gradient(circle at 50% 50%,#EDE6D8 0 20%,transparent 21% 35%,#1f7377 36% 39%,transparent 40%),#0E0E0D',
    role: 'Interaction & motion designer',
    pr: 'Heavy animations stutter on mid-range phones and distract users instead of clarifying spatial state.',
    pc: 'Built water-ripple touch physics, 3D arched door transitions, GSAP ScrollTrigger choreography, Lenis smooth scrolling, and dedicated reduce-motion controls.',
    rs: 'Consistent 60fps interaction patterns shared across Next.js web builds and native Android apps.',
    m: '60fps + accessible',
    pal: ['#0E0E0D', '#1f7377', '#EDE6D8'], fonts: 'Bricolage Grotesque',
    tools: 'GSAP, ScrollTrigger, Lenis, Framer Motion, Compose Animation'
  }
];

window.HM_DOOR_ORDER = ['web', 'app', 'ux', 'graphic', 'systems', 'motion'];

window.HM_DOORS = {
  web: {
    n: 'Web Development', plate: 'Web Developer', c: '#1f4a9a',
    sub: 'Next.js, Supabase & full-stack apps',
    tag: 'Fast, production-ready web platforms with real-time backends and smooth motion.',
    list: ['Next.js App Router & TypeScript architecture', 'Supabase Auth, PostgreSQL & RLS security', 'Multi-portal Super Admin, Admin & Student apps', 'Responsive dark/light UI with 60fps motion', 'Vercel deployment & egress optimization'],
    tools: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase', 'Vercel', 'GSAP'],
    stats: [['Next.js', 'App Router'], ['Supabase', 'Realtime + RLS'], ['Vercel', 'Live deploys']]
  },
  app: {
    n: 'Android Development', plate: 'Android Dev', c: '#4a4460',
    sub: 'Kotlin, Jetpack Compose & CI APKs',
    tag: 'Native Android apps engineered for offline speed, AI workflows, and per-app network control.',
    list: ['Native Kotlin & Jetpack Compose interfaces', 'Adaptive Liquid Glass & water-ripple haptics', 'Gemini & Groq API on-device keyboard tools', 'No-root Android VpnService speed shaping (FlowGuard)', 'Automated GitHub Actions APK release pipelines'],
    tools: ['Kotlin', 'Jetpack Compose', 'Android SDK', 'VpnService', 'Gemini API', 'Groq API'],
    stats: [['3', 'Native APKs'], ['v3.0', 'Course Hub APK'], ['CI/CD', 'Auto APK builds']]
  },
  ux: {
    n: 'UI/UX Design', plate: 'UI/UX Designer', c: '#7ea27f',
    sub: 'Liquid Glass systems & multi-portal flows',
    tag: 'Calm, editorial interfaces built around matte-black contrast, frosted depth, and clear hierarchy.',
    list: ['Liquid Glass & frosted surface design systems', 'Multi-role dashboard & portal architecture', 'Dual light/dark color & type token sets', 'Bespoke SVG icons & brand marks', 'Accessible micro-interactions & prototypes'],
    tools: ['Figma', 'Tailwind CSS', 'Framer Motion', 'Jetpack Compose', 'SVG'],
    stats: [['Dual', 'Light & dark UI'], ['Web+App', 'Unified tokens'], ['60fps', 'Tactile feedback']]
  },
  graphic: {
    n: 'Brand & Card Craft', plate: 'Visual Designer', c: '#c0561f',
    sub: 'Matte-black card art, logos & vector marks',
    tag: 'Custom metallic card wraps, clean monograms, and sharp dark-mode brand marks.',
    list: ['Custom matte-black & metallic debit card skins', 'Frosted Liquid Glass app icons & favicons', 'Dual-tone marks for dark & light surfaces', 'Editorial poster & typography layouts', 'Print-ready and vector SVG deliverables'],
    tools: ['Vector SVG', 'Typography', 'Metallic Finishes', 'Color Systems'],
    stats: [['SVG', 'Crisp vectors'], ['Dual', 'Dark/light marks'], ['Print', 'Card editions']]
  },
  systems: {
    n: 'Cloud & Linux Systems', plate: 'Systems & Cloud', c: '#8a2c3a',
    sub: 'CI/CD, Python automation & Linux setups',
    tag: 'Keeping apps fast, automated, and lean across GitHub Actions, Supabase, Telegram bots, and Linux.',
    list: ['GitHub Actions automated APK & Python sync pipelines', 'Telegram-to-Supabase course monitoring bots', 'Supabase egress, indexing & RLS optimization', 'Cloudflare R2, Vercel & zero-cost cloud tuning', 'Linux desktop (Zorin OS), Waydroid & AdGuard DNS'],
    tools: ['Python', 'GitHub Actions', 'Supabase', 'Cloudflare R2', 'Linux', 'AdGuard DNS'],
    stats: [['2×/day', 'Auto sync CI'], ['RLS', 'Secured tables'], ['Zero', 'Cost cloud stack']]
  },
  motion: {
    n: 'Motion & Micro-UI', plate: 'Motion Designer', c: '#1f7377',
    sub: 'GSAP, Framer Motion & kinetic interfaces',
    tag: 'Motion that guides focus and feels tactile—never heavy or distracting.',
    list: ['GSAP ScrollTrigger & smooth scroll choreography', 'Framer Motion page & layout transitions', 'Water-ripple touch feedback & haptics', 'Kinetic typography & interactive 3D reveals', 'Reduced-motion accessibility toggles'],
    tools: ['GSAP', 'ScrollTrigger', 'Lenis', 'Framer Motion', 'Compose Animation'],
    stats: [['60fps', 'Target frame rate'], ['A11y', 'Motion toggles'], ['3D', 'CSS & GSAP depth']]
  }
};
