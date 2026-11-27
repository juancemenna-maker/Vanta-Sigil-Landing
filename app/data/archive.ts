// VANTA SIGIL — single source of truth for the mockup.
// NOTE: everything marked `// MOCK` is placeholder data to validate the
// experience (dates, editions, statuses, materials). Replace with real info.

export const PAYMENT_LINK = "https://link.mercadopago.com.ar/vantasigilproduct";
export const WHATSAPP = "5491167339927";
export const INSTAGRAM = "https://instagram.com/vantasigil";
export const EMAIL = "juancemenna@gmail.com";

export type Category = "apparel" | "prints" | "objects" | "flash";
export type Status = "available" | "reserved" | "sold" | "upcoming";

export const categoryLabels: Record<Category, string> = {
  apparel: "Apparel",
  prints: "Prints",
  objects: "Objects",
  flash: "Flash",
};

export const statusLabels: Record<Status, string> = {
  available: "Disponible",
  reserved: "Reservada",
  sold: "Ida",
  upcoming: "Próximamente",
};

export interface Piece {
  id: string; // url slug
  code: string; // archival code
  title: string;
  category: Category;
  drop?: string; // drop slug
  year: string;
  edition: string; // "1/1", "ED. 30"
  medium: string;
  price?: string;
  status: Status;
  images: string[];
  note?: string;
}

const o = (f: string) => `/images/objects/${f}`;

