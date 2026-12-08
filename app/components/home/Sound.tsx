"use client";

import Image from "next/image";
import { useState } from "react";
import { transmissions } from "@/app/data/archive";
import { Reveal, SectionHead } from "../ui";

/** Minimal moment. MOCK list — will become SoundCloud / Mixcloud embeds. */
export default function Sound() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="sound" data-section="07 — Sound" className="bg-ink px-[var(--gutter)] pb-20 pt-56">
      <SectionHead n="07" label="Sound" aside="Tekno / Darkpsy / Industrial" />
      <div className="mt-24 grid grid-cols-12 gap-y-12">
        <Reveal className="col-span-12 md:col-span-4">
          <p className="t-wide text-[clamp(26px,3vw,44px)] leading-[1.05]">Transmissions</p>
          <p className="t-body mt-6">
            El universo también suena. Sets, sesiones y frecuencias que acompañan el proceso de dibujo y cada drop.
          </p>
          <figure className="group mt-10 w-2/3 md:w-3/4">
            <div className="relative aspect-[9/16] overflow-hidden">
              <Image src="/images/objects/gorra_pista.webp" alt="Gorra intervenida en una fiesta" fill sizes="(min-width:768px) 22vw, 60vw" className="mono-img object-cover" />
            </div>
            <figcaption className="t-label mt-2 text-ash">En la pista — gorra intervenida</figcaption>
          </figure>
        </Reveal>
        <ul className="col-span-12 md:col-span-7 md:col-start-6">
          {transmissions.map((t, i) => (
            <li key={t.n} className="border-t border-smoke last:border-b">
              <button
                onClick={() => setActive(active === i ? null : i)}
                aria-pressed={active === i}
                className="group grid w-full grid-cols-12 items-center py-5 text-left"
              >
                <span className="t-label col-span-2 text-ash">{t.n}</span>
                <span className="t-wide col-span-7 text-[clamp(15px,1.4vw,20px)] transition group-hover:translate-x-2">{t.title}</span>
                <span className="t-label col-span-2 hidden text-ash md:block">{t.genre}</span>
                <span className="t-label col-span-3 text-right md:col-span-1">
                  {active === i ? "■ " : "▶ "}
                  {t.len}
                </span>
              </button>
              {active === i && (
                <div className="flex h-10 items-end gap-[3px] pb-4" aria-hidden>
                  {Array.from({ length: 72 }).map((_, k) => (
                    <span
                      key={k}
                      className="w-[2px] flex-1 bg-ash"
                      style={{ height: `${20 + Math.abs(Math.sin(k * 1.7 + i)) * 80}%`, opacity: k < 18 ? 1 : 0.35 }}
                    />
                  ))}
                </div>
              )}
            </li>
          ))}
          <p className="t-label mt-4 text-ash">Mockup — reproductor real (SoundCloud) en la siguiente fase.</p>
        </ul>
      </div>
    </section>
  );
}
