export const profile = {
  name: "Sanat Sanjiv Naik",
  shortName: "Sanat Naik",
  roles: ["Android Developer", "AI & API Integration", "Web3 Cybersecurity"],
  location: "Mapusa, Goa, India",
  email: "mrsanat07@gmail.com",
  github: "https://github.com/astatine-22",
  githubUser: "astatine-22",
  avatar: "https://avatars.githubusercontent.com/u/192107111?v=4",
  linkedin: "https://www.linkedin.com/in/sanatnaik/",
  summary:
    "Versatile developer combining Android app development, AI/API integration, and Web3 cybersecurity, with hands-on blockchain security investigation experience. Proven track record of independently building and shipping full-stack projects from concept to deployment.",
  stats: [
    { value: "20", label: "Public GitHub repos" },
    { value: "9.5/10", label: "B.Sc. CGPA" },
    { value: "3", label: "Certifications" },
    { value: "3-in-1", label: "FinWise markets in one app" },
  ],
} as const;

export type Project = {
  name: string; tagline: string; description: string; highlights: string[];
  stack: string[]; repo?: string; live?: string; year: string; featured?: boolean; accent: string;
};

export const projects: Project[] = [
  {
    name: "UNBOUND",
    tagline: "Self-hosted AI agent — chat, web search, fetch, calc & reasoning on your own model",
    description:
      "Flagship project: an uncensored-style AI agent UI wired to a self-hosted Qwythos-9B (BF16) model on Kaggle via a Cloudflare Tunnel. An Express SSE server runs the reason→act→observe tool-calling loop — web_search, SSRF-guarded web_fetch, a sanitized calculator and datetime — over Ollama's native tool-calling, streamed into a motion-rich React/TypeScript UI.",
    highlights: ["Tool-calling agent loop (max 6 rounds) over Ollama native tools", "Self-hosted Qwythos-9B on Kaggle behind a Cloudflare Tunnel", "Streaming tool cards + thinking traces, sessions/settings in localStorage", "Multi-stage Docker image; GitHub Actions → Pages on a custom domain"],
    stack: ["TypeScript", "React", "Tailwind CSS", "Express", "Ollama", "Docker", "GitHub Actions"],
    repo: "https://github.com/astatine-22/UNBOUND", live: "https://unbound.astatine.dpdns.org", year: "2026", featured: true, accent: "from-violet-400 to-purple-600",
  },
  {
    name: "FinWise",
    tagline: "Android paper-trading app — Indian, US & crypto in one place",
    description:
      "Solo-built the only app combining Indian stocks, US stocks, and crypto paper trading in one place, with basic-to-advanced market education modules and tutorial videos for new investors.",
    highlights: ["Solo-built end to end, concept to deployment", "Indian + US equities and crypto paper trading in a single app", "Beginner-to-advanced education modules with tutorial videos", "FastAPI backend deployed on Render"],
    stack: ["Kotlin", "Python", "Retrofit", "FastAPI", "Render"],
    repo: "https://github.com/astatine-22/FinWise", year: "2026", featured: true, accent: "from-emerald-400 to-teal-500",
  },
  {
    name: "AI Chatbot",
    tagline: "Personal conversational assistant",
    description: "Built with Kotlin and the Qwen 2.5 API for personal productivity use.",
    highlights: ["Kotlin Android client", "Qwen 2.5 API integration", "Built for everyday personal productivity"],
    stack: ["Kotlin", "Qwen 2.5 API", "AI API Integration"],
    repo: "https://github.com/astatine-22/ai-chatbot", year: "2025", featured: true, accent: "from-violet-400 to-fuchsia-500",
  },
  {
    name: "Interclass Quiz Website",
    tagline: "AI-assisted build for a college interclass competition",
    description: 'Built using AI-assisted "vibe coding" with Antigravity IDE for a college interclass competition.',
    highlights: ["Shipped live for a college competition", "AI-assisted development workflow with Antigravity IDE"],
    stack: ["TypeScript", "React", "Vite", "AI-assisted dev"],
    repo: "https://github.com/astatine-22/quizCode-O-fiesta", live: "https://codefiestaquiz.vercel.app", year: "2026", featured: true, accent: "from-sky-400 to-indigo-500",
  },
  {
    name: "HexBit — SampleSetu",
    tagline: "Hackathon web app, evolved into a full-stack sample-courier platform",
    description:
      "Built and live-deployed HexBit (Next.js, Supabase), then developed it into SampleSetu — a full-stack sample-courier platform with a Vite/React client, Node.js server, PostgreSQL, production Docker setup and a Capacitor Android app with a dedicated courier build.",
    highlights: ["Live deployment at hex-bit.vercel.app", "Node.js + PostgreSQL backend with schema/migrations", "Production Docker Compose setup", "Android shipped via Capacitor (courier mode)"],
    stack: ["React", "Vite", "Next.js", "Node.js", "PostgreSQL", "Supabase", "Docker", "Capacitor"],
    repo: "https://github.com/astatine-22/HexBit-SampleSetu", live: "https://hex-bit.vercel.app", year: "2026", featured: true, accent: "from-amber-400 to-orange-500",
  },
  {
    name: "Animopark",
    tagline: "Animated web experience — live on Vercel",
    description: "Designed and deployed an animated web experience to production.",
    highlights: ["Live production deployment on Vercel"],
    stack: ["JavaScript", "HTML", "CSS"],
    repo: "https://github.com/astatine-22/animopark", live: "https://animopark.vercel.app", year: "2026", accent: "from-rose-400 to-red-500",
  },
  {
    name: "TradingViewAuto",
    tagline: "TradingView automation tool",
    description: "A TradingView automation tool with a Node.js server and web client — extending the FinWise trading-domain work.",
    highlights: ["Node.js server + web client"],
    stack: ["JavaScript", "HTML", "Node.js"],
    repo: "https://github.com/astatine-22/TradingViewAuto", year: "2026", accent: "from-cyan-400 to-sky-600",
  },
];