export const pieces: Piece[] = [
  // ── APPAREL ─────────────────────────────────────────────
  {
    id: "alien-tech-shirt",
    code: "VS—AP—001",
    title: "Alien Tech Shirt",
    category: "apparel",
    drop: "001-alien-tech",
    year: "2026",
    edition: "1/1",
    medium: "Lavandina y pintura textil sobre algodón", // MOCK
    status: "sold", // MOCK
    images: [o("drop001_alientech_shirt.webp")],
    note: "Intervención manual. Cada trazo es irrepetible.",
  },
  {
    id: "elephants-shirt",
    code: "VS—AP—002",
    title: "Elephants Shirt",
    category: "apparel",
    drop: "001-alien-tech",
    year: "2026",
    edition: "1/1",
    medium: "Serigrafía + lavandina sobre algodón pesado", // MOCK
    status: "available", // MOCK
    price: "Consultar",
    images: [o("elephants_shirt_back.webp"), o("elephants.webp")],
  },
  {
    id: "acid-shorts",
    code: "VS—AP—003",
    title: "Acid Shorts",
    category: "apparel",
    drop: "001-alien-tech",
    year: "2026",
    edition: "1/1",
    medium: "Teñido ácido sobre gabardina", // MOCK
    status: "reserved", // MOCK
    images: [o("acid_shorts.webp")],
  },
  {
    id: "vanta-hoodie",
    code: "VS—AP—004",
    title: "Sigil Hoodie",
    category: "apparel",
    drop: "002-concrete",
    year: "2026",
    edition: "1/1",
    medium: "Bordado + lavandina sobre frisa", // MOCK
    status: "upcoming",
    images: [o("vantahoodie.webp"), o("vanta_hoodie_closeup.webp"), o("vanta_full_concept.webp")],
  },
  {
    id: "vanta-pants",
    code: "VS—AP—005",
    title: "Wide Pants",
    category: "apparel",
    drop: "002-concrete",
    year: "2026",
    edition: "1/1",
    medium: "Denim lavado e intervenido", // MOCK
    status: "upcoming",
    images: [o("vanta_pants_closeup.webp"), o("vanta_full_concept.webp")],
  },

  // ── PRINTS ──────────────────────────────────────────────
  {
    id: "arab-print",
    code: "VS—PR—001",
    title: "Arab Print",
    category: "prints",
    drop: "000-black-signal",
    year: "2026",
    edition: "ED. 30", // MOCK
    medium: "Giclée sobre papel algodón", // MOCK
    price: "$15.000",
    status: "available",
    images: [o("black_grey_arabprint.webp")],
  },
  {
    id: "metal-elephants",
    code: "VS—PR—002",
    title: "Metal Elephants",
    category: "prints",
    drop: "000-black-signal",
    year: "2026",
    edition: "ED. 30", // MOCK
    medium: "Giclée sobre papel algodón", // MOCK
    price: "$15.000",
    status: "available",
    images: [o("metal_elephants.webp")],
  },
  {
    id: "ancient-tech",
    code: "VS—PR—003",
    title: "Ancient Tech",
    category: "prints",
    drop: "000-black-signal",
    year: "2026",
    edition: "ED. 30", // MOCK
    medium: "Giclée sobre papel algodón", // MOCK
    status: "sold", // MOCK
    images: [o("black_ancient_tech.webp")],
  },
  {
    id: "street-poster",
    code: "VS—PR—004",
    title: "Japanese Street Poster",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: "ED. 50", // MOCK
    medium: "Print digital, A3", // MOCK
    price: "$15.000",
    status: "available",
    images: [o("bunniesstreet.webp")],
  },
  {
    id: "bunnies-japanese",
    code: "VS—PR—005",
    title: "1312 — Sakura",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: "ED. 50", // MOCK
    medium: "Print digital, A3", // MOCK
    status: "available", // MOCK
    price: "$15.000",
    images: [o("bunniesjapanese.webp")],
  },
  {
    id: "bunnies-candy",
    code: "VS—PR—006",
    title: "1312 — Candy",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: "ED. 50", // MOCK
    medium: "Print digital, A3", // MOCK
    status: "sold", // MOCK
    images: [o("bunniescandy.webp")],
  },
  {
    id: "bunnies-acid",
    code: "VS—PR—007",
    title: "1312 — Acid",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: "ED. 50", // MOCK
    medium: "Print digital, A3", // MOCK
    status: "available", // MOCK
    price: "$15.000",
    images: [o("bunniescyberpunk(1).webp")],
  },
  {
    id: "y2k",
    code: "VS—PR—008",
    title: "1312 — Y2K",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: "ED. 50", // MOCK
    medium: "Print digital, A3", // MOCK
    status: "available", // MOCK
    price: "$15.000",
    images: [o("y2k.webp")],
  },
  {
    id: "thailand-want-to-do",
    code: "VS—PR—009",
    title: "Thailand — Want To Do",
    category: "prints",
    year: "2026",
    edition: "ED. 20", // MOCK
    medium: "Tinta sobre periódico tailandés, reproducción", // MOCK
    status: "available", // MOCK
    price: "Consultar",
    images: [o("THAILAND-WANTODO.webp"), o("wantodos.30.5.webp")],
  },

  // ── FLASH ───────────────────────────────────────────────
  {
    id: "flash-01",
    code: "VS—FL—001",
    title: "Flash Sheet 01",
    category: "flash",
    year: "2026",
    edition: "1/1 por diseño",
    medium: "Flash para tatuar — cada diseño se tatúa una sola vez",
    status: "available",
    price: "Reservar",
    images: [o("flashsheet1.webp")],
  },
  {
    id: "flash-02",
    code: "VS—FL—002",
    title: "Flash Sheet 02",
    category: "flash",
    year: "2026",
    edition: "1/1 por diseño",
    medium: "Flash para tatuar — cada diseño se tatúa una sola vez",
    status: "available",
    price: "Reservar",
    images: [o("sheet.webp")],
  },
  {
    id: "want-to-do",
    code: "VS—FL—003",
    title: "Want To Do",
    category: "flash",
    year: "2026",
    edition: "1/1 por diseño",
    medium: "Flash para tatuar",
    status: "available",
    price: "Reservar",
    images: [o("varios_wantodo.webp")],
  },
  {
    id: "sigil-studies",
    code: "VS—FL—004",
    title: "Sigil Studies",
    category: "flash",
    year: "2026",
    edition: "1/1 por diseño",
    medium: "Escritura automática, tinta",
    status: "available",
    price: "Reservar",
    images: [o("moresigils.webp"), o("sheet2.webp")],
  },
  {
    id: "bunnies-flash",
    code: "VS—FL—005",
    title: "Characters Flash",
    category: "flash",
    year: "2026",
    edition: "1/1 por diseño",
    medium: "Flash para tatuar",
    status: "sold", // MOCK
    images: [o("flashsheet2.webp")],
  },

  // ── OBJECTS ─────────────────────────────────────────────
  {
    id: "drop-box",
    code: "VS—OB—001",
    title: "Drop Box",
    category: "objects",
    drop: "002-concrete",
    year: "2026",
    edition: "ED. 12", // MOCK
    medium: "Caja serigrafiada, sello y lacre", // MOCK
    status: "upcoming",
    images: [o("vanta_boxes_closeup.webp"), o("vanta_photo_studio_staff.webp")],
  },
];

export const getPiece = (id: string) => pieces.find((p) => p.id === id);

