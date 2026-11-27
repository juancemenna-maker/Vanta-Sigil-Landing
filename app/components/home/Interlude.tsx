"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Cinematic transition: a framed image opens to full screen as you scroll. */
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
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const inset = useTransform(p, [0, 0.55], [28, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 1.15}% ${v}% ${v * 1.15}%)`);
  const scale = useTransform(p, [0, 0.7], [1.25, 1]);
  const topY = useTransform(p, [0, 0.6], ["0vh", "-30vh"]);
  const botY = useTransform(p, [0, 0.6], ["0vh", "30vh"]);
  const txtOpacity = useTransform(p, [0.35, 0.6], [1, 0]);
  const capOpacity = useTransform(p, [0.55, 0.75], [0, 1]);

  return (
    <section ref={ref} className="relative h-[260vh] bg-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src={src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: position, filter: "brightness(0.75) contrast(1.05)" }} />
          </motion.div>
        </motion.div>

        <motion.p style={{ y: topY, opacity: txtOpacity }} className="t-display absolute inset-x-0 top-[9vh] text-center text-[13vw] text-bone mix-blend-difference">
          {top}
        </motion.p>
        <motion.p style={{ y: botY, opacity: txtOpacity }} className="t-display absolute inset-x-0 bottom-[9vh] text-center text-[13vw] text-bone mix-blend-difference">
          {bottom}
        </motion.p>
        <motion.p style={{ opacity: capOpacity }} className="t-label absolute bottom-4 left-[var(--gutter)] text-bone">
          {caption}
        </motion.p>
      </div>
    </section>
  );
}
