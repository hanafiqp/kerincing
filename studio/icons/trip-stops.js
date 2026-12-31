// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trip-stops", label: "Trip stops", group: "Trips", story: "One stop after another", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 0.4,
  glass: { front: ["stops"], back: ["line", "names"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="line">
    <path class="sh" d="M9 9 A2 2 0 0 1 13 9 L13 39 A2 2 0 0 1 9 39 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M9 9 A2 2 0 0 1 13 9 L13 39 A2 2 0 0 1 9 39 Z" fill="#B4C0DC"/>
    </g>
    <g data-part="stops">
    <path class="sh" d="M5 9.4 A6 6 0 1 0 17 9.4 A6 6 0 1 0 5 9.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5 9.4 A6 6 0 1 0 17 9.4 A6 6 0 1 0 5 9.4 Z" fill="#16B8C4"/>
    <path class="sh" d="M5 24 A6 6 0 1 0 17 24 A6 6 0 1 0 5 24 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5 24 A6 6 0 1 0 17 24 A6 6 0 1 0 5 24 Z" fill="#16B8C4"/>
    <path class="sh" d="M5 38.6 A6 6 0 1 0 17 38.6 A6 6 0 1 0 5 38.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5 38.6 A6 6 0 1 0 17 38.6 A6 6 0 1 0 5 38.6 Z" fill="#16B8C4"/>
    </g>
    <g data-part="names">
    <path class="sh" d="M25 6 H41 A3 3 0 0 1 44 9 V10 A3 3 0 0 1 41 13 H25 A3 3 0 0 1 22 10 V9 A3 3 0 0 1 25 6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M25 6 H41 A3 3 0 0 1 44 9 V10 A3 3 0 0 1 41 13 H25 A3 3 0 0 1 22 10 V9 A3 3 0 0 1 25 6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M25 20.6 H35 A3 3 0 0 1 38 23.6 V24.6 A3 3 0 0 1 35 27.6 H25 A3 3 0 0 1 22 24.6 V23.6 A3 3 0 0 1 25 20.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M25 20.6 H35 A3 3 0 0 1 38 23.6 V24.6 A3 3 0 0 1 35 27.6 H25 A3 3 0 0 1 22 24.6 V23.6 A3 3 0 0 1 25 20.6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M25 35 H41 A3 3 0 0 1 44 38 V39 A3 3 0 0 1 41 42 H25 A3 3 0 0 1 22 39 V38 A3 3 0 0 1 25 35 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M25 35 H41 A3 3 0 0 1 44 38 V39 A3 3 0 0 1 41 42 H25 A3 3 0 0 1 22 39 V38 A3 3 0 0 1 25 35 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="line">
    <path class="gap" d="M9 9 A2 2 0 0 1 13 9 L13 39 A2 2 0 0 1 9 39 Z"/>
    <path d="M9 9 A2 2 0 0 1 13 9 L13 39 A2 2 0 0 1 9 39 Z"/>
    </g>
    <g data-part="stops">
    <path class="gap" d="M5 9.4 A6 6 0 1 0 17 9.4 A6 6 0 1 0 5 9.4 Z"/>
    <path d="M5 9.4 A6 6 0 1 0 17 9.4 A6 6 0 1 0 5 9.4 Z"/>
    <path class="gap" d="M5 24 A6 6 0 1 0 17 24 A6 6 0 1 0 5 24 Z"/>
    <path d="M5 24 A6 6 0 1 0 17 24 A6 6 0 1 0 5 24 Z"/>
    <path class="gap" d="M5 38.6 A6 6 0 1 0 17 38.6 A6 6 0 1 0 5 38.6 Z"/>
    <path d="M5 38.6 A6 6 0 1 0 17 38.6 A6 6 0 1 0 5 38.6 Z"/>
    </g>
    <g data-part="names">
    <path class="gap" d="M25 6 H41 A3 3 0 0 1 44 9 V10 A3 3 0 0 1 41 13 H25 A3 3 0 0 1 22 10 V9 A3 3 0 0 1 25 6 Z"/>
    <path d="M25 6 H41 A3 3 0 0 1 44 9 V10 A3 3 0 0 1 41 13 H25 A3 3 0 0 1 22 10 V9 A3 3 0 0 1 25 6 Z"/>
    <path class="gap" d="M25 20.6 H35 A3 3 0 0 1 38 23.6 V24.6 A3 3 0 0 1 35 27.6 H25 A3 3 0 0 1 22 24.6 V23.6 A3 3 0 0 1 25 20.6 Z"/>
    <path d="M25 20.6 H35 A3 3 0 0 1 38 23.6 V24.6 A3 3 0 0 1 35 27.6 H25 A3 3 0 0 1 22 24.6 V23.6 A3 3 0 0 1 25 20.6 Z"/>
    <path class="gap" d="M25 35 H41 A3 3 0 0 1 44 38 V39 A3 3 0 0 1 41 42 H25 A3 3 0 0 1 22 39 V38 A3 3 0 0 1 25 35 Z"/>
    <path d="M25 35 H41 A3 3 0 0 1 44 38 V39 A3 3 0 0 1 41 42 H25 A3 3 0 0 1 22 39 V38 A3 3 0 0 1 25 35 Z"/>
    </g>`,
  line: `
    <g data-part="line">
    <path class="s ac" d="M9 9 A2 2 0 0 1 13 9 L13 39 A2 2 0 0 1 9 39 Z"/>
    </g>
    <g data-part="stops">
    <path class="s" d="M5 9.4 A6 6 0 1 0 17 9.4 A6 6 0 1 0 5 9.4 Z"/>
    <path class="s" d="M5 24 A6 6 0 1 0 17 24 A6 6 0 1 0 5 24 Z"/>
    <path class="s" d="M5 38.6 A6 6 0 1 0 17 38.6 A6 6 0 1 0 5 38.6 Z"/>
    </g>
    <g data-part="names">
    <path class="s ac" d="M25 6 H41 A3 3 0 0 1 44 9 V10 A3 3 0 0 1 41 13 H25 A3 3 0 0 1 22 10 V9 A3 3 0 0 1 25 6 Z"/>
    <path class="s ac" d="M25 20.6 H35 A3 3 0 0 1 38 23.6 V24.6 A3 3 0 0 1 35 27.6 H25 A3 3 0 0 1 22 24.6 V23.6 A3 3 0 0 1 25 20.6 Z"/>
    <path class="s ac" d="M25 35 H41 A3 3 0 0 1 44 38 V39 A3 3 0 0 1 41 42 H25 A3 3 0 0 1 22 39 V38 A3 3 0 0 1 25 35 Z"/>
    </g>`,
  pen: { 0: "M11 8.5 L11 39.5", 4: "M42.7 9.5 L23.3 9.5", 5: "M36.7 24.1 L23.3 24.1", 6: "M42.7 38.5 L23.3 38.5" },
  parts: { line: null, stops: null, names: null },
  motion: [
    { verb: "pop", part: "stops", scale: 1.14, sfx: "dots" },
    { verb: "slide", part: "names", by: [2.4, 0], hold: 50, sfx: "none", delay: 90 },
  ],
};
