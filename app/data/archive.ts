// VANTA SIGIL — single source of truth for the site.
// Synced with the content sheet ("Vanta Sigil — Contenido real").

export const PAYMENT_LINK = "https://link.mercadopago.com.ar/vantasigilproduct";
export const WHATSAPP = "5491167339927";
export const INSTAGRAM = "https://instagram.com/vantasigil";
export const EMAIL = "juancemenna@gmail.com";

export type Category = "apparel" | "prints" | "objects" | "flash";
export type Status = "available" | "reserved" | "sold" | "upcoming";

export const categoryLabels: Record<Category, string> = {
  apparel: "Ropa",
  prints: "Prints",
  objects: "Objetos",
  flash: "Flash",
};

export const statusLabels: Record<Status, string> = {
  available: "Disponible",
  reserved: "Reservada",
  sold: "Vendida",
  upcoming: "Próximamente",
};

// Where a piece appears besides the Archive (column "Mostrar en" of the content sheet).
export type Placement = "hero" | "apparel" | "language" | "featured";

export interface Piece {
  id: string; // url slug
  code: string; // archival code
  title: string;
  category: Category;
  drop?: string; // drop slug
  year: string;
  edition?: string; // "1/1"; prints have no edition until it is defined
  medium?: string;
  price?: string;
  status: Status;
  images: string[]; // first = main photo, the rest = details
  note?: string;
  show?: Placement[];
  hidden?: boolean; // "No mostrar": kept here for the record, never rendered
  heroPos?: string; // object-position for the full-screen intro
  heroOrder?: number; // order in the intro rotation (1 = first frame)
  heroBrightness?: number; // photos are dimmed for the title; artwork needs less
}

const o = (f: string) => `/images/objects/${f}`;
const ars = (n: number) => `$${n.toLocaleString("es-AR")}`;
const PRINT = 40000;
const PRINT_EDITION = "Serie de 30 — numeradas";

