import Link from "next/link";
import { EMAIL, INSTAGRAM, WHATSAPP } from "@/app/data/archive";

export default function Footer() {
  return (
    <footer id="contact" data-section="08 — Contact" className="relative overflow-hidden bg-ink px-[var(--gutter)] pt-32">
      <div className="grid grid-cols-12 gap-y-12 border-t border-smoke pt-6">
        <div className="col-span-12 md:col-span-5">
          <p className="t-label text-ash">08 / Contact</p>
          <p className="t-wide mt-10 text-[clamp(22px,2.6vw,40px)] leading-[1.1]">
            Built with
            <br />
            intention.
          </p>
        </div>
        <div className="col-span-6 md:col-span-2 md:col-start-7">
          <p className="t-label mb-4 text-ash">Contacto</p>
          <ul className="t-label space-y-2">
            <li><a className="link-line" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a className="link-line" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a className="link-line" href={`mailto:${EMAIL}`}>Email</a></li>
          </ul>
        </div>
        <div className="col-span-6 md:col-span-2">
          <p className="t-label mb-4 text-ash">Navegar</p>
          <ul className="t-label space-y-2">
            <li><Link className="link-line" href="/archive">Archive</Link></li>
            <li><Link className="link-line" href="/drops/002-concrete">Drop 002</Link></li>
            <li><Link className="link-line" href="/#tattoo">Tattoo — turnos</Link></li>
          </ul>
        </div>
        <div className="col-span-12 md:col-span-2 md:text-right">
          <p className="t-label text-ash">Buenos Aires — AR</p>
          <p className="t-label text-ash">34°36′S 58°22′W</p>
        </div>
      </div>

      <div className="relative mt-24 select-none" aria-hidden>
        <p className="t-display whitespace-nowrap text-center text-[21.5vw] leading-[0.72] text-bone">Vanta Sigil</p>
      </div>
      <div className="flex justify-between py-4">
        <span className="t-label text-ash">•●•</span>
        <span className="t-label text-ash">© 2026 Vanta Sigil — Mockup v1</span>
        <span className="t-label text-ash">+</span>
      </div>
    </footer>
  );
}
