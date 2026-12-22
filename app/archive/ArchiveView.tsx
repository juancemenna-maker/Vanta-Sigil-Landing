"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { categoryLabels, pieces, statusLabels, type Category } from "@/app/data/archive";
import { SplitLines, StatusDot } from "@/app/components/ui";

type Filter = Category | "all";
const FILTERS: Filter[] = ["all", "apparel", "prints", "flash", "objects"];

export default function ArchiveView({ initial }: { initial: Filter }) {
  const [filter, setFilter] = useState<Filter>(FILTERS.includes(initial) ? initial : "all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const items = useMemo(
    () =>
      pieces.filter(
        (p) => (filter === "all" || p.category === filter) && (!onlyAvailable || p.status === "available")
      ),
    [filter, onlyAvailable]
  );

  const setF = (f: Filter) => {
    setFilter(f);
    const url = f === "all" ? "/archive" : `/archive?cat=${f}`;
    window.history.replaceState(null, "", url);
  };

  return (
    <section data-section="Archivo" className="min-h-screen bg-ink px-[var(--gutter)] pb-32 pt-32">
      <div className="grid grid-cols-12 items-end gap-y-6">
        <h1 className="t-display col-span-12 text-[24vw] md:col-span-8 md:text-[15vw]">
          <SplitLines lines={["Archivo"]} animateOnMount />
        </h1>
        <p className="t-body col-span-12 md:col-span-3 md:col-start-10">
          Registro completo de piezas. Las que se fueron se quedan acá, con su número y su fecha.
        </p>
      </div>

      {/* controls */}
      <div className="sticky top-14 z-30 mt-16 flex flex-wrap items-center justify-between gap-4 border-y border-smoke bg-ink/90 py-3 backdrop-blur md:top-16">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {FILTERS.map((f) => {
            const n = f === "all" ? pieces.length : pieces.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                onClick={() => setF(f)}
                aria-pressed={filter === f}
                className={`t-label transition ${filter === f ? "text-bone" : "text-ash hover:text-bone"}`}
              >
                {filter === f ? "● " : ""}
                {f === "all" ? "Todo" : categoryLabels[f]} <sup>{n}</sup>
              </button>
            );
          })}
        </div>
        <div className="flex gap-6">
          <button onClick={() => setOnlyAvailable((v) => !v)} aria-pressed={onlyAvailable} className={`t-label ${onlyAvailable ? "text-bone" : "text-ash"}`}>
            [{onlyAvailable ? "×" : " "}] Solo disponibles
          </button>
          <button onClick={() => setView(view === "grid" ? "list" : "grid")} className="t-label text-ash hover:text-bone">
            Vista: {view === "grid" ? "Grilla" : "Lista"}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "grid" ? (
          <motion.div
            key={`g-${filter}-${onlyAvailable}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-8 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-14 md:grid-cols-4 xl:grid-cols-5"
          >
            {items.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i, 12) * 0.03, duration: 0.6 }}
              >
                <Link href={`/archive/${p.id}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
                    <Image
                      src={p.images[0]}
                      alt={p.title}
                      fill
                      sizes="(min-width:1280px) 20vw, (min-width:768px) 25vw, 50vw"
                      className={`object-cover transition duration-1000 group-hover:scale-[1.04] ${p.status === "sold" ? "opacity-80" : ""}`}
                    />
                    {p.status === "sold" && (
                      <span className="t-label absolute bottom-2 left-2 bg-ink/80 px-2 py-1 text-bone">Vendida</span>
                    )}
                  </div>
                  <div className="mt-3 flex justify-between gap-2">
                    <span className="t-label shrink-0 whitespace-nowrap text-ash">{p.code}</span>
                    <span className="t-label hidden truncate text-right text-ash md:block">{p.edition}</span>
                  </div>
                  <p className="t-label mt-1 link-line inline">{p.title}</p>
                  <div className="mt-1">
                    <StatusDot status={p.status} label={p.status === "available" && p.price ? p.price : statusLabels[p.status]} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div key={`l-${filter}-${onlyAvailable}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4">
            {items.map((p) => (
              <Link key={p.id} href={`/archive/${p.id}`} className="group grid grid-cols-12 items-center gap-x-4 border-b border-smoke py-3">
                <div className="relative col-span-2 aspect-square overflow-hidden md:col-span-1">
                  <Image src={p.images[0]} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <span className="t-label col-span-4 text-ash md:col-span-2">{p.code}</span>
                <span className="t-wide col-span-6 text-[15px] transition group-hover:translate-x-2 md:col-span-4">{p.title}</span>
                <span className="t-label hidden text-ash md:col-span-1 md:block">{categoryLabels[p.category]}</span>
                <span className="t-label hidden text-ash md:col-span-1 md:block">{p.edition}</span>
                <span className="t-label hidden text-ash md:col-span-1 md:block">{p.year}</span>
                <span className="col-span-12 mt-2 text-right md:col-span-2 md:mt-0">
                  <StatusDot status={p.status} label={p.status === "available" && p.price ? p.price : statusLabels[p.status]} />
                </span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {items.length === 0 && (
        <p className="t-label mt-20 text-center text-ash">•●• &nbsp; Nada disponible en esta categoría — próximo drop pronto.</p>
      )}
    </section>
  );
}