// Synced with the content sheet ("Vanta Sigil — Contenido real", tab Piezas).
const allPieces: Piece[] = [
  // ── APPAREL ─────────────────────────────────────────────
  {
    id: "solar-bleach",
    code: "VS—AP—008",
    title: "Solar Bleach",
    category: "apparel",
    year: "2026",
    edition: "1/1",
    medium: "Lavandina sobre gorra Adidas Originals vintage. Pincel fino y desteñido rústico.",
    price: ars(55000),
    status: "sold",
    // first = campaign look (intro + Apparel carousel), second = product shot
    images: [
      o("solar_bleach_look.webp"),
      o("solar_bleach.webp"),
      o("solar_bleach_retrato.webp"),
      o("solar_bleach_macro.webp"),
      o("solar_bleach_noche.webp"),
      o("solar_bleach_sol.webp"),
      o("solar_bleach_arriba.webp"),
    ],
    show: ["apparel", "featured"],
    heroOrder: 1,
  },
  {
    id: "alien-tech-shirt",
    code: "VS—AP—001",
    title: "Alien Tech Shirt",
    category: "apparel",
    drop: "001-alien-tech",
    year: "2026",
    edition: "1/1",
    medium: "Bordado sobre lino / algodón",
    status: "upcoming",
    images: [o("drop001_alientech_shirt.webp")],
    note: "Los sigilos nacieron como escritura automática sobre un canvas digital en blanco. Después se trasladaron a la tela y se bordaron: así quedó diseñada la prenda.",
    hidden: true, // "No salió"
  },
  {
    id: "buzo-sakyant-centiped",
    code: "VS—AP—006",
    title: "Buzo Sakyant Centiped",
    category: "apparel",
    year: "2026",
    edition: "1/1",
    medium: "Pintura para tela negra, aplicada a mano con aplicador punta aguja, freehand",
    status: "sold",
    note: "Mantras de protección originales — Old Thai Language.",
    images: [
      o("buzo_sakyant_centiped.webp"),
      o("buzo_sakyant_centiped_detalle1.webp"),
      o("buzo_sakyant_centiped_detalle2.webp"),
    ],
    show: ["apparel"],
  },
  {
    id: "gorra-vanished-mantras",
    code: "VS—AP—007",
    title: "Gorra Vanished Mantras",
    category: "apparel",
    year: "2026",
    edition: "1/1",
    medium: "Pintura para tela aplicada a mano alzada con aplicador punta aguja, sin stencil. Desteñido rústico.",
    status: "sold",
    images: [
      o("gorra_vanished_mantras.webp"),
      o("gorra_vanished_mantras_detalle1.webp"),
      o("gorra_vanished_mantras_detalle2.webp"),
    ],
    show: ["apparel"],
  },
  {
    id: "vanta-hoodie",
    code: "VS—AP—004",
    title: "Sigil Hoodie",
    category: "apparel",
    drop: "002-concrete",
    year: "2026",
    edition: "1/1",
    medium: "Bordado + lavandina sobre frisa",
    status: "sold",
    images: [o("vantahoodie.webp"), o("vanta_hoodie_closeup.webp"), o("vanta_full_concept.webp")],
    hidden: true,
  },
  {
    id: "elephants-shirt",
    code: "VS—AP—002",
    title: "Elephants Shirt",
    category: "apparel",
    drop: "001-alien-tech",
    year: "2026",
    edition: "1/1",
    medium: "Serigrafía + lavandina sobre algodón pesado",
    status: "available",
    images: [o("elephants_shirt_back.webp"), o("elephants.webp")],
    hidden: true,
  },
  {
    id: "acid-shorts",
    code: "VS—AP—003",
    title: "Acid Shorts",
    category: "apparel",
    drop: "001-alien-tech",
    year: "2026",
    edition: "1/1",
    medium: "Teñido ácido sobre gabardina",
    status: "reserved",
    images: [o("acid_shorts.webp")],
    hidden: true,
  },
  {
    id: "vanta-pants",
    code: "VS—AP—005",
    title: "Wide Pants",
    category: "apparel",
    drop: "002-concrete",
    year: "2026",
    edition: "1/1",
    medium: "Denim lavado e intervenido",
    status: "upcoming",
    images: [o("vanta_pants_closeup.webp"), o("vanta_full_concept.webp")],
    hidden: true,
  },

  // ── PRINTS ──────────────────────────────────────────────
  {
    id: "arab-print",
    code: "VS—PR—001",
    title: "Arab Print",
    category: "prints",
    drop: "000-black-signal",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Diseño digital impreso en papel 180 g",
    note: "Consultar medidas disponibles.",
    price: ars(PRINT),
    status: "available",
    images: [o("black_grey_arabprint.webp")],
    show: ["featured"],
  },
  {
    id: "metal-elephants",
    code: "VS—PR—002",
    title: "Metal Elephants",
    category: "prints",
    drop: "000-black-signal",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Diseño digital impreso en papel 180 g",
    note: "Consultar medidas disponibles.",
    price: ars(PRINT),
    status: "available",
    images: [o("metal_elephants.webp")],
    show: ["featured"],
  },
  {
    id: "street-poster",
    code: "VS—PR—004",
    title: "Japanese Street Poster",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Diseño digital impreso en papel 180 g",
    note: "Consultar medidas disponibles.",
    price: ars(PRINT),
    status: "available",
    images: [o("bunniesstreet.webp")],
    show: ["featured"],
  },
  {
    id: "bunnies-japanese",
    code: "VS—PR—005",
    title: "1312 — Sakura",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Diseño digital impreso en papel 180 g",
    note: "Consultar medidas disponibles.",
    price: ars(PRINT),
    status: "available",
    images: [o("bunniesjapanese.webp")],
  },
  {
    id: "y2k",
    code: "VS—PR—008",
    title: "1312 — Y2K",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Diseño digital impreso en papel 180 g",
    note: "Consultar medidas disponibles.",
    price: ars(PRINT),
    status: "available",
    images: [o("y2k.webp")],
  },
  {
    id: "thailand-want-to-do",
    code: "VS—PR—009",
    title: "Thailand — Want To Do",
    category: "prints",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Tinta Vanta Black",
    note: "Diseños originales de la comunidad Lanna, norte de Tailandia.",
    status: "available",
    price: "Consultar",
    images: [o("THAILAND-WANTODO.webp"), o("wantodos.30.5.webp")],
    show: ["language"],
  },
  {
    id: "ancient-tech",
    code: "VS—PR—003",
    title: "Ancient Tech",
    category: "prints",
    drop: "000-black-signal",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Diseño digital impreso en papel 180 g",
    note: "Consultar medidas disponibles.",
    status: "sold",
    images: [o("black_ancient_tech.webp")],
    // not listed as a piece, but the artwork stays in the Visual Language collage
    show: ["language"],
    hidden: true,
  },
  {
    id: "bunnies-candy",
    code: "VS—PR—006",
    title: "1312 — Candy",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Diseño digital impreso en papel 180 g",
    note: "Consultar medidas disponibles.",
    status: "sold",
    images: [o("bunniescandy.webp")],
    hidden: true,
  },
  {
    id: "bunnies-acid",
    code: "VS—PR—007",
    title: "1312 — Acid",
    category: "prints",
    drop: "1312-series",
    year: "2026",
    edition: PRINT_EDITION,
    medium: "Diseño digital impreso en papel 180 g",
    note: "Consultar medidas disponibles.",
    status: "available",
    images: [o("bunniescyberpunk(1).webp")],
    hidden: true,
  },

  // ── FLASH ───────────────────────────────────────────────
  {
    id: "flash-01",
    code: "VS—FL—001",
    title: "Flash Sheet 01",
    category: "flash",
    year: "2026",
    edition: "1/1 por diseño",
    medium: "Flash para tatuar: cada diseño se tatúa una sola vez",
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
    medium: "Flash para tatuar: cada diseño se tatúa una sola vez",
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
    show: ["language"],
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
    show: ["language"],
  },
  {
    id: "bunnies-flash",
    code: "VS—FL—005",
    title: "Characters Flash",
    category: "flash",
    year: "2026",
    edition: "1/1 por diseño",
    medium: "Flash para tatuar",
    status: "available",
    price: "Reservar",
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
    medium: "Caja serigrafiada, sello y lacre",
    note: "Así recibís tus piezas.",
    status: "upcoming",
    images: [o("vanta_boxes_closeup.webp"), o("vanta_photo_studio_staff.webp")],
  },
];

