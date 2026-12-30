// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "martini", label: "Martini", group: "Drinks", story: "Olive rolls round the glass", color: "#16B8C4", accent: "#2FC274",
  body: "glass", size: 0.4,
  glass: { front: ["glass"], back: ["olive"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="glass">
    <path class="sh" d="M5.4 6 H42.6 A1.8 1.8 0 0 1 43.8 9 L26.4 27 V39.6 H33 A2.3 2.3 0 0 1 33 44.2 H15 A2.3 2.3 0 0 1 15 39.6 H21.6 V27 L4.2 9 A1.8 1.8 0 0 1 5.4 6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5.4 6 H42.6 A1.8 1.8 0 0 1 43.8 9 L26.4 27 V39.6 H33 A2.3 2.3 0 0 1 33 44.2 H15 A2.3 2.3 0 0 1 15 39.6 H21.6 V27 L4.2 9 A1.8 1.8 0 0 1 5.4 6 Z" fill="#16B8C4"/>
    </g>
    <g data-part="olive">
    <path class="sh" d="M23 13 A4 4 0 1 0 31 13 A4 4 0 1 0 23 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M23 13 A4 4 0 1 0 31 13 A4 4 0 1 0 23 13 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="glass">
    <path class="gap" d="M5.4 6 H42.6 A1.8 1.8 0 0 1 43.8 9 L26.4 27 V39.6 H33 A2.3 2.3 0 0 1 33 44.2 H15 A2.3 2.3 0 0 1 15 39.6 H21.6 V27 L4.2 9 A1.8 1.8 0 0 1 5.4 6 Z"/>
    <path d="M5.4 6 H42.6 A1.8 1.8 0 0 1 43.8 9 L26.4 27 V39.6 H33 A2.3 2.3 0 0 1 33 44.2 H15 A2.3 2.3 0 0 1 15 39.6 H21.6 V27 L4.2 9 A1.8 1.8 0 0 1 5.4 6 Z"/>
    </g>
    <g data-part="olive">
    <path class="gap" d="M23 13 A4 4 0 1 0 31 13 A4 4 0 1 0 23 13 Z"/>
    <path d="M23 13 A4 4 0 1 0 31 13 A4 4 0 1 0 23 13 Z"/>
    </g>`,
  line: `
    <g data-part="glass">
    <path class="s" d="M5.4 6 H42.6 A1.8 1.8 0 0 1 43.8 9 L26.4 27 V39.6 H33 A2.3 2.3 0 0 1 33 44.2 H15 A2.3 2.3 0 0 1 15 39.6 H21.6 V27 L4.2 9 A1.8 1.8 0 0 1 5.4 6 Z"/>
    </g>
    <g data-part="olive">
    <path class="s ac" d="M23 13 A4 4 0 1 0 31 13 A4 4 0 1 0 23 13 Z"/>
    </g>`,
  pen: { 0: [43.4, 7.4] },
  parts: { glass: null, olive: null },
  motion: [
    { verb: "ring", part: "glass", pivot: [24, 42], amp: 8, cycles: 2, tone: "none", sfx: "clink" },
    { verb: "slide", part: "olive", by: [-4, 0], hold: 50, sfx: "none" },
  ],
};
