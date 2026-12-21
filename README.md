# Sanat Naik — Proof of Work

Personal resume site for **Sanat Sanjiv Naik** (Android Developer · AI & API Integration · Web3 Cybersecurity), built from his CV PDF and public GitHub profile (`astatine-22`). LinkedIn (`linkedin.com/in/sanatnaik`) blocks automated reading, so no facts were taken from it — only the link is used.

## Direction
**Proof of Work** — a two-ink print poster crossed with a technical case-file ledger. Bone paper, ink black, signal vermilion and a single cobalt blue, set in Anton (poster display), Archivo (body/UI), Instrument Serif (italic counterpoint) and JetBrains Mono (meta). The asterisk is the recurring signature mark.

## Stack
- Vite + React + TypeScript
- Tailwind CSS v4 (theme tokens in `src/index.css`)
- Motion (`motion/react`) for scroll-linked and interaction motion
- Radix/shadcn-style `Button` + `Dialog` primitives (`components.json` included); `Badge`, `Card`, `Tabs`, `Separator` remain available in `src/components/ui/`
- Lucide icons + custom GitHub/LinkedIn SVGs (`src/components/icons.tsx`)

## Motion map
Built after checking Motion's docs/examples through the Motion MCP server:
- **Scroll progress & header**: `useScroll` + `useSpring` for the top bar; `useMotionValueEvent` hides the header on scroll down and reveals it on scroll up (free Scroll Hide Header pattern).
- **Hero**: masked line rise for the name, clip-path reveal for the portrait, spring-driven pointer parallax on the portrait/halftone/tag, and `animate()` count-up on the stat ledger.
- **Scroll ticker**: two opposing rows driven by page `scrollY` via `useTransform`.
- **About statement**: sticky word-by-word blur/opacity/y reveal linked to scroll (free Scroll Word Reveal pattern); static and readable under reduced motion.
- **Case files**: pinned horizontal scroll on tall desktop viewports (`useScroll` on the section + sticky viewport + `useTransform` → `x`, adapted from the free Scroll Horizontal Gallery example), a native snap rail on mobile/short viewports/reduced motion, progress bar, live `01 / 11` counter, and a shared-layout active filter pill.
- **Project art**: custom per-project SVG/CSS pieces (`src/components/ProjectArt.tsx`) — animated path drawing for FinWise/TradingViewAuto/WanderLink, staggered trace for UNBOUND, shelf spines for CodeMentor, parking map for ParkSmart, study cards for SQA Study Dashboard, bubbles, quiz options, parcel label and animation frames.
- **Case study sheet**: right-side Radix dialog sliding in over a blurred ink overlay.
- **Contact**: magnetic email button (`useMotionValue` + `useSpring`), rolling-label primary button on hover/focus (free Rolling Text Button example), animated check draw on copy, and a giant footer wordmark.
- **Reduced motion**: the pinned rail becomes a native horizontal rail, the statement is static, and scroll/pointer effects are skipped.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build
npm run lint
```

## Content
All copy lives in `src/data/resume.ts` — edit there, not in components.
- `profile`: name, roles, summary (About scroll statement), `heroNote`, numeric `stats` for the count-up ledger.
- `projects`: add `tone` (`ink | orange | cobalt | paper`), `art` (`trace | candles | chat | quiz | parcel | wave | chart | shelf | parking | route | study`), and `discipline` for each case file. Optional `links` add supporting repos inside the case-file sheet.
- Project order: UNBOUND, CodeMentor, FinWise, AI Chatbot, Interclass Quiz Website, ParkSmart, WanderLink, SQA Study Dashboard, HexBit — SampleSetu, Animopark, TradingViewAuto (11 built projects).
- `disciplines`, `agentTrace`, `experience`, `education`, `certifications`, `skillGroups`, `languages`.
- CV download: `public/Sanat_Naik_Resume.pdf` — ATS-friendly 2-page PDF generated from `resume/build_pdf.py` (needs ReportLab: `pip install reportlab`, then `python3 resume/build_pdf.py`). Original supplied PDF kept at `resume/original-supplied-resume.pdf`.
- Note: the supplied PDF lists the M.Sc. without dates, so none are shown.
- CodeMentor is the live app at `https://hex-bit.vercel.app` (repo `astatine-22/HexBit`), listed as its own project. HexBit — SampleSetu (repo `astatine-22/HexBit-SampleSetu`) is repo-only and no longer points at that URL.
- ParkSmart: live `https://mainpark-delta.vercel.app` (repo `astatine-22/mainpark`); early prototype repo `astatine-22/parkwisssse` is linked as a supporting repo. WanderLink: live `https://yamole.vercel.app` (repo `astatine-22/yamole`). SQA Study Dashboard: live `https://practical-website-five.vercel.app` (repo `astatine-22/practicalWebsite`). FinWise links its backend repo (`astatine-22/finwise_backend`).
- Empty/template GitHub repos (NFSU, jenkins, Cbot, finwisebackend, ai-chatbot, ya-mare, prc1practical, prc1practice) were not added as projects.

## Assets
- Avatar: `public/profile.webp` — cutout from Sanat's LinkedIn headshot, rendered as a grayscale multiply screenprint over signal orange with halftone dots. `public/profile.jpg` is the older dark composite, kept for compatibility.
- Social preview: `public/og.jpg` — 1200×630 ink/bone card in the new direction; referenced by the absolute `og:image` / `twitter:image` tags in `index.html`.
- Favicon: signal square with the ink asterisk.

## Deploy
**Live:** https://resume-site.astatine-22.workers.dev (Cloudflare Workers Static Assets, deployed with the `cf` CLI)

Redeploy after any change:
```bash
npm run build
cf deploy dist
```
No env vars or backend needed. (Static build — `dist/` also works on any static host.)
