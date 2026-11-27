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
        src="/images/objects/elephants_shirt_back.webp"
        top="The body"
        bottom="as archive"
        caption="Fig. 03.0 — Elephants shirt, espalda. Lavandina sobre algodón."
        position="50% 40%"
      />
      <Apparel />
      <Drops />
      <Tattoo />
      <Sound />
      <Footer />
    </main>
  );
}
