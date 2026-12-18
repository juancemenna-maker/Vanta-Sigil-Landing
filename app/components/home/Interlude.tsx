"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Cinematic transition that never holds the scroll: the image travels with the
 * page and opens from a framed crop to full screen while it rises into view.
 */
export default function Interlude({
  src,
  top,
  bottom,
  caption,
  position = "50% 50%",
}: {
  src: string;
  top: string;
  bottom: string;
  caption: string;
  position?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // 0 = section top enters at the bottom of the screen, 1 = section fills the screen
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const inset = useTransform(p, [0.1, 1], [26, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 1.15}% ${v}% ${v * 1.15}%)`);
  const scale = useTransform(p, [0, 1], [1.2, 1]);
  // the two lines read together while the frame is small, then part as it opens
  const topY = useTransform(p, [0.35, 1], ["0vh", "-7vh"]);
  const botY = useTransform(p, [0.35, 1], ["0vh", "9vh"]);
  const txtOpacity = useTransform(p, [0.78, 1], [1, 0]);
  const capOpacity = useTransform(p, [0.85, 1], [0, 1]);

  return (
    <section ref={ref} className="relative h-[100svh] overflow-hidden bg-ink">
      <motion.div style={reduce ? undefined : { clipPath: clip }} className="absolute inset-0">
        <motion.div style={reduce ? undefined : { scale }} className="absolute inset-0">
          <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: position, filter: "brightness(0.75) contrast(1.05)" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,10,0.55)_0%,rgba(11,11,10,0)_45%)]" />
        </motion.div>
      </motion.div>

      <motion.p
        style={reduce ? undefined : { y: topY, opacity: txtOpacity }}
        className="t-display absolute inset-x-0 top-[12vh] text-center text-[6.5vw] text-bone [text-shadow:0_0_40px_rgba(11,11,10,0.55)]"
      >
        {top}
      </motion.p>
      <motion.p
        style={reduce ? undefined : { y: botY, opacity: txtOpacity }}
        className="t-display absolute inset-x-0 top-[calc(12vh+6.6vw)] text-center text-[6.5vw] text-bone [text-shadow:0_0_40px_rgba(11,11,10,0.55)]"
      >
        {bottom}
      </motion.p>
      <motion.p style={reduce ? undefined : { opacity: capOpacity }} className="t-label absolute bottom-4 left-[var(--gutter)] text-bone">
        {caption}
      </motion.p>
    </section>
  );
}
