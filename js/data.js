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
  portraitSrc: 'assets/portrait.webp',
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

window.HM_PROJECTS = [
  {
    t: 'Course Hub — Web LMS', c: 'web', y: 2026, badge: 'Live · Next.js',
    img: 'assets/course-hub-web.webp', featured: true,
    gallery: [
      { src: 'assets/course-hub-web.webp', cap: 'Course Hub — Liquid Glass Brand Identity' },
      { src: 'assets/ch-market.webp', cap: 'Course Marketplace — HSC 2026 & 2027 Catalog' },
      { src: 'assets/ch-vault.webp', cap: 'Document Vault — Watermarked View-Only Reader' }
    ],
    art: 'radial-gradient(circle at 72% 28%,#c99a2e 0 14%,transparent 15%),linear-gradient(155deg,#0E0E0D,#1f4a9a 62%,#2f7f86)',
    role: 'Full-stack developer & UI designer (Developed by Hriddhi · Owned by Lucifer)',
    pr: 'Course admins and HSC students had to juggle lecture links, PDFs, enrollment approvals, and support across scattered chats.',
    pc: 'Built a Next.js App Router + TypeScript + Supabase LMS with role-based Super Admin, Admin, and Student portals, Course Marketplace, folder curricula, audit logs, and real-time chat.',
    rs: 'Shipped live on Vercel with dual light/dark Liquid Glass theming and egress-optimized Postgres queries.',
    m: 'Live on Vercel',
    pal: ['#0B0F13', '#26D5BE', '#2C6DF6'], fonts: 'Bricolage Grotesque, Inter',
    tools: 'Next.js, TypeScript, Tailwind CSS, Framer Motion, Supabase, Vercel',
    live: 'https://course-hub-one-opal.vercel.app', repo: 'https://github.com/hriddhi39'
  },
  {
    t: 'Course Hub — Android', c: 'app', y: 2026, badge: 'Kotlin · v3.0 APK',
    img: 'assets/ch-home.webp', featured: true,
    gallery: [
      { src: 'assets/ch-home.webp', cap: 'Home Dashboard — Sage Frosted Glass & Weekly Study Tracker' },
      { src: 'assets/ch-market.webp', cap: 'Course Marketplace — Search, Filters & HSC Batches' },
      { src: 'assets/ch-vault.webp', cap: 'Document Vault — View-Only Watermarked PDF & DOCX Reader' },
      { src: 'assets/ch-settings.webp', cap: 'Account & Role Settings — Super Admin, Push & Support Desk' },
      { src: 'assets/ch-appear.webp', cap: 'Appearance & Feedback — Haptics, Reduced Motion & Privacy Blur' },
      { src: 'assets/ch-themes.webp', cap: '5 Liquid Glass Themes — Sage, Aurora, Fluid & Water Ripple UI' }
    ],
    art: 'radial-gradient(circle at 30% 75%,#7ea27f 0 18%,transparent 19%),linear-gradient(160deg,#121218,#4a4460 58%,#1f4a9a)',
    role: 'Native Android developer (Developed by Hriddhi · Owned by Lucifer)',
    pr: 'Mobile students needed smooth lecture playback, offline access, and secure view-only notes without exposing downloadable course files.',
    pc: 'Engineered in Kotlin & Jetpack Compose with 5 selectable Liquid Glass themes (Sage Frosted Glass, Water Ripple UI), watermarked Document Vault, Privacy Blur, FCM alerts, and GitHub Actions APK builds.',
    rs: 'Iterated cleanly to v3.0.x with haptics toggles, Reduced Motion support, and egress-tuned Supabase syncing.',
    m: 'v3.0 APK · 5 Glass Themes',
    pal: ['#0F1A15', '#B9CFC0', '#6C5CE7'], fonts: 'Jetpack Compose Typography',
    tools: 'Kotlin, Jetpack Compose, Supabase, FCM, GitHub Actions',
    repo: 'https://github.com/hriddhi39/course-hub-android'
  },
  {
    t: 'FlowGuard', c: 'app', y: 2026, badge: 'NetPulse v1.7 · VPN',
    img: 'assets/fg-shaper.webp', featured: true,
    gallery: [
      { src: 'assets/fg-shaper.webp', cap: 'Traffic Shaper — Speed Control, 1.1.1.1 WARP / WireGuard & Live Speed Meter' },
      { src: 'assets/fg-bandwidth.webp', cap: 'Global Bandwidth — Wi-Fi/Mobile Caps, Today’s Usage & 30-Day History' },
      { src: 'assets/fg-rules.webp', cap: 'Per-App Firewall — Instant Block on All Networks' },
      { src: 'assets/fg-override.webp', cap: 'App Override — Per-App Wi-Fi/Mobile & Download/Upload Sliders' },
      { src: 'assets/flowguard-logo.webp', cap: 'FlowGuard — Custom Adaptive Icon & Circuit Globe Mark' }
    ],
    art: 'radial-gradient(circle at 72% 28%,#26D5BE 0 15%,transparent 16%),radial-gradient(circle at 26% 78%,#FF7043 0 13%,transparent 14%),linear-gradient(155deg,#0B1114,#16242A 60%,#0E0E0D)',
    role: 'Creator & Android networking developer',
    pr: 'Stock Android lacks simple per-app bandwidth throttling, Wi-Fi/mobile access controls, and optional ISP encryption without root access.',
    pc: 'Built FlowGuard (NetPulse v1.7) using Android VpnService with independent Wi-Fi & Mobile global caps, per-app download/upload overrides, instant app blocking, standalone 1.1.1.1 WARP / WireGuard (ChaCha20) encryption, and 30-day usage analytics.',
    rs: 'Compiled via GitHub Actions CI into a lightweight, no-root frosted-glass traffic shaper with a live notification speed meter.',
    m: 'No-root · WARP + Shaper',
    pal: ['#0B1114', '#26D5BE', '#FF7043'], fonts: 'JetBrains Mono, Inter',
    tools: 'Kotlin, Android VpnService, WireGuard/WARP, Jetpack Compose, GitHub Actions',
    repo: 'https://github.com/hriddhi39'
  },
  {
    t: 'AI Keyboard', c: 'app', y: 2026, badge: 'Gemini · Groq · IME',
    img: 'assets/kb-card.webp', featured: false,
    gallery: [
      { src: 'assets/kb-live.webp', cap: 'Live Keyboard Preview — Floating Glass Capsule Toolbar & Size/Comfort Sliders' },
      { src: 'assets/kb-settings.webp', cap: 'Settings — Bilingual EN · বা, 600-Word Personal Dictionary & Tone Control' },
      { src: 'assets/kb-modes.webp', cap: 'AI Assistant Modes — 1200ms Auto Debounce, RAM Quota Protection & Manual Toolbar' },
      { src: 'assets/kb-providers.webp', cap: 'AI Providers — Independent Gemini, Groq, OpenRouter & Custom API Storage' },
      { src: 'assets/kb-grammar.webp', cap: 'Grammar, Tone & Language — 6 Writing Tones, Explanations & Translation' },
      { src: 'assets/kb-themes.webp', cap: 'Theme Settings — 4 App Palettes & 8 Glass Keyboard Themes' },
      { src: 'assets/kb-glass.webp', cap: 'Glass & Edge Lighting — 82% Transparency, Rim Glow & Android 12+ RenderEffect' },
      { src: 'assets/kb-privacy.webp', cap: 'Privacy & Security — Hard-Coded Password/PIN/OTP/CVV Protection & Global Pause' },
      { src: 'assets/kb-account.webp', cap: 'Press Effects & Backup — Water Droplet Ripple & Encrypted Drive Vault' }
    ],
    art: 'radial-gradient(circle at 75% 70%,#EDE6D8 0 15%,transparent 16%),linear-gradient(140deg,#0E0E0D,#1f7377 55%,#122b2e)',
    role: 'Creator & native Android IME developer',
    pr: 'Copying messages out of chats into separate AI apps to fix grammar, adjust tone, or translate breaks typing flow and risks sensitive fields.',
    pc: 'Engineered a bilingual (EN · বা) Android IME with an Adaptive Liquid Glass Capsule Toolbar, 1200ms Auto AI debounce + RAM quota protection, independent Gemini/Groq/OpenRouter keys, 8 Glass themes, and hard-coded password/PIN/OTP/CVV blocking.',
    rs: 'Delivers instant inline grammar checks with explanations, 6 writing tones, translation, and 100% on-device learning.',
    m: '4 AI Providers · Privacy-First',
    pal: ['#261419', '#D7A3AD', '#26D5BE'], fonts: 'System Sans, JetBrains Mono',
    tools: 'Kotlin, Android IME API, Jetpack Compose, Gemini API, Groq API, OpenRouter, RenderEffect',
    repo: 'https://github.com/hriddhi39/ai-keyboard'
  },
  {
    t: 'Course Hub Telegram Sync', c: 'systems', y: 2026, badge: 'Python · Bot · CI',
    img: '', featured: false,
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
    t: 'Liquid Glass UI Architecture', c: 'ux', y: 2026, badge: 'Web + Android System',
    img: 'assets/ch-themes.webp', featured: false,
    gallery: [
      { src: 'assets/ch-themes.webp', cap: 'Course Hub — 5 Selectable Liquid Glass UI Styles' },
      { src: 'assets/kb-themes.webp', cap: 'AI Keyboard — 8 Glass Keyboard Themes & 4 Studio Palettes' },
      { src: 'assets/kb-glass.webp', cap: 'Real-Time Glass Transparency & Cyan/Violet Rim Lighting' },
      { src: 'assets/fg-shaper.webp', cap: 'FlowGuard — Dark Frosted Controls & Live Telemetry' }
    ],
    art: 'linear-gradient(135deg,#0f1f3d 0 48%,#c99a2e 48% 54%,#EDE6D8 54%)',
    role: 'UI/UX & design systems designer',
    pr: 'Cross-platform apps often feel disconnected between web browsers and Android phones, or fall back on generic neon templates.',
    pc: 'Crafted a unified frosted & Liquid Glass token system pairing dark ambient surfaces, matte-black contrast, editorial serif accents, and Android 12+ RenderEffect blur across Next.js and Jetpack Compose.',
    rs: 'Reusable dual-theme components deployed consistently across Course Hub, AI Keyboard, and FlowGuard.',
    m: 'Unified Cross-Platform Tokens',
    pal: ['#0E0E0D', '#B9CFC0', '#EDE6D8'], fonts: 'Bricolage Grotesque, Instrument Serif, JetBrains Mono',
    tools: 'Figma, Tailwind CSS, Jetpack Compose, Framer Motion, RenderEffect'
  },
  {
    t: 'Brand & Logo Craft', c: 'graphic', y: 2026, badge: 'Glass & Circuit Marks',
    img: 'assets/flowguard-logo.webp', featured: false,
    gallery: [
      { src: 'assets/flowguard-logo.webp', cap: 'FlowGuard — Teal & Orange Circuit Globe Adaptive App Icon' },
      { src: 'assets/course-hub-web.webp', cap: 'Course Hub — Sculpted Liquid Glass Open-Book Monogram' }
    ],
    art: 'conic-gradient(from 200deg at 40% 60%,#c0561f,#EDE6D8,#1f4a9a,#0E0E0D,#c0561f)',
    role: 'Visual & identity designer',
    pr: 'Template app icons and everyday payment cards often lack tactile depth and crisp dark/light adaptability.',
    pc: 'Designed frosted Liquid Glass app marks, custom adaptive Android icons, and matte-black metallic card skins with high-contrast iconography.',
    rs: 'Production-ready marks shipped across Course Hub and FlowGuard Android releases.',
    m: 'Shipped App Marks',
    pal: ['#0B1114', '#26D5BE', '#FF7043'], fonts: 'Instrument Serif, JetBrains Mono',
    tools: 'Vector SVG, Frosted Glass Marks, Adaptive Icons, Metallic Finishes'
  },
  {
    t: 'Tactile Motion & Micro-UI', c: 'motion', y: 2026, badge: '60fps Choreography',
    img: '', featured: false,
    art: 'radial-gradient(circle at 50% 50%,#EDE6D8 0 20%,transparent 21% 35%,#1f7377 36% 39%,transparent 40%),#0E0E0D',
    role: 'Interaction & motion designer',
    pr: 'Heavy animations stutter on mid-range phones and distract users instead of clarifying spatial state.',
    pc: 'Built water-droplet ripple touch physics, 3D arched door transitions, GSAP ScrollTrigger choreography, Lenis smooth scrolling, and dedicated Reduced Motion toggles.',
    rs: 'Consistent 60fps interaction patterns shared across Next.js web builds and native Android apps.',
    m: '60fps + Reduced Motion',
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
    list: ['Native Kotlin & Jetpack Compose interfaces', 'Liquid Glass themes, water-ripple & RenderEffect blur', 'Multi-provider AI IME (Gemini, Groq, OpenRouter)', 'No-root Android VpnService + 1.1.1.1 WARP (FlowGuard)', 'Automated GitHub Actions APK release pipelines'],
    tools: ['Kotlin', 'Jetpack Compose', 'Android SDK', 'VpnService', 'IME API', 'Gemini & Groq'],
    stats: [['3', 'Native APKs'], ['v3.0', 'Course Hub APK'], ['v1.7', 'FlowGuard VPN']]
  },
  ux: {
    n: 'UI/UX Design', plate: 'UI/UX Designer', c: '#7ea27f',
    sub: 'Liquid Glass systems & multi-portal flows',
    tag: 'Calm, editorial interfaces built around matte-black contrast, frosted depth, and clear hierarchy.',
    list: ['Liquid Glass & frosted surface design systems', 'Multi-role dashboard & portal architecture', 'Dual light/dark color & type token sets', 'Privacy Blur, haptics & accessibility toggles', 'Bespoke icons & interactive prototypes'],
    tools: ['Figma', 'Tailwind CSS', 'Framer Motion', 'Jetpack Compose', 'RenderEffect'],
    stats: [['5+', 'Glass styles'], ['8', 'Keyboard themes'], ['60fps', 'Tactile feedback']]
  },
  graphic: {
    n: 'Brand & Logo Craft', plate: 'Visual Designer', c: '#c0561f',
    sub: 'Liquid Glass marks, adaptive icons & card art',
    tag: 'Sculpted glass app logos, circuit-globe icons, and custom matte-black metallic card skins.',
    list: ['Sculpted Liquid Glass app logos & monograms', 'Android adaptive launcher icons (Course Hub, FlowGuard)', 'Custom matte-black & metallic debit card skins', 'Editorial poster & typography layouts', 'Crisp vector SVG & high-res deliverables'],
    tools: ['Vector SVG', 'Adaptive Icons', 'Glass Marks', 'Metallic Finishes'],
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
    list: ['GSAP ScrollTrigger & smooth scroll choreography', 'Framer Motion page & layout transitions', 'Circular & water-droplet ripple touch feedback', 'Kinetic typography & interactive 3D reveals', 'Reduced-motion accessibility toggles'],
    tools: ['GSAP', 'ScrollTrigger', 'Lenis', 'Framer Motion', 'Compose Animation'],
    stats: [['60fps', 'Target frame rate'], ['A11y', 'Motion toggles'], ['3D', 'CSS & GSAP depth']]
  }
};
