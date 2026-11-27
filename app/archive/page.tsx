import type { Metadata } from "next";
import ArchiveView from "./ArchiveView";
import Footer from "../components/Footer";
import type { Category } from "../data/archive";

export const metadata: Metadata = { title: "Archive" };

export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { cat } = await searchParams;
  const initial = (typeof cat === "string" ? cat : "all") as Category | "all";
  return (
    <main>
      <ArchiveView initial={initial} />
      <Footer />
    </main>
  );
}
