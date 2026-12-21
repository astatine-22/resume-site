import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  ArrowUpRight,
  Award,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Printer,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { ProjectArt } from "@/components/ProjectArt";
import { AsteriskMark, CountUp, Magnetic, MaskLine, Reveal, RollingButton } from "@/components/motion-ui";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  certifications,
  disciplines,
  education,
  experience,
  languages,
  profile,
  projects,
  skillGroups,
  type Project,
  type ProjectTone,
} from "@/data/resume";
import { EASE_OUT, SPRING_NAV } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

const YEAR = new Date().getFullYear();
const CV_PATH = "/Sanat_Naik_Resume.pdf";

const NAV = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Work", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

type FilterValue = "all" | "featured" | "android" | "web";

const FILTERS: { value: FilterValue; label: string; test: (project: Project) => boolean }[] = [
  { value: "all", label: "All", test: () => true },
  { value: "featured", label: "Featured", test: (project) => !!project.featured },
  {
    value: "android",
    label: "Android & AI",
    test: (project) => ["Kotlin", "Ollama", "Qwen 2.5 API", "Genkit", "Groq SDK"].some((tool) => project.stack.includes(tool)),
  },
  { value: "web", label: "Live on the web", test: (project) => !!project.live },
];

const HIGHLIGHT_WORDS = new Set(["Android", "Kotlin,", "AI", "Web3"]);
const PIN_QUERY = "(min-width: 1024px) and (min-height: 800px) and (prefers-reduced-motion: no-preference)";

const TONE: Record<
  ProjectTone,
  {
    card: string;
    meta: string;
    body: string;
    muted: string;
    rule: string;
    tag: string;
    primary: string;
    icon: string;
    art: string;
  }
> = {
  ink: {
    card: "border-ink bg-ink text-paper",
    meta: "text-paper/55",
    body: "text-paper/85",
    muted: "text-paper/60",
    rule: "border-paper/15",
    tag: "border-paper/25 text-paper/70",
    primary: "border-paper bg-paper text-ink hover:border-signal hover:bg-signal hover:text-ink",
    icon: "border-paper/30 text-paper hover:border-signal hover:bg-signal hover:text-ink",
    art: "text-paper",
  },
  orange: {
    card: "border-ink bg-signal text-ink",
    meta: "text-ink/65",
    body: "text-ink/85",
    muted: "text-ink/65",
    rule: "border-ink/20",
    tag: "border-ink/35 text-ink",
    primary: "border-ink bg-ink text-paper hover:bg-paper hover:text-ink",
    icon: "border-ink text-ink hover:bg-ink hover:text-paper",
    art: "text-ink",
  },
  cobalt: {
    card: "border-ink bg-cobalt text-paper",
    meta: "text-paper/65",
    body: "text-paper/90",
    muted: "text-paper/65",
    rule: "border-paper/20",
    tag: "border-paper/35 text-paper",
    primary: "border-paper bg-paper text-cobalt hover:border-signal hover:bg-signal hover:text-ink",
    icon: "border-paper/40 text-paper hover:border-signal hover:bg-signal hover:text-ink",
    art: "text-paper",
  },
  paper: {
    card: "border-ink bg-[#F7F4ED] text-ink",
    meta: "text-ink/55",
    body: "text-ink/85",
    muted: "text-ink/60",
    rule: "border-ink/15",
    tag: "border-ink/25 text-ink/70",
    primary: "border-ink bg-ink text-paper hover:border-signal hover:bg-signal hover:text-ink",
    icon: "border-ink text-ink hover:bg-ink hover:text-paper",
    art: "text-ink",
  },
};

