# VANTA SIGIL — Mockup v1 (rama `redesign/mockup-v1`)

Mockup interactivo de calidad media para validar dirección creativa, storytelling y navegación.
No es la versión final de producción.

## Recorrido (home)
| # | Sección | Ritmo | Qué valida |
|---|---|---|---|
| 00 | Preloader •●• | mínimo | Ritual de entrada (solo la 1ª visita por sesión) |
| 01 | Intro | cinematográfico | Loop de campaña a pantalla completa, título monumental, marcas de registro "+" |
| — | Manifesto | mínimo | "Built with intention." se revela palabra por palabra con el scroll |
| 02 | Visual Language | denso / editorial | Collage de sigilos y personajes con parallax a distintas profundidades |
| — | Interlude | cinematográfico | Una imagen se abre a pantalla completa con el scroll |
| 03 | Apparel | campaña horizontal | Recorrido horizontal fijado (desktop), deslizamiento nativo (mobile), cada look enlaza a su pieza |
| 04 | Drops / Archive | estructurado (archivo) | Índice de drops con preview que sigue al cursor + grilla curada |
| 05 | Tattoo | editorial | Fotos unificadas en monocromo (color al hover) + reserva guiada por WhatsApp |
| 06 | Sound | mínimo | Capa musical (lista mock + drone generado en el toggle "Sound") |
| 07 | Contact / footer | mínimo | Wordmark monumental |

## Páginas
- `/archive`: archivo completo con filtros, vista grilla/lista, "solo disponibles". Las piezas vendidas quedan como "Ida".
- `/archive/[id]`: ficha de pieza 1/1 con código, edición, técnica, estado y compra (Mercado Pago) o consulta (WhatsApp).
- `/drops/[slug]`: cada drop tiene su propia dirección de arte (`forest`, `concrete`, `paper`, `signal`). El próximo drop tiene cuenta regresiva y lista de acceso anticipado.
- `/capsulas/*` redirige a `/archive`.

## Sistema
- Tipografía: Archivo (condensada para display, expandida para frases) + IBM Plex Mono para etiquetas técnicas.
- Color: negro cálido `#0b0b0a`, hueso `#e9e6df`, gris ceniza; un único acento óxido, usado solo para estados.
- Símbolos: `•●•` (marca / loader / firma) y `+` (marcas de registro de imprenta que enmarcan imágenes).
- Respeta `prefers-reduced-motion`. Se eliminó el cursor custom (ocultaba el cursor del sistema).

## Placeholder a reemplazar
Todo lo marcado `// MOCK` en `app/data/archive.ts`: fechas, ediciones, técnicas, estados, fecha del Drop 002,
nombres de las transmisiones de Sound. También son placeholder la copy del glosario de símbolos (Visual Language)
y la línea "Envíos a todo el país / certificado numerado" en la ficha de pieza.

## Desarrollo
```bash
npm install
npm run dev
```
