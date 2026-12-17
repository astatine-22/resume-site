import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import {
  ArrowRight, Award, Briefcase, Check, Copy, Download, ExternalLink, GraduationCap,
  Mail, MapPin, Printer, ShieldCheck, Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { certifications, education, experience, languages, profile, projects, skillGroups, type Project } from "@/data/resume";

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal>
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 max-w-2xl text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

const nav = [
  ["About", "#about"], ["Experience", "#experience"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"],
] as const;

function matches(p: Project, tab: string) {
  if (tab === "all") return true;
  if (tab === "featured") return !!p.featured;
  if (tab === "android") return p.stack.includes("Kotlin");
  if (tab === "web") return !!p.live;
  return true;
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [roleIdx, setRoleIdx] = useState(0);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % profile.roles.length), 2400);
    return () => clearInterval(id);
  }, []);

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); } catch { /* clipboard unavailable */ }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  }

  const marquee = [...skillGroups.flatMap((g) => g.skills), ...skillGroups.flatMap((g) => g.skills)];

  return (
    <div className="min-h-screen overflow-x-clip">
      {/* scroll progress */}
      <motion.div style={{ scaleX: progress }} className="no-print fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-emerald-400 to-violet-500" />

      <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main">
          <a href="#top" className="flex items-center gap-2.5 font-display font-bold">
            <img src={profile.avatar} alt="" className="size-8 rounded-full bg-[#0a1410] ring-2 ring-emerald-400/60" />
            {profile.shortName}<span className="hidden font-mono text-xs font-normal text-muted-foreground sm:inline">~/resume</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground">{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" aria-label="GitHub"><a href={profile.github} target="_blank" rel="noreferrer"><GithubIcon className="size-4" /></a></Button>
            <Button asChild variant="ghost" size="icon" aria-label="LinkedIn"><a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon className="size-4" /></a></Button>
            <Button asChild size="sm"><a href="/Sanat_Naik_Resume.pdf" download><Download /> CV</a></Button>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative bg-grid pt-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(52,211,153,0.16),transparent),radial-gradient(50%_40%_at_85%_20%,rgba(139,92,246,0.14),transparent)]" />
          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
            <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.09 } } }} className="flex flex-col items-start gap-8">
              <motion.div variants={{ hidden: { y: 20 }, show: { opacity: 1, y: 0 } }} className="flex items-center gap-4">
                <img src={profile.avatar} alt="Sanat Naik" className="size-20 rounded-2xl bg-[radial-gradient(130%_130%_at_30%_15%,rgba(52,211,153,0.38),rgba(7,11,18,1)_62%)] ring-2 ring-emerald-400/50 sm:size-24" />
                <div>
                  <Badge><Sparkles /> Open to opportunities</Badge>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4" /> {profile.location}</p>
                </div>
              </motion.div>

              <motion.h1 variants={{ hidden: { y: 24 }, show: { opacity: 1, y: 0 } }}
                className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
                Sanat <span className="text-gradient">Naik</span>
              </motion.h1>

              <motion.div variants={{ hidden: { y: 20 }, show: { opacity: 1, y: 0 } }} className="flex h-9 items-center gap-3 font-mono text-lg sm:text-2xl" aria-live="polite">
                <span className="text-emerald-400">$</span>
                <AnimatePresence mode="wait">
                  <motion.span key={profile.roles[roleIdx]} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                    {profile.roles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              <motion.p variants={{ hidden: { y: 20 }, show: { opacity: 1, y: 0 } }} className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {profile.summary}
              </motion.p>

              <motion.div variants={{ hidden: { y: 20 }, show: { opacity: 1, y: 0 } }} className="flex flex-wrap gap-3">
                <Button asChild size="lg"><a href="#projects">See my work <ArrowRight /></a></Button>
                <Button asChild size="lg" variant="outline"><a href="/Sanat_Naik_Resume.pdf" download><Download /> Download CV</a></Button>
                <Button size="lg" variant="ghost" onClick={() => window.print()} className="no-print"><Printer /> Print</Button>
              </motion.div>

              <motion.div variants={{ hidden: { y: 20 }, show: { opacity: 1, y: 0 } }} className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
                {profile.stats.map((s) => (
                  <Card key={s.label} className="bg-card/70 backdrop-blur">
                    <CardContent className="p-4">
                      <p className="font-display text-2xl font-bold text-emerald-300">{s.value}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </motion.div>
            </motion.div>
          </div>
          {/* marquee */}
          <div className="no-print relative overflow-hidden border-y border-border/60 py-3" aria-hidden>
            <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-mono text-sm text-muted-foreground">
              {marquee.map((s, i) => <span key={i} className="flex items-center gap-8">{s}<span className="text-emerald-400">◆</span></span>)}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="// 01 — About" title="Builder across three domains" sub={profile.summary} />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Briefcase, t: "Android Development", d: "Kotlin apps shipped solo — FinWise puts Indian, US and crypto paper trading in one app, with a FastAPI backend on Render." },
              { icon: Sparkles, t: "AI & API Integration", d: "Qwen 2.5-powered personal assistant and AI-assisted workflows — from API integration to vibe-coded competition builds." },
              { icon: ShieldCheck, t: "Web3 Cybersecurity", d: "On-chain investigation at Avanteia: traced crypto transactions, documented smart-contract / DeFi / NFT vulnerabilities, trained new interns." },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}>
                <Card className="h-full transition hover:border-emerald-400/40 hover:shadow-[0_0_40px_-12px] hover:shadow-emerald-400/40">
                  <CardHeader><c.icon className="size-7 text-emerald-400" /><CardTitle className="pt-2">{c.t}</CardTitle></CardHeader>
                  <CardContent className="text-muted-foreground">{c.d}</CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Languages:</span>
              {languages.map((l) => <Badge key={l} variant="secondary">{l}</Badge>)}
            </div>
          </Reveal>
        </section>

        <Separator className="mx-auto max-w-6xl" />

        {/* EXPERIENCE */}
        <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="// 02 — Experience" title="Where I've worked" />
          <div className="mt-10 space-y-8 border-l border-border pl-6 sm:pl-10">
            {experience.map((e, i) => (
              <Reveal key={e.role} delay={i * 0.08}>
                <div className="relative">
                  <span className="absolute -left-[31px] top-1.5 size-3.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 sm:-left-[47px]" />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                    <Badge variant="outline">{e.period}</Badge>
                  </div>
                  <p className="mt-1 font-medium text-emerald-300">{e.org}</p>
                  <ul className="mt-4 space-y-2.5 text-muted-foreground">
                    {e.points.map((pt) => <li key={pt} className="flex gap-2.5"><Check className="mt-1 size-4 shrink-0 text-emerald-400" />{pt}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2">
            <Reveal>
              <Card className="h-full">
                <CardHeader><CardTitle className="flex items-center gap-2"><GraduationCap className="size-5 text-emerald-400" /> Education</CardTitle></CardHeader>
                <CardContent className="space-y-5">
                  {education.map((ed) => (
                    <div key={ed.degree}>
                      <p className="font-semibold">{ed.degree}</p>
                      <p className="text-sm text-emerald-300">{ed.school}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{ed.detail}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
            <Reveal delay={0.08}>
              <Card className="h-full">
                <CardHeader><CardTitle className="flex items-center gap-2"><Award className="size-5 text-emerald-400" /> Certifications</CardTitle></CardHeader>
                <CardContent className="space-y-5">
                  {certifications.map((c) => (
                    <div key={c.name}>
                      <p className="font-semibold">{c.name}</p>
                      <p className="text-sm text-muted-foreground">{c.issuer}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="border-y border-border/60 bg-muted/20">
          <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
            <SectionHeading eyebrow="// 03 — Projects" title="Featured work" sub="Click any project for the full case study — stack, highlights and live/source links." />
            <Tabs value={filter} onValueChange={setFilter} className="mt-8">
              <TabsList aria-label="Filter projects">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="featured">Featured</TabsTrigger>
                <TabsTrigger value="android">Android & AI</TabsTrigger>
                <TabsTrigger value="web">Live on the web</TabsTrigger>
              </TabsList>
              <TabsContent value={filter}>
                <motion.div layout className="grid gap-4 sm:grid-cols-2">
                  <AnimatePresence mode="popLayout">
                    {projects.filter((p) => matches(p, filter)).map((p) => (
                      <motion.article key={p.name} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                        <button type="button" onClick={() => setSelected(p)} className="block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl" aria-label={`Open ${p.name} case study`}>
                          <Card className="group h-full overflow-hidden transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-2xl hover:shadow-emerald-500/10">
                            <div className={`h-1.5 bg-gradient-to-r ${p.accent}`} />
                            <CardHeader>
                              <div className="flex items-start justify-between gap-3">
                                <CardTitle className="text-xl group-hover:text-emerald-300">{p.name}</CardTitle>
                                <Badge variant="secondary">{p.year}</Badge>
                              </div>
                              <p className="text-sm font-medium text-emerald-300">{p.tagline}</p>
                            </CardHeader>
                            <CardContent>
                              <p className="text-muted-foreground">{p.description}</p>
                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {p.stack.map((s) => <Badge key={s} variant="outline">{s}</Badge>)}
                              </div>
                              <p className="mt-5 flex items-center gap-1.5 text-sm font-medium text-emerald-300">View case study <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></p>
                            </CardContent>
                          </Card>
                        </button>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
                {projects.filter((p) => matches(p, filter)).length === 0 && <p className="py-10 text-muted-foreground">No projects in this view yet.</p>}
              </TabsContent>
            </Tabs>
            <Reveal><p className="mt-8 text-sm text-muted-foreground">More experiments on <a className="text-emerald-300 underline-offset-4 hover:underline" href={profile.github} target="_blank" rel="noreferrer">github.com/{profile.githubUser}</a> — 20 public repos and counting.</p></Reveal>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="// 04 — Skills" title="Toolbox" />
          <Reveal className="mt-8">
            <Tabs defaultValue={skillGroups[0].title}>
              <TabsList aria-label="Skill groups">
                {skillGroups.map((g) => <TabsTrigger key={g.title} value={g.title}>{g.title}</TabsTrigger>)}
              </TabsList>
              {skillGroups.map((g) => (
                <TabsContent key={g.title} value={g.title}>
                  <div className="flex flex-wrap gap-2">
                    {g.skills.map((s, i) => (
                      <motion.span key={s} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                        <Badge variant="secondary" className="px-3.5 py-2 text-sm">{s}</Badge>
                      </motion.span>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-border/60 bg-grid">
          <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 text-center sm:px-6">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400">// 05 — Contact</p>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">Let's build something <span className="text-gradient">worth shipping.</span></h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Android, AI integration, or Web3 security — if it's worth building properly, I'm in.</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg"><a href={`mailto:${profile.email}`}><Mail /> {profile.email}</a></Button>
                <Button size="lg" variant="outline" onClick={copyEmail}>{copied ? <Check /> : <Copy />} {copied ? "Copied!" : "Copy email"}</Button>
              </div>
              <div className="mt-6 flex justify-center gap-3">
                <Button asChild variant="ghost"><a href={profile.github} target="_blank" rel="noreferrer"><GithubIcon className="size-4" /> GitHub</a></Button>
                <Button asChild variant="ghost"><a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon className="size-4" /> LinkedIn</a></Button>
                <Button asChild variant="ghost"><a href="/Sanat_Naik_Resume.pdf" download><Download /> CV (PDF)</a></Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-muted-foreground sm:px-6">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
          <p className="font-mono text-xs">Built with React · Tailwind · shadcn · Motion</p>
        </div>
      </footer>

      {/* Project case-study modal */}
      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <div className={`-mx-6 -mt-6 h-1.5 bg-gradient-to-r ${selected.accent}`} />
              <div>
                <DialogTitle className="text-2xl">{selected.name}</DialogTitle>
                <DialogDescription className="mt-1.5 text-emerald-300">{selected.tagline} · {selected.year}</DialogDescription>
              </div>
              <p className="text-muted-foreground">{selected.description}</p>
              <ul className="space-y-2">
                {selected.highlights.map((h) => <li key={h} className="flex gap-2.5 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-emerald-400" />{h}</li>)}
              </ul>
              <div className="flex flex-wrap gap-1.5">{selected.stack.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}</div>
              <div className="flex flex-wrap gap-2 pt-1">
                {selected.repo && <Button asChild><a href={selected.repo} target="_blank" rel="noreferrer"><GithubIcon className="size-4" /> Source</a></Button>}
                {selected.live && <Button asChild variant="secondary"><a href={selected.live} target="_blank" rel="noreferrer"><ExternalLink /> Live demo</a></Button>}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