function SectionHeader({ index, label, title, sub }: { index: string; label: string; title: ReactNode; sub?: string }) {
  return (
    <div className="flex flex-col gap-6 border-b-2 border-ink pb-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-signal-deep">
          <AsteriskMark className="size-3.5" />
          {index} / {label}
        </p>
        <h2 className="mt-4 font-display text-[clamp(3.4rem,8.2vw,7.6rem)] uppercase leading-[0.82] tracking-[0.005em] text-ink">
          <MaskLine>{title}</MaskLine>
        </h2>
      </div>
      {sub && <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft lg:pb-1 lg:text-right">{sub}</p>}
    </div>
  );
}

function StatementWord({
  word,
  index,
  count,
  progress,
  reduce,
}: {
  word: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const start = count <= 1 ? 0 : (index / (count - 1)) * 0.7;
  const end = Math.min(1, start + 0.24);
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  const y = useTransform(progress, [start, end], ["0.22em", "0em"]);
  const filter = useTransform(progress, [start, end], ["blur(7px)", "blur(0px)"]);
  const highlight = HIGHLIGHT_WORDS.has(word);

  return (
    <motion.span
      className={cn(
        "mr-[0.22em] inline-block",
        highlight && "font-serif text-[1.12em] font-normal italic leading-[0.9] tracking-[-0.03em] text-signal-light",
      )}
      style={reduce ? undefined : { opacity, y, filter }}
    >
      {word}
    </motion.span>
  );
}

function AboutStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const words = useMemo(() => profile.summary.split(" "), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className={cn("relative", reduce ? "" : "h-[210vh] lg:h-[230vh]")}>
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden px-4 pb-6 pt-24 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between border-b border-paper/15 pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
          <span className="flex items-center gap-2 text-signal-light">
            <AsteriskMark className="size-3" />
            01 / About
          </span>
          <span className="hidden sm:inline">{reduce ? "Statement" : "Scroll to read"}</span>
          <span>Sanat Naik — Proof of work</span>
        </div>

        <div className="grid flex-1 grid-cols-12 items-center gap-6 py-8">
          <div className="col-span-1 hidden flex-col items-center gap-3 lg:flex">
            <div className="relative h-36 w-px overflow-hidden bg-paper/20">
              <motion.span style={{ scaleY: reduce ? 1 : scrollYProgress }} className="absolute inset-0 origin-top bg-signal" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/40 [writing-mode:vertical-rl]">
              Statement / {words.length} words
            </span>
          </div>
          <p
            aria-label={profile.summary}
            className="col-span-12 max-w-[1180px] font-sans text-[clamp(1.95rem,4.25vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-paper lg:col-span-11"
          >
            <span aria-hidden="true">
              {words.map((word, i) => (
                <StatementWord key={`${word}-${i}`} word={word} index={i} count={words.length} progress={scrollYProgress} reduce={reduce} />
              ))}
            </span>
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-paper/15 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
          <span>Android × AI × Web3</span>
          <span>Mapusa, Goa / IN</span>
        </div>
      </div>
    </div>
  );
}

const TICKER_ITEMS = ["Build it", "Android", "AI agents", "Web3 security", "Kotlin", "On-chain"];

function TickerRow({
  reverse,
  className,
  x,
  reduce,
}: {
  reverse?: boolean;
  className?: string;
  x: MotionValue<number>;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      className={cn("flex w-max items-center gap-6 whitespace-nowrap px-3 sm:gap-10", className)}
      style={reduce ? undefined : { x }}
    >
      {[0, 1, 2].map((copy) =>
        TICKER_ITEMS.map((item) => (
          <span key={`${copy}-${item}`} className="inline-flex items-center gap-6 sm:gap-10">
            {item}
            <AsteriskMark className={cn("size-5 shrink-0 sm:size-7", reverse ? "text-cobalt-light" : "text-signal")} />
          </span>
        )),
      )}
    </motion.div>
  );
}

function ScrollTicker() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const xLeft = useTransform(scrollY, [0, 4200], [0, -760]);
  const xRight = useTransform(scrollY, [0, 4200], [-760, 0]);

  return (
    <div aria-hidden="true" className="no-print select-none overflow-hidden border-b-2 border-ink bg-ink py-3 text-paper sm:py-4">
      <TickerRow x={xLeft} reduce={reduce} className="font-display text-[clamp(2.6rem,5.4vw,5rem)] uppercase leading-none" />
      <TickerRow x={xRight} reduce={reduce} reverse className="mt-1 font-serif text-[clamp(2.4rem,5vw,4.6rem)] italic leading-none text-signal" />
    </div>
  );
}

