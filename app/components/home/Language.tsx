"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Curtain, Reveal, SectionHead, SplitLines } from "../ui";

const o = (f: string) => `/images/objects/${f}`;

/** Dense editorial collage: overlapping artworks drifting at different depths. */
export default function Language() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const slow = useTransform(p, [0, 1], ["8%", "-8%"]);
  const mid = useTransform(p, [0, 1], ["18%", "-18%"]);
  const fast = useTransform(p, [0, 1], ["35%", "-35%"]);
  const rot = useTransform(p, [0, 1], [-4, 4]);
  const bigX = useTransform(p, [0, 1], ["10%", "-30%"]);

  return (
    <section ref={ref} id="language" data-section="02 — Visual Language" className="relative overflow-hidden bg-ink px-[var(--gutter)] pb-40 pt-10">
      <SectionHead n="02" label="Visual Language" aside="Sigils / Characters / Automatic writing" />

      {/* running giant word behind the collage */}
      <motion.p
        aria-hidden
        style={{ x: bigX }}
        className="t-display pointer-events-none absolute left-0 top-[38%] whitespace-nowrap text-[34vw] text-ink-2"
      >
        Sigil — Sigil — Sigil
      </motion.p>

      <div className="relative mt-16 grid grid-cols-12 gap-x-[var(--gutter)] md:mt-24">
        {/* title column */}
        <div className="col-span-12 md:col-span-5">
          <h2 className="t-display text-[17vw] md:text-[9vw]">
            <SplitLines lines={["Visual", "Language"]} />
          </h2>
          <Reveal delay={0.2} className="mt-10 md:ml-[20%]">
            <p className="t-body">
              Antes de la prenda y antes del tatuaje, está el signo. Sigilos dibujados en escritura automática,
              personajes propios y estructuras simétricas que funcionan como un alfabeto privado.
            </p>
          </Reveal>
        </div>

        {/* A — big black work */}
        <motion.figure style={{ y: slow }} className="relative col-span-12 mt-16 md:col-span-7 md:mt-0">
          <Curtain className="relative aspect-[4/5] w-full overflow-hidden bg-ink-2">
            <Image src={o("varios_wantodo.webp")} alt="Lámina de personajes y sigilos Vanta Sigil" fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
          </Curtain>
          <figcaption className="t-label mt-3 flex justify-between text-ash">
            <span>Fig. 02.1 — Want To Do</span>
            <span>Tinta digital</span>
          </figcaption>
        </motion.figure>

        {/* B — inverted sigil, wide, crossing the grid */}
        <motion.figure style={{ y: fast, rotate: rot }} className="relative z-10 col-span-10 col-start-2 -mt-24 md:col-span-6 md:col-start-1 md:-mt-[22vw]">
          <div className="relative aspect-[3/2] w-full">
            <Image src={o("sigil.webp")} alt="Sigil en escritura automática" fill sizes="50vw" className="ink-invert object-contain" />
          </div>
          <figcaption className="t-label mt-1 text-ash">Fig. 02.2 — Sigil, escritura automática</figcaption>
        </motion.figure>

        {/* C — tall sigil studies, small, offset */}
        <motion.figure style={{ y: mid }} className="relative col-span-5 col-start-1 mt-24 md:col-span-2 md:col-start-2 md:mt-10">
          <Curtain className="relative aspect-[2/3] w-full overflow-hidden">
            <Image src={o("sigil_sheet_vertical.webp")} alt="Lámina de sigilos" fill sizes="20vw" className="ink-invert object-cover" />
          </Curtain>
          <figcaption className="t-label mt-2 text-ash">Fig. 02.3</figcaption>
        </motion.figure>

        {/* D — thai newspaper character */}
        <motion.figure style={{ y: slow }} className="relative col-span-6 col-start-7 mt-40 md:col-span-3 md:col-start-5 md:mt-32">
          <Curtain className="relative aspect-[5/7] w-full overflow-hidden" delay={0.15}>
            <Image src={o("THAILAND-WANTODO.webp")} alt="Personaje sobre periódico tailandés" fill sizes="25vw" className="object-cover grayscale" />
          </Curtain>
          <figcaption className="t-label mt-2 text-ash">Fig. 02.4 — Bangkok, papel encontrado</figcaption>
        </motion.figure>

        {/* E — ancient tech strip, full bleed-ish */}
        <motion.figure style={{ y: mid }} className="relative col-span-12 mt-24 md:col-span-4 md:col-start-9 md:mt-56">
          <Curtain className="relative aspect-[1536/700] w-full overflow-hidden" from="left">
            <Image src={o("black_ancient_tech.webp")} alt="Ancient Tech" fill sizes="35vw" className="object-cover" />
          </Curtain>
          <figcaption className="t-label mt-2 text-ash">Fig. 02.5 — Ancient Tech</figcaption>
        </motion.figure>
      </div>

      {/* glossary: small type, lots of air */}
      <div className="mt-40 grid grid-cols-12 gap-y-10">
        {[
          ["•●•", "La marca. Tres cuerpos, uno central. Lo que se ve y lo que lo sostiene."],
          ["+", "La intersección. El punto exacto donde una intención se fija en una superficie."],
          ["Sigil", "Un deseo comprimido en forma. Dibujado sin pensar, leído después."],
        ].map(([k, v], i) => (
          <Reveal key={k} delay={i * 0.1} className="col-span-12 md:col-span-3 md:col-start-[auto] md:first:col-start-4">
            <p className="t-wide text-[28px]">{k}</p>
            <p className="t-body mt-3 text-[13px]">{v}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
