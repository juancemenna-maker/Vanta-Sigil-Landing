import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categoryLabels, getDrop, getPiece, PAYMENT_LINK, pieces, statusLabels, WHATSAPP } from "@/app/data/archive";
import { StatusDot } from "@/app/components/ui";
import Footer from "@/app/components/Footer";
import PieceGallery from "./PieceGallery";

export function generateStaticParams() {
  return pieces.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = getPiece((await params).id);
  return p ? { title: `${p.code} ${p.title}` } : {};
}

export default async function PiecePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getPiece(id);
  if (!p) notFound();

  const drop = p.drop ? getDrop(p.drop) : undefined;
  const idx = pieces.findIndex((x) => x.id === p.id);
  const next = idx < pieces.length - 1 ? pieces[idx + 1] : null;
  const prev = idx > 0 ? pieces[idx - 1] : null;
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola! Me interesa ${p.code} — ${p.title}.`)}`;
  const buyable = p.status === "available" && p.price?.startsWith("$");

  return (
    <main>
      <section data-section={`${p.code}`} className="grid min-h-screen grid-cols-12 gap-x-[var(--gutter)] bg-ink px-[var(--gutter)] pb-24 pt-28">
        <div className="col-span-12 md:col-span-7">
          <PieceGallery images={p.images} title={p.title} />
        </div>

        <aside className="col-span-12 mt-10 md:col-span-4 md:col-start-9 md:mt-0">
          <div className="md:sticky md:top-28">
            <Link href={`/archive?cat=${p.category}`} className="t-label link-line text-ash">
              ← Archive / {categoryLabels[p.category]}
            </Link>
            <p className="t-label mt-10 text-ash">{p.code}</p>
            <h1 className="t-display mt-2 text-[16vw] md:text-[5.6vw]">{p.title}</h1>

            <dl className="mt-10 grid grid-cols-3 gap-y-3 border-t border-smoke pt-4">
              <dt className="t-label text-ash">Edición</dt>
              <dd className="t-label col-span-2">{p.edition}</dd>
              {p.medium && (
                <>
                  <dt className="t-label text-ash">Técnica</dt>
                  <dd className="t-label col-span-2">{p.medium}</dd>
                </>
              )}
              <dt className="t-label text-ash">Año</dt>
              <dd className="t-label col-span-2">{p.year}</dd>
              {drop && (
                <>
                  <dt className="t-label text-ash">Drop</dt>
                  <dd className="t-label col-span-2">
                    <Link className="link-line" href={`/drops/${drop.slug}`}>{drop.number} — {drop.title}</Link>
                  </dd>
                </>
              )}
              <dt className="t-label text-ash">Estado</dt>
              <dd className="col-span-2"><StatusDot status={p.status} label={statusLabels[p.status]} /></dd>
            </dl>

            {p.note && <p className="t-body mt-8">{p.note}</p>}

            <div className="mt-10 border-t border-smoke pt-6">
              <div className="flex items-baseline justify-between">
                <span className="t-label text-ash">Precio</span>
                <span className="t-wide text-[22px]">{p.price ?? "—"}</span>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                {buyable && (
                  <a href={PAYMENT_LINK} target="_blank" rel="noopener noreferrer" className="t-label flex justify-between bg-bone px-6 py-4 text-ink transition hover:bg-white">
                    Adquirir <span>→</span>
                  </a>
                )}
                {p.status === "available" && !buyable && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="t-label flex justify-between bg-bone px-6 py-4 text-ink transition hover:bg-white">
                    {p.category === "flash" ? "Reservar diseño" : "Consultar pieza"} <span>→</span>
                  </a>
                )}
                {p.status === "upcoming" && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="t-label flex justify-between border border-bone px-6 py-4 transition hover:bg-bone hover:text-ink">
                    Avisarme cuando salga <span>→</span>
                  </a>
                )}
                {(p.status === "sold" || p.status === "reserved") && (
                  <p className="t-label border border-smoke px-6 py-4 text-ash">
                    {p.status === "sold" ? "Esta pieza ya encontró su lugar. Queda en el archivo." : "Pieza reservada."}
                  </p>
                )}
                <a href={wa} target="_blank" rel="noopener noreferrer" className="t-label link-line self-start text-ash">
                  Preguntar por WhatsApp
                </a>
              </div>
              <p className="t-label mt-8 text-ash">Envíos a todo el país. Cada pieza incluye certificado numerado.</p>
            </div>
          </div>
        </aside>
      </section>

      <nav className="grid grid-cols-2 border-y border-smoke bg-ink">
        <Link href={prev ? `/archive/${prev.id}` : "/archive"} className="group border-r border-smoke px-[var(--gutter)] py-10">
          <span className="t-label text-ash">← {prev ? prev.code : "Inicio del archivo"}</span>
          <span className="t-display mt-2 block text-[7vw] transition group-hover:-translate-x-2 md:text-[3.5vw]">{prev ? prev.title : "Archive"}</span>
        </Link>
        <Link href={next ? `/archive/${next.id}` : "/archive"} className="group px-[var(--gutter)] py-10 text-right">
          <span className="t-label text-ash">{next ? next.code : "Fin del archivo"} →</span>
          <span className="t-display mt-2 block text-[7vw] transition group-hover:translate-x-2 md:text-[3.5vw]">{next ? next.title : "Archive"}</span>
        </Link>
      </nav>
      <Footer />
    </main>
  );
}
