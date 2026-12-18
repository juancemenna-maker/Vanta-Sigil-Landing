import Link from "next/link";

export default function Success() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="t-label text-ash">•●•</p>
      <h1 className="t-display mt-6 text-[9vw] md:text-[4.5vw]">Recibido</h1>
      <p className="t-body mx-auto mt-6 text-center">Gracias. Tu pieza ya está en camino a su lugar. Te escribimos con los detalles del envío.</p>
      <a href="/downloads/print-pack.zip" download className="t-label mt-10 bg-bone px-6 py-4 text-ink">Descargar print</a>
      <Link href="/archive" className="t-label link-line mt-6 text-ash">Volver al archive</Link>
    </main>
  );
}