// Intro media that is not a piece (people wearing the work, process footage).
// `order` places it among the pieces marked "Portada" (their heroOrder).
// For a video, set `video: { mp4, webm }` and use its poster as `src`.
export const heroExtras: {
  src: string;
  cap: string;
  order: number;
  pos?: string;
  brightness?: number;
  contain?: boolean; // show the whole image (a logo), never cropped
  video?: { mp4: string; webm: string };
}[] = [
  {
    src: o("solar_bleach.webp"),
    cap: "VS—AP—008 — Solar Bleach",
    order: 1,
    pos: "50% 62%",
    brightness: 0.85,
  },
  {
    src: o("gorras_compradores.webp"),
    cap: "Gorras intervenidas, en uso",
    order: 2,
    pos: "50% 22%",
  },
  {
    src: o("solar_bleach_retrato.webp"),
    cap: "VS—AP—008 — Solar Bleach",
    order: 3,
    pos: "50% 18%",
    brightness: 0.82,
  },
  {
    src: "/images/brand/sigil_metal.webp",
    cap: "Vanta Sigil — sigil",
    order: 0, // opens the intro
    brightness: 1,
    contain: true,
  },
];

// ── PROCESOS ──────────────────────────────────────────────
export interface ProcessStep {
  stage: string;
  title: string;
  text: string;
  image?: string;
  video?: { mp4: string; webm: string };
  poster?: string;
}

