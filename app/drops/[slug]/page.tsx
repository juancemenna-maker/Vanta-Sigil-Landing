import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { drops, getDrop, pieces } from "@/app/data/archive";
import Footer from "@/app/components/Footer";
import DropView from "./DropView";

export function generateStaticParams() {
  return drops.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDrop((await params).slug);
  return d ? { title: `Drop ${d.number} — ${d.title}` } : {};
}

export default async function DropPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const drop = getDrop(slug);
  if (!drop) notFound();
  const items = pieces.filter((p) => p.drop === drop.slug);
  const i = drops.findIndex((d) => d.slug === slug);
  // no wrap-around: the last drop ends the sequence instead of looping back
  const next = i < drops.length - 1 ? drops[i + 1] : null;
  return (
    <main>
      <DropView drop={drop} items={items} next={next} position={i + 1} total={drops.length} />
      <Footer />
    </main>
  );
}