function ProjectCard({ project, index, pinned, onOpen }: { project: Project; index: number; pinned: boolean; onOpen: (project: Project) => void }) {
  const tone = TONE[project.tone];
  const wide = project.name === "UNBOUND";

  return (
    <article
      className={cn(
        "group relative flex shrink-0 snap-center flex-col overflow-hidden border-2 p-5 sm:p-6 lg:p-7",
        tone.card,
        wide ? "w-[88vw] sm:w-[500px] xl:w-[540px]" : "w-[86vw] sm:w-[420px]",
        pinned ? "h-[min(620px,calc(100vh-244px))]" : "min-h-[520px]",
      )}
    >
      <div className={cn("flex items-start justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em]", tone.meta)}>
        <span className="flex items-center gap-2">
          <span className={cn("font-semibold", project.tone === "ink" || project.tone === "cobalt" ? "text-signal-light" : "text-ink")}>
            {String(index).padStart(2, "0")}
          </span>
          / {project.discipline}
        </span>
        <span className={cn("shrink-0 border px-2 py-1", tone.tag)}>
          {project.year} — {project.live ? "Live" : "Source"}
        </span>
      </div>

      <div className={cn("relative mt-3 h-[108px] shrink-0 overflow-hidden border-y-2 py-2.5 lg:h-[118px]", tone.rule, tone.art)}>
        <ProjectArt project={project} />
      </div>

      <div className="mt-4 min-h-0 flex-1">
        <h3
          className={cn(
            "font-display uppercase leading-[0.86] tracking-[0.005em]",
            tone.art,
            wide ? "text-[clamp(2.8rem,4vw,4.4rem)]" : "text-[clamp(2.35rem,3.25vw,3.4rem)]",
          )}
        >
          {project.name}
        </h3>
        <p className={cn("mt-2.5 text-[14px] font-medium leading-snug sm:text-[15px]", tone.body)}>{project.tagline}</p>
        <ul className={cn("mt-3.5 space-y-1.5 text-[12.5px] leading-relaxed sm:text-[13px]", tone.muted)}>
          {project.highlights.slice(0, 2).map((highlight, i) => (
            <li key={highlight} className={cn("flex gap-2.5", pinned && i > 0 && "hidden [@media(min-height:840px)]:flex")}>
              <span className={cn("mt-[7px] size-1.5 shrink-0", project.tone === "ink" || project.tone === "cobalt" ? "bg-signal-light" : "bg-ink")} />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={cn("mt-3 flex flex-wrap gap-x-1.5 gap-y-1 border-t pt-3 font-mono text-[9.5px] uppercase tracking-[0.08em] sm:text-[10px]", tone.rule, tone.meta)}>
        {project.stack.slice(0, 5).map((tech, i) => (
          <span key={tech}>
            {i > 0 && <span className="mr-1.5 opacity-40">/</span>}
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Open ${project.name} case file`}
          className={cn(
            "inline-flex h-11 flex-1 items-center justify-between gap-3 border-2 px-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-[color,background-color,border-color,transform] duration-150 active:translate-x-0.5 active:translate-y-0.5 sm:text-[11px]",
            tone.primary,
          )}
        >
          Open case file
          <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
        </button>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} live site`}
            className={cn("grid size-11 shrink-0 place-items-center border-2 transition-colors duration-150", tone.icon)}
          >
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectsSection({ onOpen }: { onOpen: (project: Project) => void }) {
  const pinned = useMediaQuery(PIN_QUERY);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [distance, setDistance] = useState(0);
  const [indexState, setIndexState] = useState<{ filter: FilterValue; index: number }>({ filter: "all", index: 1 });
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const activeFilter = FILTERS.find((f) => f.value === filter) ?? FILTERS[0];
  const visible = useMemo(() => projects.filter(activeFilter.test), [activeFilter]);
  const index = indexState.filter === filter ? indexState.index : 1;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!pinned || visible.length === 0) return;
    const next = Math.min(visible.length, Math.floor(latest * visible.length) + 1);
    setIndexState((previous) => (previous.filter === filter && previous.index === next ? previous : { filter, index: next }));
  });

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned, filter]);

  const filterButtons = (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
      {FILTERS.map((option) => {
        const active = option.value === filter;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => setFilter(option.value)}
            className={cn(
              "relative isolate overflow-hidden border-2 border-ink px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.1em] transition-colors duration-150 sm:text-[11px]",
              active ? "text-paper" : "text-ink hover:bg-signal",
            )}
          >
            {active && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 bg-ink" transition={SPRING_NAV} />}
            <span className="relative z-10">
              {option.label}
              <span className={cn("ml-1.5", active ? "text-paper/55" : "text-ink/45")}>{projects.filter(option.test).length}</span>
            </span>
          </button>
        );
      })}
    </div>
  );

  const header = (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-signal-deep">
          <AsteriskMark className="size-3.5" />
          03 / Selected work
        </p>
        <h2
          className={cn(
            "mt-3 font-display uppercase leading-[0.82] tracking-[0.005em] text-ink",
            pinned ? "text-[clamp(2.8rem,5.2vw,4.8rem)]" : "text-[clamp(3.4rem,8.2vw,7.6rem)]",
          )}
        >
          <MaskLine>Case files</MaskLine>
        </h2>
      </div>
      <div className="flex flex-col gap-3 lg:items-end">
        {!pinned && (
          <p className="max-w-md text-[15px] leading-relaxed text-ink-soft">
            {projects.length} projects built across Android, AI and the web. Open any file for the full write-up.
          </p>
        )}
        {filterButtons}
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
          {pinned ? "Scroll to pan the case files" : visible.length > 1 ? "Swipe / scroll sideways" : "Filtered view"}
        </p>
      </div>
    </div>
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-b-2 border-ink bg-paper"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      {pinned ? (
        <div className="projects-sticky sticky top-0 flex h-screen flex-col overflow-hidden">
          <div className="shrink-0 px-10 pb-4 pt-20">{header}</div>
          <div ref={viewportRef} className="projects-viewport relative flex min-h-0 flex-1 items-center overflow-hidden">
            <motion.div ref={trackRef} style={{ x }} className="projects-track flex w-max items-stretch gap-5 px-10 will-change-transform">
              {visible.map((project) => (
                <ProjectCard key={project.name} project={project} index={projects.indexOf(project) + 1} pinned onOpen={onOpen} />
              ))}
            </motion.div>
          </div>
          <div className="flex shrink-0 items-center gap-5 border-t-2 border-ink px-10 py-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">Scroll</span>
            <div className="relative h-[3px] flex-1 overflow-hidden bg-ink/15">
              <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-0 origin-left bg-signal" />
            </div>
            <span className="font-display text-2xl leading-none text-ink tabular-nums">
              {String(index).padStart(2, "0")} <span className="text-ink/30">/ {String(visible.length).padStart(2, "0")}</span>
            </span>
          </div>
        </div>
      ) : (
        <div className="px-4 pb-5 pt-20 sm:px-6 lg:px-10 lg:pt-28">
          {header}
          <div
            role="region"
            aria-label="Project case files"
            tabIndex={0}
            className="no-scrollbar -mx-4 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:gap-5 sm:px-6 lg:mx-0 lg:px-0"
          >
            {visible.map((project) => (
              <ProjectCard key={project.name} project={project} index={projects.indexOf(project) + 1} pinned={false} onOpen={onOpen} />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t-2 border-ink pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">Swipe or scroll sideways</span>
            <span className="font-display text-2xl leading-none text-ink">{String(visible.length).padStart(2, "0")} files</span>
          </div>
        </div>
      )}
    </section>
  );
}

function AnimatedCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" className="size-4" aria-hidden="true">
      <motion.path d="M4 12.5l5 5L20 6.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, ease: EASE_OUT }} />
    </svg>
  );
}

