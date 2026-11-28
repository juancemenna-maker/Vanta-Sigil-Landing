"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { statusLabels, WHATSAPP, type Drop, type DropTheme, type Piece } from "@/app/data/archive";
import { Curtain, RegMarks, Reveal, SplitLines, StatusDot } from "@/app/components/ui";

// Each drop gets its own art direction inside the same system.
const THEMES: Record<DropTheme, { bg: string; fg: string; muted: string; line: string; img: string; heroPos: string }> = {
  forest: { bg: "#0c0e0b", fg: "#e4e3da", muted: "#7f857a", line: "#2b302a", img: "saturate(0.6) brightness(0.7)", heroPos: "50% 20%" },
  concrete: { bg: "#1b1b1a", fg: "#e9e6df", muted: "#8d8a83", line: "#3a3936", img: "grayscale(0.5) contrast(1.05) brightness(0.8)", heroPos: "50% 30%" },
  paper: { bg: "#ecebe6", fg: "#0b0b0a", muted: "#6d6b66", line: "#c9c7c0", img: "none", heroPos: "50% 50%" },
  signal: { bg: "#000000", fg: "#e9e6df", muted: "#76736d", line: "#262624", img: "grayscale(1) contrast(1.1)", heroPos: "50% 50%" },
};

function Countdown({ at, line }: { at: string; line: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  const diff = Math.max(0, new Date(at).getTime() - (now ?? 0));
  const parts = [
    ["Días", Math.floor(diff / 864e5)],
    ["Horas", Math.floor(diff / 36e5) % 24],
    ["Min", Math.floor(diff / 6e4) % 60],
    ["Seg", Math.floor(diff / 1e3) % 60],
  ] as const;
  return (
    <div className="grid grid-cols-4" style={{ borderTop: `1px solid ${line}` }}>
      {parts.map(([l, v]) => (
        <div key={l} className="pt-3">
          <span className="t-label opacity-60">{l}</span>
          <span className="t-display block text-[14vw] tabular-nums md:text-[7vw]">{now === null ? "--" : String(v).padStart(2, "0")}</span>
        </div>
      ))}
    </div>
  );
}

export default function DropView({
  drop,
  items,
  next,
  position,
  total,
}: {
  drop: Drop;
  items: Piece[];
  next: Drop | null;
  position: number;
  total: number;
}) {
  const t = THEMES[drop.theme];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(p, [0, 1], ["0%", "25%"]);
  const numY = useTransform(p, [0, 1], ["0%", "-40%"]);

  // keep page chrome in theme
  useEffect(() => {
    const prev = document.body.style.background;
    document.body.style.background = t.bg;
    return () => {
      document.body.style.background = prev;
    };
  }, [t.bg]);

  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Quiero acceso anticipado al Drop ${drop.number} — ${drop.title}.`)}`;
  const isPaper = drop.theme === "paper";

  return (
    <div style={{ background: t.bg, color: t.fg }}>
      {/* HERO */}
      <section ref={ref} data-section={`Drop ${drop.number} — ${drop.title}`} className="relative h-[100svh] overflow-hidden">
        {isPaper ? (
          // print series: the work sits on paper, framed like a plate — not full bleed
          <div className="absolute inset-x-[var(--gutter)] bottom-[22vh] top-[16vh] md:inset-x-[18vw]">
            <motion.div style={{ y }} className="relative h-full w-full">
              <Image src={drop.cover} alt={drop.title} fill preload sizes="70vw" className="object-contain" />
            </motion.div>
          </div>
        ) : (
          <motion.div style={{ y }} className="absolute inset-0">
            <Image src={drop.cover} alt={drop.title} fill preload sizes="100vw" className="object-cover" style={{ filter: t.img, objectPosition: t.heroPos }} />
            <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${t.bg} 100%)` }} />
          </motion.div>
        )}
        <RegMarks inset="var(--gutter)" className="top-16 bottom-6" />

        {/* way back: always visible at the top of every drop */}
        <div className="absolute inset-x-[calc(var(--gutter)+22px)] top-[4.6rem] z-10 flex items-baseline justify-between md:top-24">
          <Link href="/#drops" className="t-label link-line" style={{ color: t.fg }}>
            ← Drops
          </Link>
          <span className="t-label" style={{ color: t.muted }}>
            {String(position).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <motion.div style={{ y: numY }} className="absolute inset-x-[var(--gutter)] bottom-6 grid grid-cols-12 items-end">
          <div className="col-span-12 md:col-span-9">
            <p className="t-label mb-3" style={{ color: t.muted }}>
              Drop {drop.number} — {drop.subtitle} — {drop.date}
            </p>
            <h1 className="t-display text-[24vw] md:text-[16vw]">
              <SplitLines lines={[drop.title]} animateOnMount delay={0.2} />
            </h1>
          </div>
          <div className="col-span-12 md:col-span-3 md:text-right">
            <StatusDot
              status={drop.status === "upcoming" ? "upcoming" : drop.status === "live" ? "available" : "sold"}
              label={drop.status === "upcoming" ? "Próximo" : drop.status === "live" ? "Disponible" : "Archivado"}
            />
          </div>
        </motion.div>
      </section>

      {/* STATEMENT — minimal */}
      <section className="grid grid-cols-12 px-[var(--gutter)] py-[24vh]">
        <p className="t-label col-span-12 md:col-span-3" style={{ color: t.muted }}>Statement</p>
        <Reveal className="col-span-12 mt-6 md:col-span-7 md:mt-0">
          <p className="t-wide text-[clamp(22px,2.8vw,42px)] leading-[1.15]">{drop.statement}</p>
        </Reveal>
      </section>

      {/* COUNTDOWN for upcoming */}
      {drop.status === "upcoming" && drop.releaseAt && (
        <section className="px-[var(--gutter)] pb-[16vh]">
          <p className="t-label mb-4" style={{ color: t.muted }}>Apertura</p>
          <Countdown at={drop.releaseAt} line={t.line} />
          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="t-body" style={{ color: t.muted }}>
              Las piezas son 1/1. La lista recibe acceso 24 h antes de la apertura pública.
            </p>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="t-label flex items-center justify-between gap-10 px-6 py-4" style={{ background: t.fg, color: t.bg }}>
              Unirme a la lista <span>→</span>
            </a>
          </div>
        </section>
      )}

      {/* GALLERY — alternating editorial rhythm */}
      <section className="grid grid-cols-12 gap-x-[var(--gutter)] gap-y-[14vh] px-[var(--gutter)] pb-[16vh]">
        {drop.gallery.map((src, i) => {
          const layouts = [
            "col-span-12 md:col-span-7",
            "col-span-8 col-start-5 md:col-span-4 md:col-start-9 md:mt-[30vh]",
            "col-span-10 md:col-span-5 md:col-start-2",
            "col-span-12 md:col-span-8 md:col-start-5",
            "col-span-9 col-start-4 md:col-span-4 md:col-start-3",
          ];
          return (
            <figure key={src + i} className={layouts[i % layouts.length]}>
              <Curtain className="relative aspect-[4/5] overflow-hidden" from={i % 2 ? "top" : "bottom"}>
                <Image src={src} alt="" fill sizes="(min-width:768px) 60vw, 100vw" className={isPaper ? "object-contain" : "object-cover"} style={{ filter: isPaper ? "none" : t.img }} />
              </Curtain>
              <figcaption className="t-label mt-2 flex justify-between" style={{ color: t.muted }}>
                <span>{drop.number}.{String(i + 1).padStart(2, "0")}</span>
                <span>{drop.title}</span>
              </figcaption>
            </figure>
          );
        })}
      </section>

      {/* PIECES IN THIS DROP — archive format */}
      {items.length > 0 && (
        <section className="px-[var(--gutter)] pb-[14vh]">
          <div className="flex justify-between pb-3" style={{ borderBottom: `1px solid ${t.line}` }}>
            <span className="t-label">Piezas del drop</span>
            <span className="t-label" style={{ color: t.muted }}>{items.length}</span>
          </div>
          {items.map((p) => (
            <Link key={p.id} href={`/archive/${p.id}`} className="group grid grid-cols-12 items-center gap-x-4 py-4" style={{ borderBottom: `1px solid ${t.line}` }}>
              <div className="relative col-span-3 aspect-[4/5] overflow-hidden md:col-span-1">
                <Image src={p.images[0]} alt="" fill sizes="120px" className="object-cover" />
              </div>
              <span className="t-label col-span-4 md:col-span-2" style={{ color: t.muted }}>{p.code}</span>
              <span className="t-display col-span-5 text-[8vw] transition group-hover:translate-x-2 md:col-span-5 md:text-[3.4vw]">{p.title}</span>
              <span className="t-label col-span-6 col-start-4 md:col-span-2 md:col-start-auto" style={{ color: t.muted }}>{p.edition}</span>
              <span className="t-label col-span-3 text-right md:col-span-2">{p.price ?? statusLabels[p.status]}</span>
            </Link>
          ))}
        </section>
      )}

      {/* END OF DROP: clear exits — next release (if any) and the way back */}
      <nav aria-label="Navegación de drops" className="grid grid-cols-12" style={{ borderTop: `1px solid ${t.line}` }}>
        {next ? (
          <Link href={`/drops/${next.slug}`} className="group col-span-12 block px-[var(--gutter)] pb-10 pt-6 md:col-span-8">
            <span className="t-label" style={{ color: t.muted }}>
              Siguiente — Drop {next.number} · {String(position + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="t-display mt-2 block text-[18vw] transition duration-700 group-hover:translate-x-4 md:text-[9vw]">{next.title} →</span>
          </Link>
        ) : (
          <Link href="/archive" className="group col-span-12 block px-[var(--gutter)] pb-10 pt-6 md:col-span-8">
            <span className="t-label" style={{ color: t.muted }}>
              Último drop · {String(position).padStart(2, "0")} / {String(total).padStart(2, "0")} — Viste todos
            </span>
            <span className="t-display mt-2 block text-[18vw] transition duration-700 group-hover:translate-x-4 md:text-[9vw]">Archive →</span>
          </Link>
        )}
        <div className="col-span-12 flex flex-col justify-end gap-3 px-[var(--gutter)] pb-10 pt-6 md:col-span-4 md:items-end" style={{ borderLeft: `1px solid ${t.line}` }}>
          <Link href="/#drops" className="t-label flex w-full items-center justify-between gap-6 px-6 py-4 md:w-auto" style={{ background: t.fg, color: t.bg }}>
            ← Volver a Drops
          </Link>
          <Link href="/#tattoo" className="t-label link-line" style={{ color: t.muted }}>
            Seguir recorriendo: Tattoo ↓
          </Link>
        </div>
      </nav>
    </div>
  );
}
