// app/data/products.ts

export const PAYMENT_LINK = "https://link.mercadopago.com.ar/vantasigilproduct";

export type Categoria = "joyeria" | "indumentaria" | "objetos" | "prints";

export interface Producto {
  titulo: string;
  precio: string;
  imagen: string;
}

export const capsulas: Record<Categoria, Producto[]> = {
  joyeria: [],
  indumentaria: [],
  objetos: [],
  prints: [ { titulo: "Arab Print", precio: "$15.000", imagen: "/images/objects/black_grey_arabprint.webp" },
    { titulo: "Metal Elephants", precio: "$15.000", imagen: "/images/objects/metal_elephants.webp" },
    { titulo: "Japanese Vanta Street Poster", precio: "$15.000", imagen: "/images/objects/bunniesstreet.webp" },
  ],
};

export const categoriaLabels: Record<Categoria, string> = {
  joyeria: "Joyería",
  indumentaria: "Indumentaria",
  objetos: "Artefactos Visuales",
  prints: "Prints",
};