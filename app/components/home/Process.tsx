"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { processSteps, type ProcessStep } from "@/app/data/archive";
import { Curtain, Reveal, SectionHead, SplitLines } from "../ui";

/** Plays only while on screen: several videos never run at once. */
function StepVideo({ step }: { step: ProcessStep }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      style={{ filter: "grayscale(0.25) contrast(1.05) brightness(0.9)" }}
      poster={step.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={step.title || step.stage}
    >
      <source src={step.video!.webm} type="video/webm" />
      <source src={step.video!.mp4} type="video/mp4" />
    </video>
  );
}

function Step({ step, i }: { step: ProcessStep; i: number }) {
  return (
    <figure className="w-[72vw] shrink-0 snap-start md:w-auto">
      <Curtain className="relative aspect-[9/16] overflow-hidden bg-ink-2" delay={i * 0.08}>
        {step.video ? (
          <StepVideo step={step} />
        ) : (
          <Image src={step.image!} alt={step.title || step.stage} fill sizes="(min-width:768px) 24vw, 72vw" className="object-cover" />
        )}
        <span className="t-label absolute left-3 top-3 text-bone mix-blend-difference">{String(i + 1).padStart(2, "0")}</span>
        {step.video && <span className="t-label absolute right-3 top-3 text-bone/80">▶ Video</span>}
      </Curtain>
      <figcaption className="mt-3 border-t border-smoke pt-2">
        <span className="t-label text-ash">{step.stage}</span>
        {step.title && <span className="t-wide mt-1 block text-[15px]">{step.title}</span>}
        {step.text && <span className="t-body mt-2 block text-[13px]">{step.text}</span>}
      </figcaption>
    </figure>
  );
}

/** Process: from automatic writing to the finished, sealed piece. */
export default function Process() {
  return (
    <section id="process" data-section="05 — Procesos" className="bg-ink pb-40 pt-10">
      <div className="px-[var(--gutter)]">
        <SectionHead n="05" label="Procesos" aside="Diseño / Piel / Tela / Entrega" />
        <div className="mt-16 grid grid-cols-12 items-end gap-y-8 md:mt-24">
          <h2 className="t-display col-span-12 text-[19vw] md:col-span-8 md:text-[11vw]">
            <SplitLines lines={["Procesos"]} />
          </h2>
          <Reveal className="col-span-12 md:col-span-3 md:col-start-10">
            <p className="t-body">
              Todo empieza como escritura automática y termina sobre un cuerpo o una prenda. Hecho a mano, una pieza por
              vez.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] md:grid md:grid-cols-4 md:gap-[var(--gutter)] md:overflow-visible">
        {processSteps.map((s, i) => (
          <Step key={s.title} step={s} i={i} />
        ))}
      </div>
    </section>
  );
}
