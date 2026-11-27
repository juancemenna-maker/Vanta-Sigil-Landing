import { redirect } from "next/navigation";

// Legacy route → new archive
const map: Record<string, string> = { indumentaria: "apparel", prints: "prints", objetos: "objects", joyeria: "objects" };

export default async function Legacy({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  redirect(`/archive?cat=${map[categoria] ?? "all"}`);
}
