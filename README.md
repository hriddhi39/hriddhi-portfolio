# Hriddhi Madhu — Multi-Page Portfolio

A 6-page editorial & Liquid Glass portfolio website with persistent multi-theme switching (`Cream Editorial`, `Matte Noir`, `Liquid Glass`, `Sandstone`), a responsive top navigation bar (desktop + mobile strip), a 3D coverflow hall of six doors, filterable case studies, a printable web resume, and a `⌘K` command palette.

## Pages Included
- `index.html` — Home (loader, spotlight hero, demo portrait, studio directory, flagship highlights)
- `world.html` — Six Doors 3D coverflow hall & 6 interactive discipline rooms
- `projects.html` — All 8 real projects with category filters, live search, and case-study modals
- `journey.html` — 4-step build process, sticky-year 2024–2027 education/engineering timeline, and stack
- `resume.html` — Structured interactive resume with 1-click Print / Save as PDF
- `contact.html` — Direct email copy, social links, and 2-step project scope brief builder

## How to Swap Your Portrait & Screenshots Later
1. Put your portrait photo and project screenshots inside the `assets/` folder (e.g., `assets/portrait.jpg`, `assets/flowguard.png`).
2. Open `js/data.js`:
   - Set `portraitSrc: 'assets/portrait.jpg'` inside `HM_CONFIG`.
   - Set `img: 'assets/your-screenshot.png'` on any project inside `HM_PROJECTS`.
3. Every page updates automatically.

## Deploy
Upload the entire folder to **Vercel**, **Netlify**, or **GitHub Pages** — no build step required.
