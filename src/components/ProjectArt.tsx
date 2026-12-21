import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";
import { agentTrace, type Project, type ProjectTone } from "@/data/resume";

const accentByTone: Record<ProjectTone, string> = {
  ink: "text-signal-light",
  orange: "text-ink",
  cobalt: "text-paper",
  paper: "text-signal-deep",
};

const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const child: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

const viewport = { once: true, amount: 0.45 } as const;

function TraceArt() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="flex h-full flex-col justify-center gap-1.5 font-mono text-[10px] leading-none sm:text-[11px]">
      {agentTrace.slice(0, 4).map((step) => (
        <motion.div key={step.label + step.text} variants={child} className="flex items-center gap-3">
          <span className="w-12 shrink-0 text-signal-light/80 uppercase tracking-[0.12em]">{step.label}</span>
          <span className="truncate text-paper/80">{step.text}</span>
        </motion.div>
      ))}
      <motion.div variants={child} className="mt-0.5 flex items-center gap-3">
        <span className="w-12 shrink-0 text-signal-light/80 uppercase tracking-[0.12em]">loop</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 bg-paper/50" />
          <span className="h-1.5 w-1.5 bg-paper/50" />
          <span className="h-1.5 w-1.5 bg-signal" />
          <span className="ml-1 text-paper/45">reason → act → observe</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

const CANDLES = [
  { x: 24, o: 58, c: 44, h: 36, l: 64 },
  { x: 54, o: 44, c: 52, h: 38, l: 58 },
  { x: 84, o: 52, c: 38, h: 30, l: 58 },
  { x: 114, o: 38, c: 46, h: 32, l: 52 },
  { x: 144, o: 46, c: 34, h: 26, l: 50 },
  { x: 174, o: 34, c: 40, h: 28, l: 46 },
  { x: 204, o: 40, c: 28, h: 20, l: 44 },
  { x: 234, o: 28, c: 38, h: 22, l: 46 },
  { x: 264, o: 38, c: 30, h: 22, l: 44 },
  { x: 294, o: 30, c: 18, h: 10, l: 36 },
  { x: 324, o: 18, c: 26, h: 12, l: 34 },
  { x: 354, o: 26, c: 14, h: 8, l: 32 },
];

function CandlesArt({ accent }: { accent: string }) {
  return (
    <div className="relative h-full w-full">
      <div className="absolute right-0 top-0 z-10 flex gap-2 font-mono text-[9px] uppercase tracking-[0.12em] opacity-60">
        <span>IN</span>
        <span>/</span>
        <span>US</span>
        <span>/</span>
        <span>CRYPTO</span>
      </div>
      <svg viewBox="0 0 390 76" preserveAspectRatio="none" className="h-full w-full overflow-visible" aria-hidden="true">
        {[14, 38, 62].map((y) => (
          <line key={y} x1="0" x2="390" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
        {CANDLES.map((c) => {
          const top = Math.min(c.o, c.c);
          const height = Math.max(3, Math.abs(c.c - c.o));
          return (
            <g key={c.x} className="text-current opacity-45">
              <line x1={c.x} x2={c.x} y1={c.h} y2={c.l} stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <rect x={c.x - 5} y={top} width="10" height={height} fill="currentColor" />
            </g>
          );
        })}
        <motion.path
          d="M24 58 L84 44 L144 38 L204 32 L264 34 L354 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
          className={accent}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewport}
          transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.25 }}
        />
      </svg>
    </div>
  );
}

function ChatArt() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="flex h-full flex-col justify-center gap-2 font-mono text-[10px] leading-none sm:text-[11px]">
      <motion.div variants={child} className="max-w-[82%] self-start border-2 border-ink/35 px-3 py-2 text-ink/80">
        you: draft a reply for this thread
      </motion.div>
      <motion.div variants={child} className="max-w-[88%] self-end bg-ink px-3 py-2 text-paper">
        assistant: on it — checking Qwen 2.5
      </motion.div>
      <motion.div variants={child} className="self-end pt-0.5 text-[9px] uppercase tracking-[0.12em] text-ink/50">
        Qwen 2.5 API · Kotlin client
      </motion.div>
    </motion.div>
  );
}

