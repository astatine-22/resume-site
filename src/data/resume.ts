export const profile = {
  name: "Sanat Sanjiv Naik",
  shortName: "Sanat Naik",
  roles: ["Android Developer", "AI & API Integration", "Web3 Cybersecurity"],
  location: "Mapusa, Goa, India",
  email: "mrsanat07@gmail.com",
  github: "https://github.com/astatine-22",
  githubUser: "astatine-22",
  avatar: "/profile.webp",
  linkedin: "https://www.linkedin.com/in/sanatnaik/",
  summary:
    "I build full-stack products end to end — Android apps in Kotlin, AI agents with tool-calling, and Web3 security investigations grounded in on-chain data.",
  heroNote: "Android apps, AI agents and on-chain investigations — built end to end, usually solo.",
  stats: [
    { value: 20, decimals: 0, suffix: "", label: "Public GitHub repos" },
    { value: 11, decimals: 0, suffix: "", label: "Projects built" },
    { value: 9.5, decimals: 1, suffix: "/10", label: "B.Sc. CGPA" },
    { value: 3, decimals: 0, suffix: "", label: "Certifications" },
  ],
} as const;

export const disciplines = [
  {
    title: "Android development",
    text: "Solo-built Kotlin apps, including FinWise — Indian, US and crypto paper trading in one app, with a FastAPI backend on Render.",
  },
  {
    title: "AI & API integration",
    text: "A Qwen 2.5-powered personal assistant, AI-assisted competition builds, and UNBOUND — a self-hosted agent with a streamed tool-calling loop.",
  },
  {
    title: "Web3 cybersecurity",
    text: "On-chain investigation at Avanteia: traced crypto transactions, documented smart-contract, DeFi and NFT vulnerabilities, and trained new interns.",
  },
];

export const agentTrace = [
  { label: "prompt", text: "How does Ollama native tool calling work?" },
  { label: "reason", text: "Search first, then fetch the strongest source." },
  { label: "act", text: 'web_search · "ollama native tool calling"' },
  { label: "observe", text: "5 results returned" },
  { label: "act", text: "web_fetch · best match" },
  { label: "observe", text: "200 OK · cleaned, sanitized text" },
  { label: "answer", text: "streamed token by token" },
] as const;

export type ProjectTone = "ink" | "orange" | "cobalt" | "paper";
export type ProjectArt =
  | "trace"
  | "candles"
  | "chat"
  | "quiz"
  | "parcel"
  | "wave"
  | "chart"
  | "shelf"
  | "parking"
  | "route"
  | "study";

export type Project = {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  live?: string;
  links?: { label: string; url: string }[];
  year: string;
  featured?: boolean;
  discipline: string;
  tone: ProjectTone;
  art: ProjectArt;
};

