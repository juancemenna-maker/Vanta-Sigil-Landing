import Link from "next/link";
import { WHATSAPP } from "@/app/data/archive";

/** Shared layout for the pages Mercado Pago returns to after a payment. */
export default function PaymentStatus({ title, text, waText }: { title: string; text: string; waText: string }) {
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waText)}`;
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="t-label text-ash">•●•</p>
      <h1 className="t-display mt-6 text-[18vw] md:text-[9vw]">{title}</h1>
      <p className="t-body mx-auto mt-6 max-w-md text-center">{text}</p>
      <a href={wa} target="_blank" rel="noopener noreferrer" className="t-label mt-10 bg-bone px-6 py-4 text-ink transition hover:bg-white">
        Consultar disponibilidad →
      </a>
      <Link href="/archive" className="t-label link-line mt-6 text-ash">Volver al archivo</Link>
    </main>
  );
}
