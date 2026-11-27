"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

const WORDS = ["Built", "with", "intention."];

function Word({ word, i, progress }: { word: string; i: number; progress: MotionValue<number> }) {
  const start = 0.15 + i * 0.15;
  const opacity = useTransform(progress, [start, start + 0.18], [0.12, 1]);
  const blur = useTransform(progress, [start, start + 0.18], [6, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span style={{ opacity, filter }} className="block">
      {word}
    </motion.span>
  );
}

/** Minimal moment: nearly empty screen, motto resolves word by word with scroll. */
export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineScale = useTransform(scrollYProgress, [0.2, 0.7], [0, 1]);

  return (
    <section ref={ref} className="relative bg-ink px-[var(--gutter)] py-[28vh]">
      <div className="grid grid-cols-12">
        <p className="t-label col-span-12 mb-16 text-ash md:col-span-3 md:mb-0">
          •●• <br />
          <span className="mt-2 inline-block">Manifesto</span>
        </p>
        <h2 className="t-display col-span-12 text-[19vw] md:col-span-9 md:text-[12.5vw]">
          {WORDS.map((w, i) => (
            <Word key={w} word={w} i={i} progress={scrollYProgress} />
          ))}
        </h2>
      </div>
      <div className="mt-20 grid grid-cols-12 gap-y-6">
        <motion.span
          style={{ scaleX: lineScale }}
          className="col-span-12 h-px origin-left bg-smoke md:col-span-6 md:col-start-4"
        />
        <p className="t-body col-span-12 md:col-span-4 md:col-start-4">
          Vanta Sigil es un proyecto independiente de arte contemporáneo. Un lenguaje de símbolos que se mueve entre la
          piel, la tela, el papel y el sonido. Nada es merch: cada pieza es una decisión.
        </p>
        <p className="t-label col-span-12 text-ash md:col-span-2 md:col-start-9 md:text-right">
          Tattoo — Apparel
          <br />
          Prints — Objects
          <br />
          Sound
        </p>
      </div>
    </section>
  );
}
