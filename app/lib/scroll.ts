import type Lenis from "lenis";

let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (instance = l);
export const getLenis = () => instance;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  if (instance) instance.scrollTo(el, { duration: 1.8 });
  else el.scrollIntoView({ behavior: "smooth" });
  return true;
}
