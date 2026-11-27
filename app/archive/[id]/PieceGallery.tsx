"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { RegMarks } from "@/app/components/ui";

export default function PieceGallery({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);

  return (
    <div>
      <button onClick={() => setZoom(true)} className="relative block aspect-[4/5] w-full overflow-hidden bg-ink-2" aria-label="Ampliar imagen">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image src={images[i]} alt={title} fill preload sizes="(min-width:768px) 58vw, 100vw" className="object-contain" />
          </motion.div>
        </AnimatePresence>
        <RegMarks inset={12} />
      </button>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.map((src, k) => (
            <button key={src} onClick={() => setI(k)} aria-label={`Imagen ${k + 1}`} className={`relative h-20 w-16 overflow-hidden transition ${k === i ? "opacity-100" : "opacity-40 hover:opacity-80"}`}>
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
          <span className="t-label ml-auto self-end text-ash">
            {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
        </div>
      )}

      <AnimatePresence>
        {zoom && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
            className="fixed inset-0 z-[90] bg-ink"
            aria-label="Cerrar"
          >
            <Image src={images[i]} alt={title} fill sizes="100vw" className="object-contain p-6" />
            <span className="t-label absolute right-[var(--gutter)] top-5 text-ash">Cerrar ×</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
