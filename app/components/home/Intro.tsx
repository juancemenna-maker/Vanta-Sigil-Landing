"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { getLenis } from "@/app/lib/scroll";
import { heroExtras, piecesIn } from "@/app/data/archive";

// Pieces marked "Portada" in the content sheet
type Frame = {
  src: string; // image, or the poster of a video
  cap: string;
  pos: string;
  brightness: number;
  order: number;
  contain?: boolean;
  video?: { mp4: string; webm: string };
};

const FRAMES: Frame[] = [
  ...piecesIn("hero")
    .filter((p) => !p.hidden)
    .map((p) => ({
      src: p.images[0],
      cap: `${p.code} — ${p.title}`,
      pos: p.heroPos ?? "50% 40%",
      brightness: p.heroBrightness ?? 0.62,
      order: p.heroOrder ?? 99,
    })),
  ...heroExtras.map((x) => ({
    src: x.src,
    cap: x.cap,
    pos: x.pos ?? "50% 50%",
    brightness: x.brightness ?? (x.video ? 0.8 : 0.7),
    order: x.order,
    contain: x.contain,
    video: x.video,
  })),
].sort((a, b) => a.order - b.order);

/** Process footage is small (phone video): sharp vertical panel in the centre,
 *  the same shot blurred behind it, so it never gets upscaled into mush. */
function VideoFrame({ f, play }: { f: Frame; play: boolean }) {
  return (
    <>
      <Image src={f.src} alt="" fill sizes="100vw" className="scale-110 object-cover" style={{ filter: "blur(40px) brightness(0.4) grayscale(0.4)" }} />
      <video
        className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 object-cover"
        style={{ filter: `grayscale(0.2) contrast(1.05) brightness(${f.brightness})` }}
        poster={f.src}
        autoPlay={play}
        muted
        loop
        playsInline
        aria-label={f.cap}
      >
        <source src={f.video!.webm} type="video/webm" />
        <source src={f.video!.mp4} type="video/mp4" />
      </video>
    </>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;
// Akony is very wide: one line on desktop, VANTA / SIGIL stacked on phones
const TITLE = ["VANTA", "SIGIL"];

/** Ritual preloader: •●• assembles, counter, curtain lifts. Once per session. */
function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    getLenis()?.stop();
    let v = 0;
    let done: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 9));
      setN(v);
      if (v >= 100) {
        clearInterval(id);
        done = setTimeout(onDone, 450);
      }
    }, 70);
    return () => {
      clearInterval(id);
      clearTimeout(done);
      getLenis()?.start();
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-ink"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex items-center gap-3 text-bone" aria-hidden>
        {["•", "●", "•"].map((c, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + (i === 1 ? 0 : 0.35), duration: 0.8, ease }}
            className={i === 1 ? "text-[26px]" : "text-[14px]"}
          >
            {c}
          </motion.span>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="t-label mt-8 text-ash"
      >
        Built with intention.
      </motion.p>
      <span className="t-label absolute bottom-6 right-[var(--gutter)] tabular-nums text-ash">
        {String(n).padStart(3, "0")}
      </span>
      <span className="t-label absolute bottom-6 left-[var(--gutter)] text-ash">Vanta Sigil — Index 00</span>
    </motion.div>
  );
}