function QuizArt({ accent }: { accent: string }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="flex h-full items-center gap-4">
      <motion.div variants={child} className="shrink-0">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/60">6 × 8 = ?</p>
        <p className={cn("mt-1 font-display text-6xl leading-none", accent)}>00:30</p>
      </motion.div>
      <div className="grid min-w-0 flex-1 grid-cols-2 gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] sm:text-[11px]">
        {["A · 36", "B · 48", "C · 52", "D · 64"].map((option, i) => (
          <motion.div
            key={option}
            variants={child}
            className={cn(
              "border-2 px-2.5 py-2",
              i === 3 ? "border-paper bg-paper text-cobalt" : "border-paper/35 text-paper/75",
            )}
          >
            {option}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

const BARCODE = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3, 1, 2];

function ParcelArt({ accent }: { accent: string }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="flex h-full items-center gap-4">
      <motion.div variants={child} className="flex h-full min-w-0 flex-1 flex-col justify-center border-2 border-dashed border-current/40 px-3 py-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-55">SampleSetu / courier manifest</span>
        <span className="whitespace-nowrap font-display text-[clamp(1.55rem,2.45vw,2.2rem)] leading-none">
          SS—0417 <span className={accent}>→</span> GOA
        </span>
        <div className="mt-2 flex h-4 items-stretch gap-[2px]" aria-hidden="true">
          {BARCODE.map((width, i) => (
            <span key={i} className="bg-current opacity-80" style={{ width }} />
          ))}
        </div>
      </motion.div>
      <motion.div variants={child} className="flex shrink-0 flex-col items-end gap-2 font-mono text-[9px] uppercase tracking-[0.12em]">
        <span className={cn("border-2 border-current px-2 py-1.5", accent)}>In transit</span>
        <span className="text-right opacity-55">Vite · Node · PG</span>
      </motion.div>
    </motion.div>
  );
}

function WaveArt() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="flex h-full items-stretch gap-2">
      {[0, 1, 2, 3, 4, 5].map((frame) => (
        <motion.div key={frame} variants={child} className="relative min-w-0 flex-1 overflow-hidden border border-paper/25">
          <span className="absolute left-1.5 top-1.5 font-mono text-[8px] text-paper/45">0{frame + 1}</span>
          <span className="absolute inset-x-0 bottom-3 h-px bg-paper/20" />
          <span
            className={cn("absolute size-5 -translate-x-1/2", frame === 2 ? "bg-signal" : "bg-paper/75")}
            style={{ left: `${22 + Math.abs(2 - frame) * 17}%`, bottom: `${10 + Math.abs(2 - frame) * 13}px` }}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

function ChartArt({ accent }: { accent: string }) {
  return (
    <div className="relative h-full w-full">
      <div className="absolute right-0 top-0 z-10 font-mono text-[9px] uppercase tracking-[0.14em] opacity-60">webhook → node → action</div>
      <svg viewBox="0 0 390 76" preserveAspectRatio="none" className="h-full w-full overflow-visible" aria-hidden="true">
        {[12, 32, 52, 72].map((y) => (
          <line key={y} x1="0" x2="390" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
        {[48, 120, 190, 260, 330].map((x) => (
          <line key={x} x1={x} x2={x} y1="0" y2="76" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
        <motion.path
          d="M8 64 L70 57 L112 61 L156 42 L198 48 L238 27 L282 34 L326 15 L382 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
          className={accent}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewport}
          transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.2 }}
        />
        <motion.rect
          x="320"
          y="9"
          width="12"
          height="12"
          fill="currentColor"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={viewport}
          transition={{ duration: 0.4, ease: EASE_OUT, delay: 1.15 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      </svg>
    </div>
  );
}

const SPINES = [
  { label: "Py", height: 72, className: "bg-paper text-cobalt" },
  { label: "JS", height: 58, className: "bg-ink text-paper" },
  { label: "TS", height: 84, className: "bg-paper text-cobalt" },
  { label: "C++", height: 48, className: "bg-ink text-paper" },
  { label: "Go", height: 64, className: "bg-signal text-ink" },
  { label: "Rs", height: 74, className: "bg-ink text-paper" },
  { label: "PHP", height: 52, className: "bg-paper text-cobalt" },
  { label: "Rb", height: 60, className: "bg-ink text-paper" },
];

function ShelfArt() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="relative flex h-full items-end gap-1.5 pb-1 pl-0.5">
      {SPINES.map((spine) => (
        <motion.div
          key={spine.label}
          variants={child}
          className={cn(
            "flex w-[26px] shrink-0 items-start justify-center border-2 border-ink/20 pt-1.5 font-mono text-[8px] font-bold uppercase leading-none sm:w-[30px] sm:text-[9px]",
            spine.className,
          )}
          style={{ height: `${spine.height}%` }}
        >
          <span className="rotate-180 tracking-[0.08em] [writing-mode:vertical-rl]">{spine.label}</span>
        </motion.div>
      ))}
      <span className="absolute inset-x-0 bottom-0 h-1 bg-paper" aria-hidden="true" />
      <motion.div variants={child} className="ml-auto hidden size-[70px] shrink-0 items-center justify-center rounded-full border-2 border-paper bg-ink sm:flex">
        <span className="grid size-[26px] place-items-center rounded-full bg-signal font-mono text-[7px] font-bold text-ink">CM</span>
      </motion.div>
    </motion.div>
  );
}

const PARK_CELLS = ["", "P", "", "×", "", "", "×", "", "→", ""];

function ParkingArt() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="flex h-full items-center gap-4">
      <div className="grid h-full w-[57%] grid-cols-5 grid-rows-2 gap-1 border-2 border-ink/70 bg-paper/40 p-1.5">
        {PARK_CELLS.map((cell, i) => (
          <motion.span
            key={i}
            variants={child}
            className={cn(
              "grid place-items-center border border-ink/35 font-mono text-[8px] font-bold leading-none",
              cell === "P" && "border-ink bg-ink text-paper",
              cell === "×" && "border-ink/60 bg-ink/75 text-paper/70",
              cell === "→" && "border-ink bg-signal text-ink",
            )}
          >
            {cell}
          </motion.span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
        <div className="flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.1em]">
          <span className="opacity-60">Live map</span>
          <span className="font-bold">P</span>
        </div>
        <div className="relative h-2 w-full border-2 border-ink/60">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 0.62 }}
            viewport={viewport}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}
            className="absolute inset-y-0 left-0 w-full origin-left bg-ink"
          />
        </div>
        <div className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] opacity-65">find · book · forecast</div>
      </div>
    </motion.div>
  );
}

function RouteArt() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="flex h-full items-center gap-4">
      <svg viewBox="0 0 250 84" preserveAspectRatio="xMidYMid meet" className="h-full w-[62%] overflow-visible" aria-hidden="true">
        <path d="M14 64 C 58 16, 92 78, 134 42 S 196 14, 232 30" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="5 5" />
        <motion.path
          d="M14 64 C 58 16, 92 78, 134 42 S 196 14, 232 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="square"
          className="text-signal-deep"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewport}
          transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.1 }}
        />
        <motion.rect
          x="7"
          y="55"
          width="14"
          height="14"
          fill="currentColor"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={viewport}
          transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.3 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        <motion.rect
          x="224"
          y="22"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-cobalt"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={viewport}
          transition={{ duration: 0.4, ease: EASE_OUT, delay: 1 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      </svg>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center bg-ink font-mono text-[8px] font-bold uppercase text-paper">You</span>
          <span className="h-px flex-1 border-t-2 border-dashed border-ink/35" />
          <span className="grid size-6 place-items-center border-2 border-cobalt font-mono text-[8px] font-bold uppercase text-cobalt">Bud</span>
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.1em] opacity-65">match · plan · split</p>
        <p className="font-mono text-[9px] uppercase tracking-[0.1em] opacity-45">AI travel companion</p>
      </div>
    </motion.div>
  );
}

const STUDY_CARDS = [
  { q: "Q1", label: "Test plans", active: false },
  { q: "Q2", label: "Jira + bugs", active: true },
  { q: "Q3", label: "JMeter", active: false },
];

function StudyArt() {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={parent} className="flex h-full items-center gap-4">
      <div className="flex h-full shrink-0 items-stretch gap-1.5">
        {STUDY_CARDS.map((card) => (
          <motion.div
            key={card.q}
            variants={child}
            className={cn(
              "flex h-full w-[64px] flex-col justify-between border-2 p-2 font-mono sm:w-[86px]",
              card.active ? "border-signal bg-signal text-ink" : "border-paper/30 text-paper",
            )}
          >
            <span className="text-[11px] font-bold leading-none">{card.q}</span>
            <span className={cn("text-[8px] uppercase leading-tight tracking-[0.06em]", card.active ? "text-ink/75" : "text-paper/55")}>{card.label}</span>
          </motion.div>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-paper/55">
        <span>SQA · study ref</span>
        <span className="block h-1 w-full overflow-hidden bg-paper/15">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewport}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.2 }}
            className="block h-full w-full origin-left bg-signal"
          />
        </span>
        <span>8 modules</span>
      </div>
    </motion.div>
  );
}

export function ProjectArt({ project }: { project: Project }) {
  const accent = accentByTone[project.tone];

  return (
    <div aria-hidden="true" className="h-full w-full">
      {project.art === "trace" && <TraceArt />}
      {project.art === "candles" && <CandlesArt accent={accent} />}
      {project.art === "chat" && <ChatArt />}
      {project.art === "quiz" && <QuizArt accent={accent} />}
      {project.art === "parcel" && <ParcelArt accent={accent} />}
      {project.art === "wave" && <WaveArt />}
      {project.art === "chart" && <ChartArt accent={accent} />}
      {project.art === "shelf" && <ShelfArt />}
      {project.art === "parking" && <ParkingArt />}
      {project.art === "route" && <RouteArt />}
      {project.art === "study" && <StudyArt />}
    </div>
  );
}
