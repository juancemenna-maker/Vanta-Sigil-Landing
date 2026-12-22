import Intro from "./components/home/Intro";
import Manifesto from "./components/home/Manifesto";
import Language from "./components/home/Language";
import Interlude from "./components/home/Interlude";
import Apparel from "./components/home/Apparel";
import Drops from "./components/home/Drops";
import Process from "./components/home/Process";
import Tattoo, { BookingSection } from "./components/home/Tattoo";
import Footer from "./components/Footer";

// Story: manifesto → sign → body → skin → cloth → process → drops → available → booking
export default function Home() {
  return (
    <main>
      <Intro />
      <Manifesto />
      <Language />
      <Interlude
        src="/images/objects/chakras_espalda.webp"
        top="El cuerpo"
        bottom="como archivo"
        caption="Fig. 03.0 — Chakras. Tatuaje sobre columna."
        position="50% 12%"
      />
      <Tattoo />
      <Apparel />
      <Process />
      <Drops />
      <BookingSection />
      <Footer />
    </main>
  );
}
