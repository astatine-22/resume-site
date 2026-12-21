import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

export function AsteriskMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="square" className={className} aria-hidden="true">
      <path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3 5.3 18.7" />
    </svg>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  amount = 0.2,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  amount?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function MaskLine({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={cn("block overflow-hidden pb-[0.06em] -mb-[0.06em]", className)}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={{ hidden: {}, visible: { transition: { delayChildren: delay } } }}
    >
      <motion.span
        className="block will-change-transform"
        variants={{
          hidden: { y: "112%" },
          visible: { y: "0%", transition: { duration: 0.8, ease: EASE_OUT } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

const labelOut = {
  rest: { y: "0%" },
  active: { y: "-115%" },
};

const labelIn = {
  rest: { y: "115%" },
  active: { y: "0%" },
};

export function RollingButton({
  href,
  children,
  className,
  icon,
  onClick,
}: {
  href: string;
  children: string;
  className?: string;
  icon?: ReactNode;
  onClick?: () => void;
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = !reduce && (hovered || focused);

  return (
    <motion.a
      href={href}
      onClick={onClick}
      aria-label={children}
      className={cn(
        "group inline-flex h-14 items-center justify-between gap-8 border-2 border-ink bg-ink px-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper transition-colors duration-200 hover:border-signal hover:bg-signal hover:text-ink",
        className,
      )}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <span className="relative block overflow-hidden py-1" aria-hidden="true">
        <motion.span className="block whitespace-nowrap leading-none" variants={labelOut} initial="rest" animate={active ? "active" : "rest"} transition={{ duration: 0.28, ease: EASE_IN_OUT }}>
          {children}
        </motion.span>
        <motion.span className="absolute inset-0 block whitespace-nowrap py-1 leading-none" variants={labelIn} initial="rest" animate={active ? "active" : "rest"} transition={{ duration: 0.28, ease: EASE_IN_OUT }}>
          {children}
        </motion.span>
      </span>
      <span className="shrink-0" aria-hidden="true">
        {icon ?? <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
      </span>
    </motion.a>
  );
}

export function CountUp({
  value,
  decimals = 0,
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px -8% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    const format = (n: number) => `${n.toFixed(decimals)}${suffix}`;
    if (reduce) {
      el.textContent = format(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        el.textContent = format(latest);
      },
      onComplete: () => {
        el.textContent = format(value);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, suffix]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {(reduce ? value : 0).toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Magnetic({
  children,
  className,
  strength = 0.18,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.35 });

  function handleMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * (strength * 1.35));
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div ref={ref} onPointerMove={handleMove} onPointerLeave={reset} style={{ x: springX, y: springY }} className={cn("inline-block", className)}>
      {children}
    </motion.div>
  );
}
