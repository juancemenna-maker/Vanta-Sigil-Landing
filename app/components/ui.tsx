"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade + rise when entering the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Image container revealed with a vertical clip (curtain). */
export function Curtain({
  children,
  className,
  delay = 0,
  from = "bottom",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "bottom" | "top" | "left";
}) {
  const reduce = useReducedMotion();
  const start =
    from === "bottom" ? "inset(100% 0 0 0)" : from === "top" ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)";
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: start }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.4, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Line-by-line masked text rise. The observer sits on the wrapper (the
 * clipped inner lines would never count as "in view"). */
export function SplitLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  animateOnMount = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  animateOnMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const trigger = animateOnMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "-5% 0px" } };
  return (
    <motion.span className={`block ${className ?? ""}`} initial={reduce ? false : "hidden"} {...trigger}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.04em]">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
            transition={{ duration: 1.2, delay: delay + i * 0.08, ease }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Four registration "+" marks framing a box. */
export function RegMarks({ inset = 0, className = "" }: { inset?: number | string; className?: string }) {
  const s = typeof inset === "number" ? `${inset}px` : inset;
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className="reg" style={{ left: s, top: s }} />
      <span className="reg" style={{ right: s, top: s }} />
      <span className="reg" style={{ left: s, bottom: s }} />
      <span className="reg" style={{ right: s, bottom: s }} />
    </div>
  );
}

export function SectionHead({ n, label, aside }: { n: string; label: string; aside?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between border-t border-smoke pt-3">
      <span className="t-label text-ash">
        {n} <span className="mx-2">/</span> {label}
      </span>
      {aside && <span className="t-label text-ash">{aside}</span>}
    </div>
  );
}

export function StatusDot({ status, label }: { status: string; label: string }) {
  const color =
    status === "available" ? "bg-bone" : status === "upcoming" ? "bg-oxide" : status === "reserved" ? "bg-ash" : "bg-smoke";
  return (
    <span className="t-label inline-flex items-center gap-2">
      <span className={`h-[5px] w-[5px] rounded-full ${color}`} />
      {label}
    </span>
  );
}