export const projects: Project[] = [
  {
    name: "UNBOUND",
    tagline: "Self-hosted AI agent — chat, web search, fetch, calc & reasoning on your own model",
    description:
      "An uncensored-style AI agent UI wired to a self-hosted Qwythos-9B (BF16) model on Kaggle via a Cloudflare Tunnel. An Express SSE server runs the reason→act→observe tool-calling loop — web_search, SSRF-guarded web_fetch, a sanitized calculator and datetime — over Ollama's native tool-calling, streamed into a motion-rich React/TypeScript UI.",
    highlights: [
      "Tool-calling agent loop (max 6 rounds) over Ollama native tools",
      "Self-hosted Qwythos-9B on Kaggle behind a Cloudflare Tunnel",
      "Streaming tool cards + thinking traces, sessions/settings in localStorage",
      "Multi-stage Docker image; GitHub Actions → Pages on a custom domain",
    ],
    stack: ["TypeScript", "React", "Tailwind CSS", "Express", "Ollama", "Docker", "GitHub Actions"],
    repo: "https://github.com/astatine-22/UNBOUND",
    live: "https://unbound.astatine.dpdns.org",
    year: "2026",
    featured: true,
    discipline: "AI agent",
    tone: "ink",
    art: "trace",
  },
  {
    name: "CodeMentor",
    tagline: "Practice shelf for developers — ten languages, one workspace",
    description:
      "A practice shelf for developers built with Next.js, Supabase and an in-browser Monaco editor. Pick a language, pull a challenge off the shelf, and work through it alongside progress tracking, quizzes, a leaderboard, community boards and an AI mentor panel. Built with a three-person team; the demo stores accounts and progress locally in the browser.",
    highlights: [
      "1,050 practice challenges across 10 languages",
      "In-browser code workspace with Monaco Editor",
      "Progress, quizzes, leaderboard, community and AI mentor panel",
      "Team project with Sanat Naik, Akshay Surya and Ashevk Deuskar",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Supabase", "Monaco Editor", "Groq SDK"],
    repo: "https://github.com/astatine-22/HexBit",
    live: "https://hex-bit.vercel.app",
    year: "2026",
    featured: true,
    discipline: "Web / Developer tools",
    tone: "cobalt",
    art: "shelf",
  },
  {
    name: "FinWise",
    tagline: "Android paper-trading app — Indian, US & crypto in one place",
    description:
      "Solo-built the only app combining Indian stocks, US stocks, and crypto paper trading in one place, with basic-to-advanced market education modules and tutorial videos for new investors.",
    highlights: [
      "Solo-built end to end, concept to deployment",
      "Indian + US equities and crypto paper trading in a single app",
      "Beginner-to-advanced education modules with tutorial videos",
      "FastAPI backend deployed on Render",
    ],
    stack: ["Kotlin", "Python", "Retrofit", "FastAPI", "Render"],
    repo: "https://github.com/astatine-22/FinWise",
    links: [{ label: "Backend repo", url: "https://github.com/astatine-22/finwise_backend" }],
    year: "2026",
    featured: true,
    discipline: "Android / Fintech",
    tone: "orange",
    art: "candles",
  },
  {
    name: "AI Chatbot",
    tagline: "Personal conversational assistant",
    description: "Built with Kotlin and the Qwen 2.5 API for personal productivity use.",
    highlights: ["Kotlin Android client", "Qwen 2.5 API integration", "Built for everyday personal productivity"],
    stack: ["Kotlin", "Qwen 2.5 API", "AI API Integration"],
    repo: "https://github.com/astatine-22/ai-chatbot",
    year: "2025",
    featured: true,
    discipline: "Android / AI",
    tone: "paper",
    art: "chat",
  },
  {
    name: "Interclass Quiz Website",
    tagline: "AI-assisted build for a college interclass competition",
    description: 'Built using AI-assisted "vibe coding" with Antigravity IDE for a college interclass competition.',
    highlights: ["Built for a college interclass competition", "AI-assisted development workflow with Antigravity IDE"],
    stack: ["TypeScript", "React", "Vite", "AI-assisted dev"],
    repo: "https://github.com/astatine-22/quizCode-O-fiesta",
    live: "https://codefiestaquiz.vercel.app",
    year: "2026",
    featured: true,
    discipline: "Web / Event",
    tone: "cobalt",
    art: "quiz",
  },
  {
    name: "ParkSmart",
    tagline: "Smart parking management — find, book and manage spots in real time",
    description:
      "A parking platform for drivers and lot owners. Drivers search an interactive Google Map for live availability, reserve spots in advance and see upfront pricing; owners manage listings, pricing and occupancy from a dashboard with AI-assisted occupancy prediction. Built with Next.js, Firebase and Genkit.",
    highlights: [
      "Real-time parking map with search, ratings and availability",
      "Advance booking, pricing and owner dashboards",
      "AI occupancy prediction and occupancy charts with Genkit + Recharts",
      "Role-based flows for drivers and parking-lot owners",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "Genkit", "Google Maps"],
    repo: "https://github.com/astatine-22/mainpark",
    live: "https://mainpark-delta.vercel.app",
    links: [{ label: "Early ParkSmart prototype", url: "https://github.com/astatine-22/parkwisssse" }],
    year: "2025",
    featured: true,
    discipline: "Web / Mobility + AI",
    tone: "orange",
    art: "parking",
  },
  {
    name: "WanderLink",
    tagline: "AI travel companion — find buddies, plan trips and split costs",
    description:
      "A travel app that connects solo travelers in real time. WanderLink pairs people through an AI buddy matcher, generates personalised activity plans with Genkit flows, suggests shared transport with AI fare estimates, splits trip costs and adds group chat with AI-assisted safety moderation.",
    highlights: [
      "AI buddy matching by interests, destination and travel style",
      "Genkit activity planner and AI fare estimator for shared transport",
      "Group chat with AI safety moderation and traveler profiles",
      "Real-time cost split for shared activities and transport",
    ],
    stack: ["Next.js", "React", "Genkit", "Firebase", "Google Maps", "Tailwind CSS"],
    repo: "https://github.com/astatine-22/yamole",
    live: "https://yamole.vercel.app",
    year: "2025",
    featured: true,
    discipline: "Web / AI + Travel",
    tone: "paper",
    art: "route",
  },
  {
    name: "SQA Study Dashboard",
    tagline: "Revision hub for Software Quality Assurance — test plans, Jira and JMeter",
    description:
      "An interactive revision dashboard for Software Quality Assurance. It collects complete test plans for eight example modules, a Jira/Scrum board and bug-tracking guide, and JMeter performance-testing notes, with PDF downloads for offline study.",
    highlights: [
      "Test-plan reference for eight sample modules (Q1)",
      "Jira Scrum board and bug-tracking guide (Q2)",
      "JMeter performance-testing notes (Q3)",
      "Built with Next.js App Router with a route per question",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repo: "https://github.com/astatine-22/practicalWebsite",
    live: "https://practical-website-five.vercel.app",
    year: "2026",
    featured: false,
    discipline: "Web / Study tool",
    tone: "ink",
    art: "study",
  },
  {
    name: "HexBit — SampleSetu",
    tagline: "Hackathon web app, evolved into a full-stack sample-courier platform",
    description:
      "Built HexBit (Next.js, Supabase) as a hackathon project, then developed it into SampleSetu — a full-stack sample-courier platform with a Vite/React client, Node.js server, PostgreSQL, Docker setup and a Capacitor Android app with a dedicated courier build.",
    highlights: [
      "Node.js + PostgreSQL backend with schema/migrations",
      "Docker Compose setup for local/production runs",
      "Android app built with Capacitor (courier mode)",
      "Evolved from a hackathon prototype into a multi-surface platform",
    ],
    stack: ["React", "Vite", "Next.js", "Node.js", "PostgreSQL", "Supabase", "Docker", "Capacitor"],
    repo: "https://github.com/astatine-22/HexBit-SampleSetu",
    year: "2026",
    featured: true,
    discipline: "Full-stack / Logistics",
    tone: "paper",
    art: "parcel",
  },
  {
    name: "Animopark",
    tagline: "Animated web experience — deployed on Vercel",
    description: "Designed, built and deployed an animated web experience.",
    highlights: ["Deployed to Vercel", "Motion-led animated interface"],
    stack: ["JavaScript", "HTML", "CSS"],
    repo: "https://github.com/astatine-22/animopark",
    live: "https://animopark.vercel.app",
    year: "2026",
    discipline: "Web / Animation",
    tone: "ink",
    art: "wave",
  },
  {
    name: "TradingViewAuto",
    tagline: "TradingView automation tool",
    description: "A TradingView automation tool with a Node.js server and web client — extending the FinWise trading-domain work.",
    highlights: ["Node.js server + web client", "Automation built around the trading workflow"],
    stack: ["JavaScript", "HTML", "Node.js"],
    repo: "https://github.com/astatine-22/TradingViewAuto",
    year: "2026",
    discipline: "Tooling / Automation",
    tone: "orange",
    art: "chart",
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
  {
    degree: "M.Sc. Digital Forensic and Information Security",
    school: "National Forensic Science University",
    detail: "Postgraduate specialisation in digital forensics & information security",
  },
  {
    degree: "B.Sc. Computer Science",
    school: "Dnyanprassarak Mandal's College and Research Centre",
    detail: "CGPA 9.5 / 10",
  },
];

export const certifications = [
  { name: "Certified Cybersecurity Engineer", issuer: "Avanteia Private Limited" },
  { name: "Certified Junior Cybersecurity Professional", issuer: "Defronix Cyber Security, Delhi" },
  { name: "Python Programming Certificate", issuer: "Balchandra Technologies" },
];

export const skillGroups = [
  {
    title: "Mobile & Backend",
    skills: ["Kotlin", "Java", "Android SDK", "Retrofit", "Capacitor", "Python", "FastAPI", "Node.js", "Express", "PostgreSQL", "Supabase", "Docker", "Render"],
  },
  { title: "Web", skills: ["React", "Next.js", "Vite", "TypeScript", "JavaScript", "Tailwind CSS"] },
  {
    title: "AI Integration",
    skills: ["AI API Integration", "Qwen 2.5 API", "LLM Tool-Calling Agents", "Ollama", "AI-Assisted Development"],
  },
  {
    title: "Web3 Security",
    skills: ["Blockchain / Web3 Security", "On-Chain Analysis", "Smart Contract Vulnerability Assessment", "DeFi & NFT Security", "Security Incident Investigation"],
  },
  {
    title: "Practice",
    skills: ["Technical Documentation", "Training & Mentoring", "Tutorial Content Development", "Problem-Solving"],
  },
];

export const languages = ["English", "Hindi", "Marathi", "Konkani"];