// ── DROPS ─────────────────────────────────────────────────
// Each drop has its own art direction ("theme") so it reads as a distinct release
// while staying inside the same system.

export type DropTheme = "forest" | "concrete" | "paper" | "signal";

export interface Drop {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  date: string;
  status: "archived" | "live" | "upcoming";
  releaseAt?: string; // ISO, for upcoming countdown
  theme: DropTheme;
  cover: string;
  gallery: string[];
  statement: string;
}

export const drops: Drop[] = [
  {
    slug: "002-concrete",
    number: "002",
    title: "Concrete",
    subtitle: "Next drop",
    date: "12.2026", // MOCK
    status: "upcoming",
    releaseAt: "2026-12-20T21:00:00-03:00", // MOCK
    theme: "concrete",
    cover: o("vantahoodie.webp"),
    gallery: [
      o("vanta_full_concept.webp"),
      o("vanta_hoodie_closeup.webp"),
      o("vanta_pants_closeup.webp"),
      o("vanta_boxes_closeup.webp"),
      o("vanta_photo_studio_staff.webp"),
    ],
    statement:
      "Piezas pesadas, superficies lavadas, estructuras que se sostienen solas. Una cápsula pensada como arquitectura para el cuerpo.", // MOCK
  },
  {
    slug: "001-alien-tech",
    number: "001",
    title: "Alien Tech",
    subtitle: "First apparel drop",
    date: "2026", // MOCK
    status: "archived",
    theme: "forest",
    cover: o("drop001_alientech_shirt.webp"),
    gallery: [o("elephants_shirt_back.webp"), o("acid_shorts.webp"), o("elephants.webp")],
    statement:
      "Tecnología antigua leída como si viniera de otro lugar. Prendas intervenidas a mano, una por una, sin molde.", // MOCK
  },
  {
    slug: "1312-series",
    number: "P—01",
    title: "1312",
    subtitle: "Print series",
    date: "2026", // MOCK
    status: "live",
    theme: "paper",
    cover: o("bunniesstreet.webp"),
    gallery: [o("bunniesjapanese.webp"), o("bunniescandy.webp"), o("bunniescyberpunk(1).webp"), o("y2k.webp")],
    statement:
      "Personajes propios en loop. Una serie de prints que toma el lenguaje del sticker, la calle y el arcade.", // MOCK
  },
  {
    slug: "000-black-signal",
    number: "P—00",
    title: "Black Signal",
    subtitle: "Print series",
    date: "2026", // MOCK
    status: "live",
    theme: "signal",
    cover: o("metal_elephants.webp"),
    gallery: [o("black_grey_arabprint.webp"), o("black_ancient_tech.webp"), o("metal_elephants.webp")],
    statement:
      "Simetrías, caligrafías inventadas y estructuras que parecen máquinas rituales. Gris sobre negro.", // MOCK
  },
];

export const getDrop = (slug: string) => drops.find((d) => d.slug === slug);

// ── TATTOO ────────────────────────────────────────────────

const w = (f: string) => `/images/works/${f}`;

export const tattoos = [
  { src: w("chakras.webp"), title: "Chakras", zone: "Columna" },
  { src: w("spiral.webp"), title: "Spiral", zone: "Espalda" },
  { src: w("alacran.webp"), title: "Alacrán", zone: "Costillas" },
  { src: w("sigil-alberto.webp"), title: "Sigil", zone: "Antebrazo" },
  { src: w("backsigil.webp"), title: "Back Sigil", zone: "Columna" },
  { src: w("kohsamui.webp"), title: "Koh Samui", zone: "Gemelo" },
  { src: w("handsigil.webp"), title: "Hand Sigil", zone: "Mano" },
  { src: w("mushroom.webp"), title: "Mushroom", zone: "Gemelo" },
  { src: w("bunnie.jpeg"), title: "Bunnie", zone: "Antebrazo" },
  { src: w("khangi.webp"), title: "Khangi", zone: "Rodilla" },
  { src: w("mc-employee.webp"), title: "Character", zone: "Antebrazo" },
];

// ── SOUND ─────────────────────────────────────────────────
// MOCK — placeholder transmissions to test the music layer.
export const transmissions = [
  { n: "T—03", title: "Ritual Machinery", genre: "Tekno", len: "62:10" },
  { n: "T—02", title: "Concrete Frequencies", genre: "Darkpsy", len: "74:42" },
  { n: "T—01", title: "Sigil Session 01", genre: "Industrial", len: "58:03" },
];
