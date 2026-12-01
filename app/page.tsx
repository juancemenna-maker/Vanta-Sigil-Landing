import Intro from "./components/home/Intro";
import Manifesto from "./components/home/Manifesto";
import Language from "./components/home/Language";
import Interlude from "./components/home/Interlude";
import Apparel from "./components/home/Apparel";
import Drops from "./components/home/Drops";
import Tattoo from "./components/home/Tattoo";
import Sound from "./components/home/Sound";
import Footer from "./components/Footer";

// Rhythm: cinematic → minimal → dense → cinematic → dense/horizontal → structured → editorial → minimal
export default function Home() {
  return (
    <main>
      <Intro />
      <Manifesto />
      <Language />
      <Interlude
        src="/images/objects/vanta_hoodie_closeup.webp"
        top="The body"
        bottom="as archive"
        caption="Fig. 03.0 — Sigil Hoodie. Bordado y lavandina sobre frisa."
        position="50% 35%"
      />
      <Apparel />
      <Drops />
      <Tattoo />
      <Sound />
      <Footer />
    </main>
  );
}
