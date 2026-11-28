"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { setLenis, getLenis } from "@/app/lib/scroll";

function jumpTo(y: number) {
  const l = getLenis();
  l?.resize();
  window.scrollTo(0, y);
  l?.scrollTo(y, { immediate: true, force: true });
}

export default function SmoothScroll() {
  const pathname = usePathname();
  const popped = useRef(false);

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

  // remember scroll per page so browser "back" returns to the same spot
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const save = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        try {
          sessionStorage.setItem(`vs-scroll:${window.location.pathname}`, String(window.scrollY));
        } catch {}
      }, 120);
    };
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("popstate", onPop);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", save);
      window.removeEventListener("popstate", onPop);
    };
  }, [pathname]);

  // on route change: back/forward → restore; link with hash → go to section; else top
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    let restoreY: number | null = null;
    if (popped.current) {
      popped.current = false;
      try {
        restoreY = Number(sessionStorage.getItem(`vs-scroll:${pathname}`) || 0);
      } catch {}
    }
    if (restoreY === null && !hash) {
      jumpTo(0);
      return;
    }
    // The home grows after mount (measured horizontal track, sticky sections), so
    // jump once layout settles and again as a safety net. Lenis must re-read the
    // page height first or it clamps the target to the old, shorter page.
    const run = () => {
      if (restoreY !== null) return jumpTo(restoreY);
      const el = document.getElementById(hash);
      if (el) jumpTo(el.getBoundingClientRect().top + window.scrollY);
    };
    const ids = [setTimeout(run, 120), setTimeout(run, 450)];
    return () => ids.forEach(clearTimeout);
  }, [pathname]);

  return null;
}