export default function Intro() {
  const reduce = useReducedMotion();
  // "check" = first paint (plain cover, avoids flashing the hero), then
  // "loading" (ritual preloader, first visit only) or straight to "done".
  const [phase, setPhase] = useState<"check" | "loading" | "done">("check");
  const [ready, setReady] = useState(false);
  const [frame, setFrame] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("vs-intro") === "1";
    } catch {}
    const id = requestAnimationFrame(() => {
      if (seen || reduce) {
        setPhase("done");
        setReady(true);
      } else setPhase("loading");
    });
    return () => cancelAnimationFrame(id);
  }, [reduce]);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem("vs-intro", "1");
    } catch {}
    setPhase("done");
    setTimeout(() => setReady(true), 250);
  }, []);

  // slow campaign loop (stand-in for a video loop)
  useEffect(() => {
    if (!ready) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), 6500);
    return () => clearInterval(id);
  }, [ready]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <>
      {phase === "check" && <div className="fixed inset-0 z-[80] bg-ink" aria-hidden />}
      <AnimatePresence>{phase === "loading" && <Loader onDone={finish} />}</AnimatePresence>

      <section
        ref={ref}
        id="intro"
        data-section="01 — Intro"
        className="grain relative h-[100svh] min-h-[560px] overflow-hidden bg-ink"
      >
        {/* campaign frames */}
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={frame}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.14 }}
                animate={{ scale: ready ? 1 : 1.14 }}
                transition={{ duration: 9, ease: "linear" }}
              >
                {FRAMES[frame].video ? (
                  <VideoFrame f={FRAMES[frame]} play={!reduce} />
                ) : FRAMES[frame].contain ? (
                  // logo frame: whole mark on black, above the title, never cropped
                  <div className="absolute inset-x-[var(--gutter)] bottom-[24vh] top-[34vh] md:inset-x-[18vw] md:bottom-[34vh] md:top-[12vh]">
                    <Image src={FRAMES[frame].src} alt="Sigilo Vanta Sigil" fill sizes="(min-width:768px) 64vw, 92vw" className="object-contain" />
                  </div>
                ) : (
                  <Image
                    src={FRAMES[frame].src}
                    alt=""
                    fill
                    preload={frame === 0}
                    sizes="100vw"
                    className="object-cover"
                    style={{
                      objectPosition: FRAMES[frame].pos,
                      filter: `grayscale(0.35) contrast(1.08) brightness(${FRAMES[frame].brightness})`,
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,10,0.55)_0%,rgba(11,11,10,0)_30%,rgba(11,11,10,0)_55%,rgba(11,11,10,0.9)_100%)]" />
        </motion.div>


        {/* top-left program line */}
        <motion.div
          style={{ opacity: fade }}
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="absolute left-[var(--gutter)] top-[22vh] md:top-[26vh]"
        >
          <p className="t-label max-w-[22ch] text-bone/80">
            Contemporary art
            <br />/ Tattoo
            <br />/ Apparel
            <br />/ Objects
          </p>
        </motion.div>

        {/* vertical motto */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 1.1 }}
          className="t-label absolute right-[var(--gutter)] top-1/2 hidden -translate-y-1/2 text-bone/80 [writing-mode:vertical-rl] md:block"
        >
          Built with intention. &nbsp;•●•
        </motion.p>

        {/* giant title */}
        <motion.h1
          style={{ y: titleY }}
          className="t-display absolute inset-x-0 bottom-[8vh] flex flex-col items-center whitespace-nowrap text-[12.4vw] text-bone md:bottom-[5vh] md:flex-row md:justify-center md:gap-[0.4em] md:text-[7.4vw]"
          aria-label="Vanta Sigil"
        >
          {TITLE.map((word, w) => (
            <span key={word} className="flex" aria-hidden>
              {word.split("").map((c, i) => (
                <span key={i} className="inline-block overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "102%" }}
                    animate={{ y: ready ? "0%" : "102%" }}
                    transition={{ duration: 1.5, delay: 0.1 + (w * 5 + i) * 0.05, ease }}
                  >
                    {c}
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </motion.h1>

        {/* bottom technical line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="absolute inset-x-[var(--gutter)] bottom-3 flex items-center justify-between"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={frame}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="t-label text-ash"
            >
              Fig. 0{frame + 1}/0{FRAMES.length} — {FRAMES[frame].cap}
            </motion.span>
          </AnimatePresence>
          <span className="t-label flex items-center gap-3 text-ash">
            Scroll
            <span className="relative block h-px w-10 overflow-hidden bg-smoke">
              <motion.span
                className="absolute inset-y-0 left-0 w-1/2 bg-bone"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </span>
          <span className="t-label hidden text-ash md:inline">BA — 34°36′S 58°22′W</span>
        </motion.div>
      </section>
    </>
  );
}
