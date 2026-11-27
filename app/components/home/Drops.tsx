"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";
import { drops, pieces, statusLabels } from "@/app/data/archive";
import { Reveal, SectionHead, SplitLines, StatusDot } from "../ui";

const dropStatus = { archived: "Archivado", live: "Disponible", upcoming: "Próximo" } as const;

/** Archive direction: a structured index of releases + cursor-following preview. */
export default function Drops() {
  const [hover, setHover] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 24 });
  const y = useSpring(my, { stiffness: 180, damping: 24 });

  // curated, not automatic: one per line of work, a single colour piece as counterpoint
  const featured = ["elephants-shirt", "arab-print", "metal-elephants", "street-poster"]
    .map((id) => pieces.find((p) => p.id === id))
    .filter((p): p is (typeof pieces)[number] => Boolean(p));

  return (
    <section id="drops" data-section="04 — Drops / Archive" className="relative bg-ink px-[var(--gutter)] pb-40 pt-10">
      <SectionHead n="04" label="Drops / Archive" aside={`${drops.length} releases — ${pieces.length} piezas`} />

      <div className="mt-16 grid grid-cols-12 items-end gap-y-8 md:mt-24">
        <h2 className="t-display col-span-12 text-[19vw] md:col-span-7 md:text-[11vw]">
          <SplitLines lines={["Drops"]} />
        </h2>
        <Reveal className="col-span-12 md:col-span-3 md:col-start-10">
          <p className="t-body">
            Lanzamientos individuales. Cuando una pieza se va, no se repone: queda en el archivo con su número.
          </p>
        </Reveal>
      </div>

      {/* index table */}
      <div
        className="relative mt-20"
        onMouseMove={(e) => {
          mx.set(e.clientX);
          my.set(e.clientY);
        }}
        onMouseLeave={() => setHover(null)}
      >
        <div className="t-label hidden grid-cols-12 border-b border-smoke pb-2 text-ash md:grid">
          <span className="col-span-1">No.</span>
          <span className="col-span-5">Título</span>
          <span className="col-span-2">Tipo</span>
          <span className="col-span-2">Fecha</span>
          <span className="col-span-2 text-right">Estado</span>
        </div>
        {drops.map((d, i) => (
          <Link
            key={d.slug}
            href={`/drops/${d.slug}`}
            onMouseEnter={() => setHover(i)}
            className="group grid grid-cols-12 items-baseline gap-y-2 border-b border-smoke py-5 transition-colors md:py-6"
          >
            <span className="t-label col-span-2 text-ash md:col-span-1">{d.number}</span>
            <span className="t-display col-span-10 text-[13vw] transition duration-500 group-hover:translate-x-3 md:col-span-5 md:text-[5.2vw]">
              {d.title}
            </span>
            <span className="t-label col-span-6 col-start-3 text-ash md:col-span-2 md:col-start-auto">{d.subtitle}</span>
            <span className="t-label col-span-4 text-ash md:col-span-2">{d.date}</span>
            <span className="col-span-12 col-start-3 md:col-span-2 md:col-start-auto md:text-right">
              <StatusDot
                status={d.status === "upcoming" ? "upcoming" : d.status === "live" ? "available" : "sold"}
                label={dropStatus[d.status]}
              />
            </span>
          </Link>
        ))}

        {/* floating preview */}
        <AnimatePresence>
          {hover !== null && (
            <motion.div
              key="preview"
              style={{ x, y, translateX: "-50%", translateY: "-50%" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[34vh] w-[24vh] overflow-hidden md:block"
            >
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={hover}
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={drops[hover].cover} alt="" fill sizes="20vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* available now — strict catalog grid */}
      <div className="mt-32 flex items-baseline justify-between">
        <p className="t-label text-ash">Disponible ahora</p>
        <Link href="/archive" className="t-label link-line">
          Archive completo ({pieces.length}) →
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 border-t border-smoke pt-4 md:grid-cols-4">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.06}>
            <Link href={`/archive/${p.id}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
                <Image src={p.images[0]} alt={p.title} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-1000 group-hover:scale-[1.04]" />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <span className="t-label text-ash">{p.code}</span>
                <span className="t-label text-ash">{p.edition}</span>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <span className="t-label link-line">{p.title}</span>
                <span className="t-label">{p.price ?? statusLabels[p.status]}</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