const v = (name: string) => ({
  video: { mp4: `/video/${name}.mp4`, webm: `/video/${name}.webm` },
  poster: `/video/${name}_poster.jpg`,
});

export const processSteps: ProcessStep[] = [
  {
    stage: "Diseño",
    title: "Escritura sobre el cuerpo",
    text: "El diseño se dibuja sobre la forma de la pierna antes de tocar la piel.",
    image: "/images/process/diseno_pierna.webp",
  },
  {
    stage: "Piel",
    title: "Trazado",
    text: "La línea se adapta a la anatomía. Ningún diseño se repite.",
    ...v("tatuaje_trazado"),
  },
  {
    stage: "Tela",
    title: "Buzo Sakyant Centiped",
    text: "Pintura para tela negra, aplicador punta aguja. Trazo por trazo, a mano.",
    ...v("pintura_buzo_mano"),
  },
  {
    stage: "Entrega",
    title: "",
    text: "",
    image: "/images/process/entrega_bolsa.webp",
  },
];

/** Everything the site lists. Pieces marked "No mostrar" never render. */
export const pieces = allPieces.filter((p) => !p.hidden);
export const piecesIn = (place: Placement) => allPieces.filter((p) => p.show?.includes(place));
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
  status: "archived" | "live" | "vision";
  hidden?: boolean;
  theme: DropTheme;
  cover: string;
  gallery: string[];
  statement: string;
}

const allDrops: Drop[] = [
  {
    slug: "002-concrete",
    number: "002",
    title: "Concrete",
    subtitle: "Visión del próximo drop",
    date: "Sin fecha",
    status: "vision",
    theme: "concrete",
    cover: o("vantahoodie.webp"),
    gallery: [
      o("vanta_full_concept.webp"),
      o("vanta_hoodie_closeup.webp"),
      o("vanta_boxes_closeup.webp"),
      o("vanta_photo_studio_staff.webp"),
    ],
    statement:
      "Piezas pesadas, superficies lavadas. Una cápsula pensada como arquitectura para el cuerpo."
  },
  {
    slug: "001-alien-tech",
    number: "001",
    title: "Alien Tech",
    subtitle: "Primer drop de ropa",
    date: "2026",
    status: "archived",
    hidden: true, // its pieces never came out
    theme: "forest",
    cover: o("drop001_alientech_shirt.webp"),
    gallery: [],
    statement:
      "Tecnología antigua leída como si viniera de otro lugar. Prendas intervenidas a mano, una por una, sin molde.",
  },
  {
    slug: "1312-series",
    number: "P—01",
    title: "1312",
    subtitle: "Serie de prints",
    date: "2026",
    status: "live",
    theme: "paper",
    cover: o("bunniesstreet.webp"),
    gallery: [o("bunniesjapanese.webp"), o("y2k.webp")],
    statement:
      "Personajes propios en loop. Una serie de prints que toma el lenguaje del sticker, la calle y el arcade.",
  },
  {
    slug: "000-black-signal",
    number: "P—00",
    title: "Black Signal",
    subtitle: "Serie de prints",
    date: "2026",
    status: "live",
    theme: "signal",
    cover: o("metal_elephants.webp"),
    gallery: [o("black_grey_arabprint.webp"), o("metal_elephants.webp")],
    statement:
      "Simetrías, caligrafías inventadas y estructuras que parecen máquinas rituales. Gris sobre negro.",
  },
];

export const drops = allDrops.filter((d) => !d.hidden);
export const getDrop = (slug: string) => drops.find((d) => d.slug === slug);

// ── TATTOO ────────────────────────────────────────────────

const w = (f: string) => `/images/works/${f}`;

export const tattoos = [
  { src: w("linework_pierna.webp"), title: "Linework", zone: "Gemelo" },
  { src: w("mariposa_gemelo.webp"), title: "Mariposa", zone: "Gemelo" },
  { src: w("character_tobillo.webp"), title: "Character", zone: "Tobillo" },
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
