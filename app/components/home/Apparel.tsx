"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import { getPiece, piecesIn, statusLabels } from "@/app/data/archive";
import { Reveal, SectionHead, SplitLines, StatusDot } from "../ui";

type Slide =
  | { kind: "img"; src: string; w: string; pos?: string; caption: string; piece?: string; tall?: boolean }
  | { kind: "text" };

// Built from the pieces marked "Apparel" in the content sheet: each piece gets its
// main photo (tall) and, if it has one, a detail shot (short). A collection note
// sits after the first piece to break the rhythm.
const SLIDES: Slide[] = piecesIn("apparel")
  .filter((p) => !p.hidden)
  .flatMap((p, i): Slide[] => {
    const look: Slide = {
      kind: "img",
      src: p.images[0],
      w: ["34vw", "30vw", "36vw", "32vw"][i % 4],
      caption: `Look ${String(i + 1).padStart(2, "0")} — ${p.title}`,
      piece: p.id,
      tall: true,
    };
    const detail: Slide[] = p.images[1]
      ? [{ kind: "img", src: p.images[1], w: "22vw", caption: "Detalle", piece: p.id }]
      : [];
    return i === 0 ? [look, ...detail, { kind: "text" }] : [look, ...detail];
  })
  // closing frame: the recap post of the latest pieces
  .concat([{ kind: "img", src: "/images/objects/recap_gorras_2026.webp", w: "30vw", caption: "Recap — últimas piezas 2026", tall: true }]);

function PieceTag({ id }: { id?: string }) {
  const p = id ? getPiece(id) : undefined;
  if (!p) return null;
  return (
    <Link href={`/archive/${p.id}`} className="group/tag mt-3 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 border-t border-smoke pt-2">
      <span className="t-label text-ash">{p.code}</span>
      <span className="t-label link-line justify-self-start">{p.title}</span>
      <StatusDot status={p.status} label={[p.edition, statusLabels[p.status]].filter(Boolean).join(" · ")} />
    </Link>
  );
}

/** Desktop: pinned horizontal campaign track. Mobile: native swipe with snap. */
export default function Apparel() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0.05, 0.95], [0, -dist]);
  const progress = useTransform(p, [0.05, 0.95], [0, 1]);

  return (
    <>
      <section id="apparel" data-section="03 — Ropa" className="bg-ink px-[var(--gutter)] pt-10">
        <SectionHead n="03" label="Ropa" aside="Objetos para vestir — 1/1" />
        <div className="mt-16 grid grid-cols-12 items-end gap-y-8 md:mt-24">
          <h2 className="t-display col-span-12 text-[19vw] md:col-span-8 md:text-[11vw]">
            <SplitLines lines={["Objetos", "para vestir"]} />
          </h2>
          <Reveal className="col-span-12 md:col-span-3 md:col-start-10">
            <p className="t-body">
              Prendas intervenidas a mano con lavandina, pintura y bordado. Sin molde, sin repetición: cada pieza
              existe una sola vez.
            </p>
            <Link href="/archive?cat=apparel" className="t-label link-line mt-6 inline-block">
              Ver piezas disponibles →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* desktop pinned track */}
      <section ref={ref} className="relative hidden bg-ink md:block" style={{ height: `calc(100vh + ${dist}px)` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div ref={track} style={{ x }} className="flex items-end gap-[3vw] pl-[var(--gutter)] pr-[12vw]">
            {SLIDES.map((s, i) =>
              s.kind === "text" ? (
                <div key={i} className="flex h-[72vh] w-[24vw] shrink-0 flex-col justify-between border-l border-smoke pl-6">
                  <p className="t-label text-ash">Nota de colección</p>
                  <div>
                    <p className="t-wide text-[2.4vw] leading-[1.05]">
                      Del trazo
                      <br />
                      a la tela.
                    </p>
                    <p className="t-body mt-6 text-[13px]">
                      Los símbolos nacen como escritura automática sobre un canvas en blanco, a veces papel, a veces
                      digital. Después se trasladan a la prenda uno por uno, creando mundos distintos en cada una.
                    </p>
                  </div>
                  <p className="t-label text-ash">•●•</p>
                </div>
              ) : (
                <figure key={i} className="shrink-0" style={{ width: s.w }}>
                  <Link href={s.piece ? `/archive/${s.piece}` : "/archive?cat=apparel"} className="group relative block overflow-hidden" style={{ height: s.tall ? "76vh" : "52vh" }}>
                    <Image src={s.src} alt={s.caption} fill sizes="40vw" className="object-cover transition duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.04]" style={{ objectPosition: s.pos }} />
                    <span className="t-label absolute left-3 top-3 text-bone mix-blend-difference">{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                  <figcaption className="t-label mt-2 text-ash">{s.caption}</figcaption>
                  <PieceTag id={s.piece} />
                </figure>
              )
            )}
            <Link href="/archive?cat=apparel" className="group flex h-[72vh] w-[22vw] shrink-0 flex-col items-start justify-end border-l border-smoke pl-6">
              <span className="t-display text-[6vw] transition group-hover:translate-x-2">Archivo →</span>
              <span className="t-label mt-3 text-ash">Todas las piezas, vendidas incluidas</span>
            </Link>
          </motion.div>

          <div className="absolute inset-x-[var(--gutter)] bottom-6 flex items-center gap-4">
            <span className="t-label text-ash">Deslizá →</span>
            <div className="relative h-px flex-1 bg-smoke">
              <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-bone" />
            </div>
            <span className="t-label text-ash">0{SLIDES.length}</span>
          </div>
        </div>
      </section>

      {/* mobile swipe */}
      <section className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto bg-ink px-[var(--gutter)] pb-24 pt-14 md:hidden">
        {SLIDES.filter((s): s is Extract<Slide, { kind: "img" }> => s.kind === "img").map((s, i) => (
          <figure key={i} className="w-[78vw] shrink-0 snap-start">
            <Link href={s.piece ? `/archive/${s.piece}` : "/archive?cat=apparel"} className="relative block aspect-[3/4] overflow-hidden">
              <Image src={s.src} alt={s.caption} fill sizes="80vw" className="object-cover" />
            </Link>
            <figcaption className="t-label mt-2 text-ash">{s.caption}</figcaption>
            <PieceTag id={s.piece} />
          </figure>
        ))}
      </section>
      <div className="h-24 bg-ink md:h-40" />
    </>
  );
}
