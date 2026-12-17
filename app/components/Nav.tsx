"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getLenis, scrollToId } from "@/app/lib/scroll";
import SoundToggle from "./SoundToggle";

const INDEX = [
  { n: "01", label: "Intro", id: "intro", img: "/images/objects/vantahoodie.webp" },
  { n: "02", label: "Visual Language", id: "language", img: "/images/objects/varios_wantodo.webp" },
  { n: "03", label: "Apparel", id: "apparel", img: "/images/objects/vanta_full_concept.webp" },
  { n: "04", label: "Procesos", id: "process", img: "/images/process/diseno_pierna.webp" },
  { n: "05", label: "Drops / Archive", id: "drops", img: "/images/objects/metal_elephants.webp" },
  { n: "06", label: "Tattoo", id: "tattoo", img: "/images/works/linework_pierna.webp" },
  { n: "07", label: "Sound", id: "sound", img: "/images/objects/gorra_pista.webp" },
];

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const [current, setCurrent] = useState<string>("");

  // current section indicator — reads data-section on any page
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.getAttribute("data-section") || "");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      setCurrent("");
    };
  }, [pathname]);

  // lock scroll while index open
  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    if (pathname === "/") setTimeout(() => scrollToId(id), 350);
    else router.push(`/#${id}`);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference text-bone">
        <div className="flex items-start justify-between px-[var(--gutter)] pt-4 md:pt-5">
          <Link href="/" className="group flex items-start gap-3" aria-label="VANTA SIGIL — inicio">
            <Image src="/images/brand/sigil_mark_small.png" alt="" width={40} height={30} className="mt-[1px] h-[30px] w-auto transition duration-500 group-hover:rotate-[8deg]" />
            <span className="flex flex-col gap-1">
              <span className="t-wide text-[13px] tracking-[0.18em]">Vanta Sigil</span>
              <span className="t-label text-ash transition group-hover:text-bone">•●•</span>
            </span>
          </Link>

          <div className="absolute left-1/2 top-5 hidden -translate-x-1/2 md:block">
            <AnimatePresence mode="wait">
              <motion.span
                key={current}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className="t-label block text-ash"
              >
                {current || "Built with intention."}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-6">
            <SoundToggle />
            <Link href="/archive" className="t-label link-line hidden sm:inline">
              Archive
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="t-label flex items-center gap-2"
              aria-expanded={open}
              aria-controls="site-index"
            >
              <span className="relative inline-block h-[11px] w-[11px]">
                <span className="reg !relative block !opacity-100" />
              </span>
              Index
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-index"
            role="dialog"
            aria-modal="true"
            aria-label="Índice"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] grid grid-cols-12 bg-ink text-bone"
          >
            <div className="col-span-12 flex items-start justify-between px-[var(--gutter)] pt-4 md:pt-5">
              <span className="t-wide text-[13px] tracking-[0.18em]">Index</span>
              <button onClick={() => setOpen(false)} className="t-label link-line">
                Cerrar [esc]
              </button>
            </div>

            <nav className="col-span-12 flex flex-col justify-center px-[var(--gutter)] md:col-span-7">
              <ul>
                {INDEX.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="border-t border-smoke/60 last:border-b"
                  >
                    <button
                      onMouseEnter={() => setHover(i)}
                      onFocus={() => setHover(i)}
                      onClick={() => go(item.id)}
                      className="group flex w-full items-baseline gap-4 py-2 text-left md:gap-8"
                    >
                      <span className="t-label w-8 text-ash">{item.n}</span>
                      <span className="t-display text-[13vw] transition duration-500 group-hover:translate-x-3 group-hover:text-bone md:text-[6.2vw] text-bone/70">
                        {item.label}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
                <Link href="/archive" onClick={() => setOpen(false)} className="t-label link-line">
                  Archive completo →
                </Link>
                <Link href="/drops/002-concrete" onClick={() => setOpen(false)} className="t-label link-line">
                  Drop 002 — Concrete
                </Link>
                <button onClick={() => go("contact")} className="t-label link-line">
                  Contacto
                </button>
              </div>
            </nav>

            <div className="relative col-span-5 hidden overflow-hidden md:block">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={hover}
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-[12vh] left-0 right-[var(--gutter)]"
                >
                  <Image src={INDEX[hover].img} alt="" fill sizes="40vw" className="object-cover" />
                  <span className="t-label absolute -bottom-6 left-0 text-ash">
                    {INDEX[hover].n} / {INDEX[hover].label}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
