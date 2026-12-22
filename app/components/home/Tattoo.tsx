"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { tattoos, WHATSAPP } from "@/app/data/archive";
import { Curtain, Reveal, SectionHead, SplitLines } from "../ui";

const ZONES = ["Brazo", "Antebrazo", "Espalda", "Columna", "Pierna", "Torso", "Mano", "Otra"];
const SIZES = ["< 10 cm", "10–20 cm", "20–35 cm", "Pieza grande"];
const TYPES = ["Diseño propio", "Flash disponible", "Sigil personal"];

function Chips({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          type="button"
          role="radio"
          aria-checked={value === o}
          key={o}
          onClick={() => onChange(o)}
          className={`t-label border px-3 py-2 transition ${value === o ? "border-bone bg-bone text-ink" : "border-smoke text-ash hover:border-ash hover:text-bone"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Booking() {
  const [type, setType] = useState(TYPES[0]);
  const [zone, setZone] = useState("");
  const [size, setSize] = useState("");
  const [name, setName] = useState("");
  const [idea, setIdea] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `VANTA SIGIL — SOLICITUD DE TURNO

Nombre: ${name}
Tipo: ${type}
Zona: ${zone || "—"}
Tamaño: ${size || "—"}

Idea:
${idea}

(Adjunto referencias en este chat)`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  const field = "w-full border-b border-smoke bg-transparent py-3 text-[15px] text-bone outline-none placeholder:text-smoke focus:border-bone";

  return (
    <form onSubmit={submit} className="space-y-10">
      <div>
        <label className="t-label mb-3 block text-ash">01 — Tipo</label>
        <Chips name="Tipo" options={TYPES} value={type} onChange={setType} />
      </div>
      <div>
        <label htmlFor="bk-name" className="t-label block text-ash">02 — Nombre</label>
        <input id="bk-name" required value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Cómo te llamás" />
      </div>
      <div>
        <label className="t-label mb-3 block text-ash">03 — Zona del cuerpo</label>
        <Chips name="Zona" options={ZONES} value={zone} onChange={setZone} />
      </div>
      <div>
        <label className="t-label mb-3 block text-ash">04 — Tamaño aproximado</label>
        <Chips name="Tamaño" options={SIZES} value={size} onChange={setSize} />
      </div>
      <div>
        <label htmlFor="bk-idea" className="t-label block text-ash">05 — Idea</label>
        <textarea
          id="bk-idea"
          required
          rows={4}
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          className={`${field} resize-none`}
          placeholder="Concepto, referencias, lo que te mueve de este lenguaje…"
        />
      </div>
      <div className="flex flex-col gap-4 border-t border-smoke pt-6 md:flex-row md:items-center md:justify-between">
        <p className="t-label text-ash">Se abre WhatsApp con tu solicitud. Las referencias se adjuntan ahí.</p>
        <button className="t-label group flex items-center justify-between gap-6 bg-bone px-6 py-4 text-ink transition hover:bg-white">
          Enviar solicitud <span className="transition group-hover:translate-x-1">→</span>
        </button>
      </div>
    </form>
  );
}

export default function Tattoo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const colA = useTransform(p, [0, 1], ["0%", "-12%"]);
  const colB = useTransform(p, [0, 1], ["12%", "-4%"]);

  const a = tattoos.filter((_, i) => i % 2 === 0);
  const b = tattoos.filter((_, i) => i % 2 === 1);

  return (
    <section id="tattoo" data-section="03 — Tatuaje" className="relative bg-ink px-[var(--gutter)] pt-10">
      <SectionHead n="03" label="Tatuaje" aside="Por turno — Buenos Aires / residencias" />

      <div ref={ref} className="mt-16 grid grid-cols-12 gap-x-[var(--gutter)] md:mt-24">
        {/* sticky narrative column */}
        <div className="col-span-12 md:col-span-5">
          <div className="md:sticky md:top-28">
            <h2 className="t-display text-[19vw] md:text-[8.4vw]">
              <SplitLines lines={["La piel como", "superficie"]} />
            </h2>
            <Reveal delay={0.15} className="mt-10 grid grid-cols-5 gap-4">
              <p className="t-body col-span-5 md:col-span-4">
                Cada diseño se dibuja para un cuerpo y no se repite. Sigilos, blackwork y líneas finas pensadas para
                acompañar la anatomía — no para decorarla.
              </p>
              <dl className="col-span-5 mt-6 grid grid-cols-2 gap-y-3 border-t border-smoke pt-4 md:col-span-4">
                <dt className="t-label text-ash">Estilo</dt>
                <dd className="t-label">Blackwork / Fine line / Sigils / Ornamental / Ignorant</dd>
                <dt className="t-label text-ash">Formato</dt>
                <dd className="t-label">Diseño único — 1/1</dd>
                <dt className="t-label text-ash">Flash</dt>
                <dd className="t-label">
                  <Link href="/archive?cat=flash" className="link-line">Ver disponibles →</Link>
                </dd>
              </dl>
            </Reveal>
          </div>
        </div>

        {/* two drifting columns of work, unified in monochrome */}
        <div className="col-span-12 mt-16 grid grid-cols-2 gap-[var(--gutter)] md:col-span-7 md:mt-0">
          {[a, b].map((col, ci) => (
            <motion.div key={ci} style={{ y: ci ? colB : colA }} className={`flex flex-col gap-[var(--gutter)] ${ci ? "pt-24" : ""}`}>
              {col.map((t, i) => (
                <figure key={t.src} className="group">
                  <Curtain className="relative aspect-[3/4] overflow-hidden" delay={i * 0.05}>
                    <Image src={t.src} alt={`Tatuaje ${t.title} — ${t.zone}`} fill sizes="(min-width:768px) 28vw, 50vw" className="mono-img object-cover" />
                  </Curtain>
                  <figcaption className="t-label mt-2 flex justify-between text-ash">
                    <span>{t.title}</span>
                    <span>{t.zone}</span>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}

/** Tattoo booking: closes the page, right before contact. */
export function BookingSection() {
  return (
    <section id="booking" data-section="07 — Solicitar turno" className="relative bg-ink px-[var(--gutter)] pb-10 pt-40 md:pt-56">
      {/* booking — calm, lots of space */}
      <div className="grid grid-cols-12 gap-y-12 border-t border-smoke pt-6">
        <div className="col-span-12 md:col-span-4">
          <p className="t-label text-ash">Solicitar turno</p>
          <p className="t-wide mt-8 text-[clamp(26px,3vw,44px)] leading-[1.05]">
            Contame
            <br />
            tu idea.
          </p>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Booking />
        </div>
      </div>
    </section>
  );
}
