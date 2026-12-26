/* ==========================================================================
   Centralized Portfolio Data — Edit once to update all pages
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
  systems: 'Bots & Systems',
  ux: 'UI/UX',
  graphic: 'Brand & Visual',
  motion: 'Motion'
};

window.HM_PROJECTS = [
  {
    slug: 'course-hub',
    t: 'Course Hub LMS',
    sub: 'Full-stack Next.js web platform & native Kotlin Android v3.0 app with RBAC & Liquid Glass UI.',
    c: 'web',
    cats: ['web', 'app', 'ux', 'motion'],
    y: 2026,
    badge: 'Web + Android v3.0',
    img: 'assets/card-course-hub.webp',
    featured: true,
    groups: [
      { id: 'all', label: 'All Screens' },
      { id: 'web', label: 'Web Platform' },
      { id: 'android', label: 'Android v3.0' }
    ],
    highlights: [
      'Unified Next.js App Router web portal and native Kotlin Jetpack Compose Android app (v3.0)',
      'Super Admin Command Center with Staff RBAC, Curriculum Studio, and live enrollment telemetry',
      'Protected Study Vault with view-only dynamically watermarked PDF & DOCX reader',
      'Customizable Liquid Glass visual themes (Warm Charcoal, Sage Frosted, Water Ripple UI) & Privacy Blur'
    ],
    gallery: [
      { src: 'assets/ch-web-dash.webp',   kind: 'web',    group: 'web',     cap: 'Web · Student Workspace Dashboard (Warm Charcoal Glass)' },
      { src: 'assets/ch-web-admin.webp',  kind: 'web',    group: 'web',     cap: 'Web · Super Admin Command Center — Platform Analytics & Enterprise RBAC' },
      { src: 'assets/ch-web-themes.webp', kind: 'web',    group: 'web',     cap: 'Web · Visual Theme Picker & Water Drop Ripple Effects' },
      { src: 'assets/ch-web-vault.webp',  kind: 'web',    group: 'web',     cap: 'Web · Protected Study Vault (View-Only Watermarked PDF & DOCX)' },
      { src: 'assets/ch-web-market.webp', kind: 'web',    group: 'web',     cap: 'Web · Course Marketplace — HSC 2026 & 2027 Catalog' },
      { src: 'assets/ch-web-studio.webp', kind: 'web',    group: 'web',     cap: 'Web · Course & Curriculum Studio (Subject → Chapter → Lecture)' },
      { src: 'assets/ch-web-staff.webp',  kind: 'web',    group: 'web',     cap: 'Web · Staff Accounts & Protected Super Admin Hierarchy' },
      { src: 'assets/ch-home.webp',       kind: 'mobile', group: 'android', cap: 'Android v3.0 · Sage Frosted Glass Home & Weekly Study Tracker' },
      { src: 'assets/ch-market.webp',     kind: 'mobile', group: 'android', cap: 'Android v3.0 · Course Marketplace with Search & Filters' },
      { src: 'assets/ch-vault.webp',      kind: 'mobile', group: 'android', cap: 'Android v3.0 · Mobile View-Only Document Vault' },
      { src: 'assets/ch-themes.webp',     kind: 'mobile', group: 'android', cap: 'Android v3.0 · 5 Selectable Liquid Glass UI Themes' },
      { src: 'assets/ch-appear.webp',     kind: 'mobile', group: 'android', cap: 'Android v3.0 · Haptics, Reduced Motion & Privacy Blur' },
      { src: 'assets/ch-settings.webp',   kind: 'mobile', group: 'android', cap: 'Android v3.0 · Account Roles, Push Alerts & Enrollment Desk' }
    ],
    art: 'linear-gradient(155deg,#0E0E0D,#1f4a9a 62%,#2f7f86)',
    role: 'Full-stack & Android developer, UI/UX designer (Developed by Hriddhi · Owned by Lucifer)',
    pr: 'Course admins and HSC students had to juggle lecture links, PDFs, enrollment approvals, staff permissions, and support across scattered chats.',
    pc: 'Engineered a unified Next.js App Router + Supabase web platform and native Kotlin Jetpack Compose Android app (v3.0) with Super Admin governance, watermarked Study Vault, real-time chat, and multi-theme Liquid Glass surfaces.',
    rs: 'Live on Vercel with automated GitHub Actions APK releases, protected RBAC controls, and egress-tuned Postgres queries.',
    m: 'Live Web + v3.0 APK',
    pal: ['#181817', '#C9B38C', '#26D5BE'],
    fonts: 'Bricolage Grotesque, Instrument Serif, Jetpack Compose',
    tools: 'Next.js, TypeScript, Kotlin, Jetpack Compose, Supabase, Vercel, GitHub Actions',
    live: 'https://course-hub-one-opal.vercel.app',
    repo: 'https://github.com/hriddhi39/course-hub-android'
  },
  {
    slug: 'flowguard',
    t: 'FlowGuard',
    sub: 'No-root Android traffic shaper, per-app firewall & standalone 1.1.1.1 WARP / WireGuard controller.',
    c: 'app',
    cats: ['app', 'systems', 'ux'],
    y: 2026,
    badge: 'NetPulse v1.7 · VPN',
    img: 'assets/card-flowguard.webp',
    featured: true,
    highlights: [
      'Local Android VpnService bandwidth throttling with separate Wi-Fi & Mobile Data global caps',
      'Per-app download/upload speed overrides and instant all-network app blocking without root',
      'Standalone 1.1.1.1 WARP & WireGuard (ChaCha20) ISP encryption toggle',
      'Real-time notification speed meter (auto-hides offline) & 30-day usage history'
    ],
    gallery: [
      { src: 'assets/fg-shaper.webp',     kind: 'mobile', cap: 'Traffic Shaper — Speed Control, 1.1.1.1 WARP / WireGuard & Live Speed Meter' },
      { src: 'assets/fg-bandwidth.webp',  kind: 'mobile', cap: 'Global Bandwidth — Wi-Fi & Mobile Caps, Today’s Usage & 30-Day History' },
      { src: 'assets/fg-rules.webp',      kind: 'mobile', cap: 'Per-App Firewall — Instant Network-Wide App Blocking' },
      { src: 'assets/fg-override.webp',   kind: 'mobile', cap: 'App Override — Per-App Wi-Fi/Mobile & Download/Upload Sliders' },
      { src: 'assets/flowguard-logo.webp',kind: 'square', cap: 'FlowGuard — Custom Adaptive Circuit-Globe App Icon' }
    ],
    art: 'linear-gradient(155deg,#0B1114,#16242A 60%,#0E0E0D)',
    role: 'Creator & Android networking developer',
    pr: 'Stock Android offers no simple way to throttle bandwidth per app, block background data, or toggle ISP encryption without rooting.',
    pc: 'Built FlowGuard (NetPulse v1.7) on Android VpnService with independent Wi-Fi/Mobile global caps, per-app download/upload overrides, instant app blocking, standalone 1.1.1.1 WARP / WireGuard (ChaCha20), and 30-day usage logs.',
    rs: 'Compiled via automated GitHub Actions CI into a lightweight, no-root frosted-glass APK with a real-time notification speed meter.',
    m: 'No-root · WARP + Shaper',
    pal: ['#0B1114', '#26D5BE', '#FF7043'],
    fonts: 'JetBrains Mono, Inter',
    tools: 'Kotlin, Android VpnService, WireGuard/WARP, Jetpack Compose, GitHub Actions',
    repo: 'https://github.com/hriddhi39'
  },
  {
    slug: 'ai-keyboard',
    t: 'AI Keyboard',
    sub: 'Privacy-first bilingual (EN · বা) Android IME with 4 AI providers, 8 Glass themes & inline rewrite.',
    c: 'app',
    cats: ['app', 'ux', 'motion'],
    y: 2026,
    badge: 'Gemini · Groq · IME',
    img: 'assets/card-ai-keyboard.webp',
    featured: true,
    highlights: [
      'Bilingual English & Bangla typing with Adaptive Liquid Glass Capsule Toolbar and 1-tap fixes',
      'Automatic AI mode (1200ms typing-pause debounce + RAM quota guard) & Manual Rewrite/Translate bar',
      'Independent multi-provider API storage for Google Gemini, Groq, OpenRouter & Custom endpoints',
      'Hard-coded Password/PIN/OTP/CVV blocking, Incognito protection & 8 customizable Glass themes'
    ],
    gallery: [
      { src: 'assets/kb-live.webp',      kind: 'mobile', cap: 'Live Keyboard Preview — Floating Glass Capsule Toolbar & Size/Comfort Sliders' },
      { src: 'assets/kb-settings.webp',  kind: 'mobile', cap: 'Settings — Bilingual EN · বা, 600-Word Personal Dictionary & Tone Control' },
      { src: 'assets/kb-modes.webp',     kind: 'mobile', cap: 'AI Assistant Modes — 1200ms Auto Debounce, RAM Quota Protection & Manual Toolbar' },
      { src: 'assets/kb-providers.webp', kind: 'mobile', cap: 'AI Providers — Independent Gemini, Groq, OpenRouter & Custom API Storage' },
      { src: 'assets/kb-grammar.webp',   kind: 'mobile', cap: 'Grammar, Tone & Language — 6 Writing Tones, Explanations & Translation' },
      { src: 'assets/kb-themes.webp',    kind: 'mobile', cap: 'Theme Settings — 4 Studio Palettes & 8 Glass Keyboard Themes' },
      { src: 'assets/kb-glass.webp',     kind: 'mobile', cap: 'Glass & Edge Lighting — 82% Transparency, Rim Glow & Android 12+ RenderEffect' },
      { src: 'assets/kb-privacy.webp',   kind: 'mobile', cap: 'Privacy & Security — Hard-Coded Password/PIN/OTP/CVV Protection & Global Pause' },
      { src: 'assets/kb-account.webp',   kind: 'mobile', cap: 'Press Effects & Backup — Water Droplet Ripple & Encrypted Drive Vault' }
    ],
    art: 'linear-gradient(140deg,#261419,#1f7377 55%,#122b2e)',
    role: 'Creator & native Android IME developer',
    pr: 'Copying messages into separate AI apps to fix grammar, shift tone, or translate interrupts typing flow and risks sensitive fields.',
    pc: 'Engineered a bilingual (EN · বা) Android IME featuring an Adaptive Liquid Glass Capsule Toolbar, 1200ms Auto AI debounce + RAM quota protection, independent Gemini/Groq/OpenRouter keys, 8 Glass themes, and hard-coded password/PIN/OTP/CVV blocking.',
    rs: 'Delivers instant inline grammar checks with explanations, 6 writing tones, translation, and 100% on-device learning.',
    m: '4 AI Providers · Privacy-First',
    pal: ['#261419', '#D7A3AD', '#26D5BE'],
    fonts: 'System Sans, JetBrains Mono',
    tools: 'Kotlin, Android IME API, Jetpack Compose, Gemini API, Groq API, OpenRouter, RenderEffect',
    repo: 'https://github.com/hriddhi39/ai-keyboard'
  },
  {
    slug: 'course-bot',
    t: 'Course Automation Bot',
    sub: 'Python & GitHub Actions Telegram-to-Supabase sync engine with @Coursehub_au_bot monitoring alerts.',
    c: 'systems',
    cats: ['systems'],
    y: 2026,
    badge: 'Python · Telegram Bot',
    img: 'assets/card-bot.webp',
    featured: false,
    highlights: [
      'Automated twice-daily Telegram-to-Supabase lecture synchronization via GitHub Actions CI',
      'Multi-session channel ingestion covering HSC 2026 & HSC 2027 course batches',
      'Duplicate YouTube ID auditing, title sanitization, dry-run validation & RLS-safe upserts',
      'Real-time health summaries and error notifications sent directly through @Coursehub_au_bot'
    ],
    gallery: [
      { src: 'assets/card-bot.webp', kind: 'square', cap: '@Coursehub_au_bot — Twice-Daily Automated Sync & Duplicate Audit Pipeline' }
    ],
    art: 'linear-gradient(120deg,#0E0E0D,#1f4a9a)',
    role: 'Backend & automation engineer',
    pr: 'Manually syncing hundreds of HSC 2026 & 2027 lectures, chapters, and backup links from Telegram channels caused broken titles and missed uploads.',
    pc: 'Built an automated Python + GitHub Actions sync engine with multi-session Telegram ingestion, dry-run auditing, duplicate YouTube ID checks, RLS-safe Supabase upserts, and real-time bot alerts via @Coursehub_au_bot.',
    rs: 'Keeps multi-batch course catalogs updated automatically twice daily with zero manual spreadsheet tracking.',
    m: 'Automated Twice-Daily CI',
    pal: ['#0B0D11', '#60A5FA', '#66E0A3'],
    fonts: 'JetBrains Mono',
    tools: 'Python, GitHub Actions, Supabase, Telegram Bot API',
    repo: 'https://github.com/hriddhi39/course-hub-telegram-sync'
  },
  {
    slug: 'cineplex-extension',
    t: 'Cineplex Ticket Extension',
    sub: 'Lightweight Chrome & Brave browser extension built to speed up Star Cineplex movie ticket booking.',
    c: 'web',
    cats: ['web', 'systems'],
    y: 2026,
    badge: 'Browser Extension · MV3',
    img: 'assets/card-cineplex.webp',
    featured: false,
    highlights: [
      'Built on modern Chrome Extensions Manifest V3 for Brave and Chromium browsers',
      'Quick showtime lookup across branches and halls without repetitive page hopping',
      'Streamlined ticket selection flow engineered for high-demand release drops',
      'Zero external tracking, zero bloat—runs completely locally inside the browser'
    ],
    gallery: [
      { src: 'assets/card-cineplex.webp', kind: 'square', cap: 'Cineplex Ticket Helper — Lightweight Manifest V3 Extension for Brave & Chrome' }
    ],
    art: 'linear-gradient(135deg,#181412,#c99a2e)',
    role: 'Creator & extension developer',
    pr: 'Checking showtimes and booking seats on Star Cineplex during peak movie drops involves repetitive clicks and slow navigation.',
    pc: 'Developed a lightweight Manifest V3 browser extension for Chrome and Brave to streamline showtime lookups and ticket selection directly inside the browser.',
    rs: 'Runs cleanly with zero tracking and speeds up the everyday movie ticket booking flow.',
    m: 'Chrome & Brave Ready',
    pal: ['#141211', '#C99A2E', '#EDE6D8'],
    fonts: 'JetBrains Mono, Bricolage Grotesque',
    tools: 'JavaScript, Chrome Extensions API (Manifest V3), HTML5, CSS3',
    repo: 'https://github.com/hriddhi39'
  },
  {
    slug: 'brand-craft',
    t: 'Brand & Liquid Glass Craft',
    sub: 'Sculpted Liquid Glass app logos, adaptive Android icons, and matte-black metallic card editions.',
    c: 'graphic',
    cats: ['graphic', 'ux', 'motion'],
    y: 2026,
    badge: 'Logos · Icons · UI Craft',
    img: 'assets/card-brand.webp',
    featured: false,
    highlights: [
      'Sculpted translucent Liquid Glass open-book monogram crafted for Course Hub Web & Android',
      'High-contrast circuit-globe adaptive launcher icon designed for FlowGuard',
      'Custom matte-black and metallic-inspired card skins and editorial typographic systems',
      'Consistent dark/light surface legibility across mobile launchers and high-DPI displays'
    ],
    gallery: [
      { src: 'assets/course-hub-web.webp',  kind: 'square', cap: 'Course Hub — Sculpted Liquid Glass Open-Book Monogram' },
      { src: 'assets/flowguard-logo.webp',  kind: 'square', cap: 'FlowGuard — Teal & Orange Circuit Globe Adaptive Icon' },
      { src: 'assets/card-brand.webp',      kind: 'square', cap: 'Identity Showcase — Sculpted Glass & Circuit App Marks' }
    ],
    art: 'conic-gradient(from 200deg at 40% 60%,#c0561f,#EDE6D8,#1f4a9a,#0E0E0D,#c0561f)',
    role: 'Visual & identity designer',
    pr: 'Template app icons and everyday payment cards often lack tactile depth and crisp dark/light adaptability.',
    pc: 'Crafted sculpted Liquid Glass monograms, Android adaptive launcher icons, matte-black metallic card skins, and tactile 60fps micro-interactions.',
    rs: 'Production-ready marks shipped across Course Hub and FlowGuard releases.',
    m: 'Shipped App Marks',
    pal: ['#0B1114', '#26D5BE', '#FF7043'],
    fonts: 'Instrument Serif, JetBrains Mono',
    tools: 'Vector SVG, Frosted Glass Marks, Adaptive Icons, GSAP, Metallic Finishes'
  },
  {
    slug: 'language-of-love',
    t: 'The Language of Love',
    sub: 'Interactive 3D WebGL rose sculpted from 22,851 instances of "I Love You" across 117 languages.',
    c: 'motion',
    cats: ['web', 'motion', 'graphic'],
    y: 2026,
    badge: 'Three.js · 117 Languages',
    img: 'assets/card-language-of-love.webp',
    featured: true,
    highlights: [
      'Procedural 3D rose bloom assembled from 22,851 animated text instances across 117 world languages',
      'Custom Three.js r128 & GLSL word shaders with OrbitControls, floor reflection, and live code terminal overlay',
      'Searchable 117-language drawer with Bengali pinned first and smooth camera spotlight focus',
      'Zero-build single-file HTML/WebGL deployment on Vercel with multilingual Google Fonts support'
    ],
    gallery: [
      { src: 'assets/lol-hero.webp',     kind: 'web', cap: 'Full Bloom — Glowing 3D Rose with Reflective Floor & Title Reveal' },
      { src: 'assets/lol-assembly.webp', kind: 'web', cap: 'Code-to-Bloom Intro — Live petalCoordinates.js Terminal & Flying Text Atlas' },
      { src: 'assets/lol-macro.webp',    kind: 'web', cap: 'Macro Petal Detail — Custom GLSL Word Shaders & Layered 117-Language Mesh' }
    ],
    art: 'linear-gradient(155deg,#0B0408,#6B183B 58%,#174238)',
    role: 'Creator & creative WebGL developer',
    pr: 'Standard multilingual typography demos rarely capture emotional depth or smooth interactive 3D immersion in the browser.',
    pc: 'Built a single-file Three.js r128 + custom GLSL experience featuring a 30-second code-to-bloom timeline, a searchable 117-language drawer (with Bengali pinned at top), spotlight camera fly-tos, and OrbitControls.',
    rs: 'Deployed zero-build on Vercel with instant ?seek= replay controls and crisp multilingual rendering across desktop and mobile.',
    m: '117 Languages · 22,851 Phrases',
    pal: ['#0B0408', '#F472B6', '#6EE7B7'],
    fonts: 'Cormorant Garamond, JetBrains Mono, Noto Serif Bengali',
    tools: 'Three.js (r128), WebGL, GLSL Shaders, OrbitControls, HTML5, CSS3, JavaScript',
    live: 'https://language-of-love-rouge.vercel.app',
    repo: 'https://github.com/hriddhi39/language-of-love'
  }
,
  {
    slug: 'igris',
    t: 'Igris v2.1',
    sub: 'Autonomous 3-agent Linux orchestration platform, Manifest V3 HUD, 12-permission security engine & Telegram bridge.',
    c: 'systems',
    cats: ['systems', 'web', 'ux'],
    y: 2026,
    badge: '74 Tools · 3-Agent OS',
    img: 'assets/card-igris.webp',
    featured: true,
    groups: [
      { id: 'all', label: 'All Screens' },
      { id: 'control', label: 'Control Center & Security' },
      { id: 'hud', label: 'Extension HUD & Multi-Agent' },
      { id: 'bridge', label: 'Telegram & Watchdog' }
    ],
    highlights: [
      '3-agent swarm orchestration (20/40/40 LEAD, DEV_A, DEV_B split) with team bonding, territory lock claims, and XML/YAML/MD handoffs',
      '74 live workstation tools across 8 drivers backed by 132/132 passing automated tests (67 Python unittest + 65 Node.js VM) and 13,536 prod LOC',
      '12-permission security matrix (Auto, Turbo, Custom modes), unbypassable hard-block guards, and SHA-256 deduplicated Smart Extraction with secret redaction',
      'Manifest V3 Floating HUD with balanced-brace parser & self-healing, two-way Telegram Super Admin bridge, SQLite FTS5 Vault, and 4 GB RAM-adaptive watchdog'
    ],
    gallery: [
      { src: 'assets/igris-control-center.webp',        kind: 'web', group: 'control', cap: 'Igris Control Center (/settings) — Live Auto, Turbo & Custom execution modes with real-time RAM and task telemetry' },
      { src: 'assets/igris-permissions-extractor.webp', kind: 'web', group: 'control', cap: '12-Permission Security Matrix & Smart Extraction — Per-capability gates, SHA-256 deduplication, and automatic secret redaction' },
      { src: 'assets/igris-architecture.webp',          kind: 'web', group: 'hud',     cap: '6-Layer Microkernel Architecture — 3-Agent Gemini swarm (20/40/40 split), Manifest V3 bridge, FastAPI core, and YAML/XML/MD context' },
      { src: 'assets/igris-manual-viewer.webp',         kind: 'web', group: 'hud',     cap: 'Interactive Manual & Onboarding Hub (/manual) — 5 modular guides, YAML/XML/MD context exports, and one-click Gemini tab sync' },
      { src: 'assets/igris-telegram-watchdog.webp',     kind: 'web', group: 'bridge',  cap: 'Telegram Super Admin, Floating HUD & 132/132 Verified Test Suite — RED-tier Smart Approvals, Kill Switch, and 4 GB RAM watchdog' }
    ],
    art: 'linear-gradient(155deg,#0B0E14,#1B2A4A 58%,#0F172A)',
    role: 'Creator & systems architect',
    pr: 'Coordinating multiple browser AI agents on a 4 GB RAM Linux workstation from a phone lacked territory locking, crash-resilient context, and strict command safety guardrails.',
    pc: 'Architected a 6-layer Python FastAPI + WebSocket microkernel (13,536 prod LOC) exposing 74 tools, paired with a Manifest V3 Floating HUD extension, 12-permission PolicyGate, RAM-adaptive 100-task parallel batching, SQLite FTS5 Knowledge Vault, and a two-way Telegram Super Admin bridge.',
    rs: 'Runs persistently via systemd on Zorin OS with 132/132 automated tests passing (67 Python + 65 Node.js), delivering safe multi-agent coding, persistent YAML/XML/MD context, and instant mobile approvals.',
    m: '74 Tools · 132/132 Tests',
    pal: ['#0B0E14', '#38BDF8', '#22C55E'],
    fonts: 'JetBrains Mono, Bricolage Grotesque',
    tools: 'Python, FastAPI, WebSockets, Chrome Manifest V3, Telegram Bot API, SQLite FTS5, YAML/XML/MD, systemd, Linux (Zorin OS)'
  }
];

window.HM_DOOR_ORDER = ['web', 'app', 'ux', 'graphic', 'systems', 'motion'];

window.HM_DOORS = {
  web: {
    n: 'Web Development', plate: 'Web Developer', c: '#1f4a9a',
    sub: 'Next.js, Supabase & browser extensions',
    tag: 'Fast, production-ready web platforms, admin centers, and Manifest V3 browser tools.',
    list: ['Next.js App Router & TypeScript architecture', 'Supabase Auth, PostgreSQL & Enterprise RBAC/RLS', 'Multi-portal Super Admin, Staff & Student apps', 'Lightweight Chrome & Brave Manifest V3 extensions', 'Vercel deployment & egress optimization'],
    tools: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase', 'Vercel', 'Manifest V3'],
    stats: [['Next.js', 'App Router'], ['Supabase', 'RBAC + RLS'], ['Live', 'Vercel Deploys']]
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
    list: ['Liquid Glass & frosted surface design systems', 'Multi-role dashboard & command center architecture', 'Dual light/dark color & type token sets', 'Privacy Blur, haptics & accessibility toggles', 'Bespoke icons & interactive prototypes'],
    tools: ['Figma', 'Tailwind CSS', 'Framer Motion', 'Jetpack Compose', 'RenderEffect'],
    stats: [['6+', 'Web themes'], ['8', 'Keyboard themes'], ['60fps', 'Tactile feedback']]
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
    n: 'Bots, Cloud & Linux', plate: 'Bots & Systems', c: '#8a2c3a',
    sub: 'Multi-agent Linux OS, Telegram bots & CI/CD',
    tag: 'Engineering autonomous multi-agent Linux orchestrators, Telegram bots, and lean cloud pipelines.',
    list: ['Igris v2.1 3-agent Linux orchestrator (74 tools, 12 security gates)', 'FastAPI + WebSocket microkernels & Manifest V3 automation HUDs', 'Two-way Telegram Super Admin & course sync bots (@Coursehub_au_bot)', 'Python & GitHub Actions CI/CD, Supabase RLS & Cloudflare R2', 'Linux desktop (Zorin OS), systemd services, Waydroid & AdGuard DNS'],
    tools: ['Python', 'FastAPI', 'WebSockets', 'GitHub Actions', 'Telegram Bot API', 'Supabase', 'Linux'],
    stats: [['74', 'Igris v2.1 tools'], ['132/132', 'Tests passing'], ['2×/day', 'Auto sync CI']]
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