export const experience = [
  {
    role: "Web3 Intern — Cybersecurity & Web3 Audits",
    org: "Avanteia Private Limited",
    period: "Sep 2024 – Apr 2025",
    points: [
      "Analyzed on-chain blockchain data to investigate security incidents and trace crypto transactions.",
      "Documented vulnerability findings across smart contracts, DeFi protocols, and NFTs.",
      "Collaborated with the cybersecurity team on real-time Web3 threat response.",
      "Served as in-house trainer, onboarding and mentoring new interns.",
    ],
  },
];

export const education = [
  { degree: "M.Sc. Digital Forensic and Information Security", school: "National Forensic Science University", detail: "Postgraduate specialisation in digital forensics & information security" },
  { degree: "B.Sc. Computer Science", school: "Dnyanprassarak Mandal's College and Research Centre", detail: "CGPA 9.5 / 10" },
];

export const certifications = [
  { name: "Certified Cybersecurity Engineer", issuer: "Avanteia Private Limited" },
  { name: "Certified Junior Cybersecurity Professional", issuer: "Defronix Cyber Security, Delhi" },
  { name: "Python Programming Certificate", issuer: "Balchandra Technologies" },
];

export const skillGroups = [
  { title: "Mobile & Backend", skills: ["Kotlin", "Java", "Android SDK", "Retrofit", "Capacitor", "Python", "FastAPI", "Node.js", "Express", "PostgreSQL", "Supabase", "Docker", "Render"] },
  { title: "Web", skills: ["React", "Next.js", "Vite", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { title: "AI Integration", skills: ["AI API Integration", "Qwen 2.5 API", "LLM Tool-Calling Agents", "Ollama", "AI-Assisted Development"] },
  { title: "Web3 Security", skills: ["Blockchain / Web3 Security", "On-Chain Analysis", "Smart Contract Vulnerability Assessment", "DeFi & NFT Security", "Security Incident Investigation"] },
  { title: "Practice", skills: ["Technical Documentation", "Training & Mentoring", "Tutorial Content Development", "Problem-Solving"] },
];

export const languages = ["English", "Hindi", "Marathi", "Konkani"];