export default function App() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenuRef = useRef<HTMLButtonElement>(null);

  const heroRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 130, damping: 22, mass: 0.4 });
  const smoothY = useSpring(my, { stiffness: 130, damping: 22, mass: 0.4 });
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const portraitRotate = useTransform(smoothX, [-0.5, 0.5], [-0.9, 0.9]);
  const dotsX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const dotsY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const tagX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  function handleHeroMove(event: ReactPointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function resetHero() {
    mx.set(0);
    my.set(0);
  }

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (current > previous && current > 180 && !menuOpen) {
      setHidden((wasHidden) => (wasHidden ? wasHidden : true));
    } else {
      setHidden((wasHidden) => (wasHidden ? false : wasHidden));
    }
  });

  useEffect(() => {
    const sections = NAV.map(([, href]) => document.querySelector<HTMLElement>(href)).filter((el): el is HTMLElement => el !== null);
    const updateActive = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        setActive("#contact");
        return;
      }
      const marker = window.scrollY + window.innerHeight * 0.4;
      let current = "";
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = `#${section.id}`;
      }
      setActive((previous) => (previous === current ? previous : current));
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeMenuRef.current?.focus(), 80);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = profile.email;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        if (!ok) return;
      } catch {
        return;
      }
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  function closeMobileMenu() {
    setMenuOpen(false);
  }

  const activeCase = selected;
  const caseIndex = activeCase ? projects.indexOf(activeCase) + 1 : 0;

  return (
    <div id="top" className="relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:border-2 focus:border-ink focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.12em] focus:text-ink"
      >
        Skip to content
      </a>

      <motion.div
        style={{ scaleX: reduce ? scrollYProgress : progress }}
        className="no-print fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-signal"
      />

      <motion.header
        initial={false}
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className="no-print fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <a href="#top" className="group flex shrink-0 items-center gap-3">
            <span className="grid size-9 place-items-center bg-ink font-display text-xl leading-none text-paper transition-colors duration-200 group-hover:bg-signal group-hover:text-ink">
              S
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[21px] uppercase leading-none tracking-[0.02em] text-ink">Sanat Naik</span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">Proof of work / 2026</span>
            </span>
          </a>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {NAV.map(([label, href], i) => {
              const isActive = active === href;
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-[13px] font-medium transition-colors duration-150 xl:px-4",
                    isActive ? "text-ink" : "text-ink-soft hover:text-ink",
                  )}
                >
                  <span className="mr-1.5 font-mono text-[9px] text-ink/40">0{i + 1}</span>
                  {label}
                  {isActive && (
                    <motion.span layoutId="nav-marker" className="absolute inset-x-2 -bottom-[13px] h-[3px] bg-signal" transition={SPRING_NAV} />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="GitHub profile">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GithubIcon className="size-4" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="LinkedIn profile">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon className="size-4" />
              </a>
            </Button>
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <a href={CV_PATH} download>
                <Download /> CV
              </a>
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              className="grid size-10 place-items-center border-2 border-ink bg-paper text-ink transition-colors duration-150 hover:bg-ink hover:text-paper lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5" /> : <span className="flex flex-col gap-1.5"><span className="block h-0.5 w-5 bg-current" /><span className="block h-0.5 w-5 bg-current" /></span>}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="no-print fixed inset-0 z-[70] flex flex-col bg-ink text-paper lg:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-paper/15 px-4 sm:px-6">
              <span className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center bg-signal font-display text-xl leading-none text-ink">S</span>
                <span className="font-display text-xl uppercase leading-none">Sanat Naik</span>
              </span>
              <button
                ref={closeMenuRef}
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  menuButtonRef.current?.focus();
                }}
                className="grid size-10 place-items-center border-2 border-paper/40 text-paper transition-colors duration-150 hover:border-signal hover:bg-signal hover:text-ink"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-4 py-4 sm:px-6">
              {NAV.map(([label, href], i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: EASE_OUT }}
                  className="group flex items-baseline justify-between border-b border-paper/15 py-3.5 font-display text-[clamp(2.5rem,10vw,4.8rem)] uppercase leading-[0.9] text-paper transition-colors duration-150 hover:text-signal-light"
                >
                  <span>
                    <span className="mr-3 font-mono text-[10px] tracking-[0.14em] text-paper/40">0{i + 1}</span>
                    {label}
                  </span>
                  <ArrowUpRight className="size-6 shrink-0 text-signal-light transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.a>
              ))}
            </nav>

            <div className="shrink-0 border-t border-paper/15 px-4 py-5 sm:px-6">
              <div className="flex flex-wrap gap-2.5">
                <Button asChild variant="secondary" className="flex-1">
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="size-4" /> Email me
                  </a>
                </Button>
                <Button asChild variant="outline" className="flex-1 border-paper text-paper hover:bg-paper hover:text-ink">
                  <a href={CV_PATH} download>
                    <Download /> Download CV
                  </a>
                </Button>
              </div>
              <div className="mt-4 flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/55">
                <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-paper">
                  GitHub ↗
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-paper">
                  LinkedIn ↗
                </a>
                <span className="ml-auto normal-case tracking-[0.06em] text-paper/35">{profile.location}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main" className="pt-16">
        {/* HERO */}
        <section
          ref={heroRef}
          onPointerMove={handleHeroMove}
          onPointerLeave={resetHero}
          className="relative overflow-hidden border-b-2 border-ink bg-paper"
        >
          <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1440px] flex-col px-4 sm:px-6 lg:px-10">
            <div className="grid flex-1 grid-cols-1 gap-8 pb-6 pt-5 lg:grid-cols-12 lg:gap-6 lg:pb-6 lg:pt-6">
              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft sm:text-[11px]"
                  >
                    <span className="inline-flex items-center gap-2 bg-signal px-2.5 py-1 font-medium text-ink">
                      <span className="size-1.5 bg-ink" aria-hidden="true" />
                      Open to work
                    </span>
                    <span>Mapusa, Goa, India</span>
                    <span className="text-ink/30" aria-hidden="true">
                      /
                    </span>
                    <span>15.49°N, 73.81°E</span>
                    <span className="hidden text-ink/30 sm:inline" aria-hidden="true">
                      /
                    </span>
                    <span className="hidden sm:inline">Portfolio — Vol. 02</span>
                  </motion.div>

                  <h1 className="mt-4 font-display text-[clamp(5.2rem,17.5vw,15.5rem)] uppercase leading-[0.8] tracking-[0.005em] text-ink lg:mt-5 lg:text-[clamp(7rem,15.5vw,14.75rem)]">
                    <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                      <motion.span
                        className="block"
                        initial={reduce ? false : { y: "112%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.05 }}
                      >
                        Sanat
                      </motion.span>
                    </span>
                    <span className="block overflow-hidden pb-[0.05em] -mb-[0.05em]">
                      <motion.span
                        className="flex items-end gap-[0.06em] pl-[8vw] sm:pl-[12vw] lg:pl-[9vw]"
                        initial={reduce ? false : { y: "112%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.14 }}
                      >
                        Naik
                        <motion.span
                          className="mb-[0.075em] inline-grid size-[0.23em] shrink-0 place-items-center bg-signal text-ink"
                          initial={reduce ? false : { rotate: -90, scale: 0.4, opacity: 0 }}
                          animate={{ rotate: 0, scale: 1, opacity: 1 }}
                          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.62 }}
                        >
                          <AsteriskMark className="size-[68%]" />
                        </motion.span>
                      </motion.span>
                    </span>
                  </h1>
                </div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.3 }}
                  className="mt-7 grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end lg:mt-5"
                >
                  <div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-signal-deep sm:text-[11px]">
                      {profile.roles.join(" / ")}
                    </p>
                    <p className="mt-3 max-w-[33rem] text-[17px] leading-[1.5] text-ink-soft sm:text-lg">{profile.heroNote}</p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 sm:flex-col sm:items-stretch">
                    <RollingButton href="#projects">See the work</RollingButton>
                    <a
                      href={CV_PATH}
                      download
                      className="inline-flex h-14 items-center justify-center gap-2.5 border-2 border-ink px-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
                    >
                      <Download className="size-4" aria-hidden="true" /> Download CV
                    </a>
                  </div>
                </motion.div>
              </div>

              <div className="relative lg:col-span-4 lg:flex lg:items-center">
                <motion.figure
                  initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.2 }}
                  style={reduce ? undefined : { y: portraitY, rotate: portraitRotate }}
                  className="relative mx-auto h-[420px] w-full max-w-[420px] overflow-hidden border-2 border-ink bg-signal sm:h-[480px] lg:mx-0 lg:h-full lg:max-h-[680px] lg:min-h-[520px] lg:max-w-none"
                >
                  <motion.div
                    aria-hidden="true"
                    style={reduce ? undefined : { x: dotsX, y: dotsY }}
                    className="halftone absolute -inset-8 text-ink/45"
                  />
                  <img
                    src={profile.avatar}
                    alt="Sanat Naik"
                    width={640}
                    height={640}
                    fetchPriority="high"
                    className="absolute bottom-0 left-1/2 z-10 w-[108%] max-w-none -translate-x-1/2 object-contain grayscale contrast-[1.05] brightness-[1.18] mix-blend-multiply"
                  />
                  <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between border-b-2 border-ink bg-ink px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper">
                    <span>Fig. 01 — Operator</span>
                    <span>S/N 2026</span>
                  </div>
                  <motion.span
                    style={reduce ? undefined : { x: tagX }}
                    className="absolute right-4 top-16 z-20 -rotate-3 border-2 border-ink bg-paper px-2.5 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-ink"
                  >
                    Android × AI × Web3
                  </motion.span>
                  <div className="absolute bottom-4 left-4 z-20 border-2 border-ink bg-ink px-3 py-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-paper">
                    Mapusa, Goa
                    <br />
                    <span className="text-paper/55">15.49°N / 73.81°E</span>
                  </div>
                  <span className="absolute bottom-4 right-4 z-20 font-display text-6xl leading-none text-paper/80" aria-hidden="true">
                    *
                  </span>
                </motion.figure>
              </div>
            </div>

            <dl className="grid shrink-0 grid-cols-2 border-t-2 border-ink sm:grid-cols-4">
              {profile.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={cn(
                    "flex flex-col-reverse py-4 pl-0 pr-3 sm:py-5 sm:pr-5 lg:pl-7",
                    i % 2 === 1 && "border-l-2 border-ink pl-4 sm:pl-5 lg:pl-7",
                    i >= 2 && "border-t-2 border-ink sm:border-t-0",
                    i > 0 && "sm:border-l-2 sm:border-ink",
                    i === 0 && "sm:border-l-0 sm:pl-0",
                  )}
                >
                  <dt className="mt-1.5 font-mono text-[10px] uppercase leading-4 tracking-[0.12em] text-ink-soft">{stat.label}</dt>
                  <dd className="font-display text-[clamp(2.5rem,4.3vw,4rem)] leading-[0.8] tracking-[0.01em] text-ink">
                    <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <ScrollTicker />

        {/* ABOUT */}
        <section id="about" className="scroll-mt-20 bg-ink text-paper">
          <AboutStatement />
          <div className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-10 lg:pb-28">
            <div className="grid border-t border-paper/20 lg:grid-cols-3">
              {disciplines.map((discipline, i) => (
                <Reveal
                  key={discipline.title}
                  delay={i * 0.08}
                  className={cn(
                    "group relative border-b border-paper/20 p-6 transition-colors duration-200 hover:bg-paper/[0.04] lg:border-b-0 lg:p-8",
                    i > 0 && "lg:border-l lg:border-paper/20",
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
                    <span className="text-signal-light">0{i + 1} / 03</span>
                    <AsteriskMark className="size-4 text-paper/25 transition-colors duration-200 group-hover:text-signal-light" />
                  </div>
                  <h3 className="mt-8 font-display text-[clamp(2rem,2.6vw,2.7rem)] uppercase leading-[0.9] text-paper">{discipline.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-paper/70">{discipline.text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
              <span className="text-paper/35">Languages</span>
              {languages.map((language, i) => (
                <span key={language} className="inline-flex items-center gap-4">
                  {i > 0 && <span className="size-1 bg-signal" aria-hidden="true" />}
                  {language}
                </span>
              ))}
            </Reveal>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="scroll-mt-20 border-b-2 border-ink bg-paper">
          <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <SectionHeader
              index="02"
              label="Experience"
              title={
                <>
                  On the <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-signal-deep">record</span>
                </>
              }
              sub="Security investigation, documentation and mentoring — inside a live Web3 audit team."
            />

            <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                {experience.map((job) => {
                  const [orgFirst, ...orgRest] = job.org.split(" ");
                  return (
                    <Reveal key={job.role}>
                      <article className="relative overflow-hidden border-2 border-ink bg-ink p-6 text-paper sm:p-8 lg:p-10">
                        <span aria-hidden="true" className="pointer-events-none absolute -right-5 -top-10 select-none font-display text-[13rem] leading-none text-paper/[0.05]">
                          24
                        </span>
                        <div className="relative">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.13em]">
                            <span className="text-signal-light">{job.role}</span>
                            <span className="text-paper/50">{job.period}</span>
                          </div>
                          <h3 className="mt-7 font-display text-[clamp(3.6rem,6.6vw,6.4rem)] uppercase leading-[0.82] text-paper">
                            {orgFirst}
                            <span className="mt-1 block font-serif text-[0.42em] font-normal normal-case italic leading-none tracking-[-0.02em] text-paper/55">
                              {orgRest.join(" ")}
                            </span>
                          </h3>
                          <ul className="mt-8 border-t border-paper/15">
                            {job.points.map((point, i) => (
                              <li key={point} className="grid grid-cols-[30px_1fr] gap-3 border-b border-paper/10 py-3.5 last:border-b-0">
                                <span className="pt-0.5 font-mono text-[10px] text-signal-light">0{i + 1}</span>
                                <span className="text-[15px] leading-relaxed text-paper/80">{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>

              <div className="grid content-start gap-9 lg:col-span-5">
                <Reveal delay={0.08}>
                  <h3 className="flex items-center justify-between border-b-2 border-ink pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                    <span className="flex items-center gap-2">
                      <GraduationCap className="size-4" aria-hidden="true" /> Education
                    </span>
                    <span className="text-ink/40">02 records</span>
                  </h3>
                  <div>
                    {education.map((item, i) => (
                      <div key={item.degree} className="grid grid-cols-[34px_1fr] gap-3 border-b border-ink/15 py-5">
                        <span className="pt-1.5 font-mono text-[10px] text-ink/40">0{i + 1}</span>
                        <div>
                          <p className="text-[17px] font-semibold leading-snug text-ink">{item.degree}</p>
                          <p className="mt-1 text-sm font-medium leading-relaxed text-signal-deep">{item.school}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.16}>
                  <h3 className="flex items-center justify-between border-b-2 border-ink pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                    <span className="flex items-center gap-2">
                      <Award className="size-4" aria-hidden="true" /> Certifications
                    </span>
                    <span className="text-ink/40">03 records</span>
                  </h3>
                  <div>
                    {certifications.map((item, i) => (
                      <div key={item.name} className="grid grid-cols-[34px_1fr] gap-3 border-b border-ink/15 py-4">
                        <span className="pt-1 font-mono text-[10px] text-ink/40">0{i + 1}</span>
                        <div>
                          <p className="text-[16px] font-semibold leading-snug text-ink">{item.name}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{item.issuer}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <ProjectsSection onOpen={setSelected} />

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-20 border-b-2 border-ink bg-paper">
          <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <SectionHeader
              index="04"
              label="Skills"
              title={
                <>
                  The <span className="font-serif font-normal normal-case italic tracking-[-0.03em] text-signal-deep">toolkit</span>
                </>
              }
              sub="Five groups, one working stack — from Kotlin on device to agent loops and on-chain analysis."
            />
            <div>
              {skillGroups.map((group, i) => (
                <Reveal key={group.title} delay={i * 0.04}>
                  <div className="group grid gap-3 border-b border-ink/20 py-6 transition-colors duration-200 lg:grid-cols-[70px_minmax(220px,300px)_1fr] lg:items-baseline lg:gap-8 lg:py-7">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40">0{i + 1}</span>
                    <h3 className="font-display text-[clamp(1.9rem,2.6vw,2.7rem)] uppercase leading-none text-ink transition-colors duration-200 group-hover:text-signal-deep">
                      {group.title}
                    </h3>
                    <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                      {group.skills.map((skill) => (
                        <li key={skill} className="inline-flex items-center gap-2.5 text-[15px] font-medium leading-snug text-ink-soft">
                          <span className="size-1.5 shrink-0 bg-signal" aria-hidden="true" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-20 overflow-hidden bg-signal text-ink">
          <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-16 sm:px-6 lg:px-10 lg:pb-20 lg:pt-24">
            <Reveal>
              <div className="flex items-center justify-between gap-4 border-b-2 border-ink pb-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] sm:text-[11px]">
                <span className="flex items-center gap-2">
                  <AsteriskMark className="size-3.5" /> 05 / Contact
                </span>
                <span>Mapusa, Goa — IST (UTC+05:30)</span>
              </div>
              <h2
                aria-label="Let's build something worth using."
                className="mt-7 font-display text-[clamp(2.55rem,11.2vw,10.5rem)] uppercase leading-[0.92] tracking-[0.005em] text-ink"
              >
                <span aria-hidden="true" className="block">
                  <MaskLine>Let's build</MaskLine>
                  <MaskLine delay={0.08} className="pb-[0.24em] -mb-[0.08em]">
                    <span className="font-serif font-normal normal-case italic tracking-[-0.04em]">something</span>
                  </MaskLine>
                  <MaskLine delay={0.16}>worth using.</MaskLine>
                </span>
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-8 border-t-2 border-ink pt-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <p className="max-w-xl text-[17px] leading-relaxed text-ink/80 sm:text-lg">
                  Android, AI integration, or Web3 security — if it's worth building properly, I'm in.
                </p>
                <Magnetic className="mt-7">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex h-16 items-center gap-3 border-2 border-ink bg-ink px-4 text-paper transition-colors duration-200 hover:bg-paper hover:text-ink sm:gap-5 sm:px-7"
                  >
                    <Mail className="hidden size-5 sm:block" aria-hidden="true" />
                    <span className="font-display text-[clamp(1.3rem,3.2vw,2.25rem)] normal-case leading-none tracking-[0.01em]">{profile.email}</span>
                    <span className="grid size-9 shrink-0 place-items-center border-2 border-current">
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </a>
                </Magnetic>
              </div>
              <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-11 items-center justify-center gap-2 border-2 border-ink px-4 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
                >
                  <span aria-live="polite" className="inline-flex items-center gap-2">
                    {copied ? (
                      <>
                        <AnimatedCheck /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" aria-hidden="true" /> Copy email
                      </>
                    )}
                  </span>
                </button>
                <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] lg:justify-end">
                  <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                    <GithubIcon className="size-4" /> GitHub <ArrowUpRight className="size-3.5" />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                    <LinkedinIcon className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5" />
                  </a>
                  <a href={CV_PATH} download className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                    <Download className="size-4" /> CV (PDF)
                  </a>
                </div>
              </div>
            </div>
          </div>

          <footer className="border-t-2 border-ink bg-ink text-paper">
            <div className="overflow-hidden px-4 pb-1 pt-7 sm:px-6 lg:px-10">
              <Reveal y={30}>
                <p className="whitespace-nowrap font-display text-[clamp(2.9rem,13.2vw,12.5rem)] uppercase leading-[0.82] tracking-[0.008em] text-paper">
                  Sanat Naik<span className="text-signal">.</span>
                </p>
              </Reveal>
            </div>
            <div className="mx-auto flex max-w-[1440px] flex-col gap-3 border-t border-paper/15 px-4 py-5 font-mono text-[10px] uppercase tracking-[0.13em] text-paper/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
              <p>© {YEAR} Sanat Sanjiv Naik · Built with React, Motion & Tailwind</p>
              <div className="flex items-center gap-5">
                <button type="button" onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-paper">
                  <Printer className="size-3.5" aria-hidden="true" /> Print
                </button>
                <a href="#top" className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-paper">
                  Back to top <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </footer>
        </section>
      </main>

      {/* CASE FILE SHEET */}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          {activeCase && (
            <>
              <div className="relative border-b-2 border-ink bg-ink px-6 pb-8 pt-7 text-paper sm:px-10 sm:pb-10 sm:pt-9">
                <p className="flex flex-wrap items-center gap-2 pr-14 font-mono text-[10px] uppercase tracking-[0.14em] text-signal-light sm:text-[11px]">
                  Case file {String(caseIndex).padStart(2, "0")} / {activeCase.discipline} / {activeCase.year}
                </p>
                <DialogTitle className="mt-6 pr-10 font-display text-[clamp(2.9rem,6.6vw,5.8rem)] font-normal uppercase leading-[0.82] tracking-[0.005em] text-paper">
                  {activeCase.name}
                </DialogTitle>
                <DialogDescription className="mt-4 max-w-xl font-serif text-[clamp(1.35rem,2.4vw,1.9rem)] italic leading-[1.15] text-paper/75">
                  {activeCase.tagline}
                </DialogDescription>
              </div>

              <div className="px-6 py-8 sm:px-10 sm:py-10">
                <p className="text-[17px] leading-relaxed text-ink-soft">{activeCase.description}</p>

                <h3 className="mt-9 flex items-center justify-between border-b-2 border-ink pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                  <span className="flex items-center gap-2">
                    <AsteriskMark className="size-3.5 text-signal-deep" /> Highlights
                  </span>
                  <span className="text-ink/40">{String(activeCase.highlights.length).padStart(2, "0")} items</span>
                </h3>
                <ul>
                  {activeCase.highlights.map((highlight, i) => (
                    <li key={highlight} className="grid grid-cols-[32px_1fr] gap-3 border-b border-ink/15 py-4 text-[15px] leading-relaxed text-ink-soft">
                      <span className="pt-0.5 font-mono text-[10px] text-signal-deep">0{i + 1}</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-9 flex items-center gap-2 border-b-2 border-ink pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                  <AsteriskMark className="size-3.5 text-signal-deep" /> Stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeCase.stack.map((tech) => (
                    <span key={tech} className="border border-ink/25 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-3 border-t-2 border-ink pt-6">
                  {activeCase.repo && (
                    <a
                      href={activeCase.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2.5 border-2 border-ink bg-ink px-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper transition-colors duration-150 hover:border-signal hover:bg-signal hover:text-ink"
                    >
                      <GithubIcon className="size-4" /> Source
                    </a>
                  )}
                  {activeCase.live && (
                    <a
                      href={activeCase.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2.5 border-2 border-ink px-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
                    >
                      <ExternalLink className="size-4" /> Live site
                    </a>
                  )}
                  {activeCase.links?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2.5 border-2 border-ink/30 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-soft transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      <GithubIcon className="size-4" /> {link.label}
                    </a>
                  ))}
                </div>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">End of file — {activeCase.year}</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
