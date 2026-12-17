# Sanat Naik — Resume Site

Personal resume site for **Sanat Sanjiv Naik** (Android Developer · AI & API Integration · Web3 Cybersecurity), built from his CV PDF and public GitHub profile (`astatine-22`). LinkedIn (`linkedin.com/in/sanatnaik`) blocks automated reading, so no facts were taken from it — only the link is used.

## Stack
- Vite + React + TypeScript
- Tailwind CSS v4
- shadcn-style components (`src/components/ui/`: Button, Badge, Card, Dialog, Tabs, Separator on Radix) — `components.json` included
- Motion (`motion/react`) — scroll progress, staggered hero, rotating role ticker, scroll-reveal, filter layout animations
- Lucide icons (+ custom GitHub/LinkedIn SVGs, since lucide dropped brand icons)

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
- CV download: `public/Sanat_Naik_Resume.pdf` — ATS-friendly 2-page PDF generated from `resume/build_pdf.py` (needs ReportLab: `pip install reportlab`, then `python3 resume/build_pdf.py`). Original supplied PDF kept at `resume/original-supplied-resume.pdf`. Content was extended with newer GitHub projects (HexBit → SampleSetu, Animopark, TradingViewAuto); empty/practice repos were deliberately excluded.
- Avatar: `public/profile.webp` — square crop of Sanat's LinkedIn headshot (source supplied as a WhatsApp JPEG) with the white studio background removed (flood-fill cutout) so it sits on the site's dark gradient; `public/profile.jpg` is the same cutout composited on dark for OG/social previews
- Projects: FinWise, AI Chatbot, Interclass Quiz Website, HexBit (from the CV + GitHub)
- Note: the supplied PDF lists the M.Sc. without dates, so none are shown. 

## Deploy
**Live:** https://resume-site.astatine-22.workers.dev (Cloudflare Workers Static Assets, deployed with the `cf` CLI)

Redeploy after any change:
```bash
npm run build
cf deploy dist
```
No env vars or backend needed. (Static build — `dist/` also works on any static host.)
