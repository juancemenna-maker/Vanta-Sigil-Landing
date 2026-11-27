"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { setLenis, getLenis } from "@/app/lib/scroll";

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    setLenis(lenis);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // reset scroll on route change, honour hashes (/#apparel)
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const l = getLenis();
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (!el) return;
        if (l) l.scrollTo(el, { immediate: true });
        else el.scrollIntoView();
      }, 60);
    } else {
      if (l) l.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
