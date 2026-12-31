// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lagoon", label: "Lagoon", group: "Sights", story: "Still and blue", color: "#16B8C4", accent: "#F2C063",
  body: "water", size: 4,
  glass: { front: ["sand"], back: [], top: ["water"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sand">
    <path class="sh" d="M4 24 C8 12 22 8 32 12 C43 16 46 28 40 36 C34 44 18 45 10 39 C4 35 2 30 4 24 Z" fill="#b79356" transform="translate(0 1.6)"/>
    <path d="M4 24 C8 12 22 8 32 12 C43 16 46 28 40 36 C34 44 18 45 10 39 C4 35 2 30 4 24 Z" fill="#F2C063"/>
    </g>
    <g data-part="water">
    <path class="sh" d="M10 26 C12 18 22 15 30 18 C38 21 40 29 35 33.6 C30 39 19 39 14 35 C10 32.6 9 30 10 26 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 26 C12 18 22 15 30 18 C38 21 40 29 35 33.6 C30 39 19 39 14 35 C10 32.6 9 30 10 26 Z" fill="#16B8C4"/>
    <path d="M17 25 L21 27 L25 25 M23 32 L27 34 L31 32" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sand">
    <path class="gap" d="M4 24 C8 12 22 8 32 12 C43 16 46 28 40 36 C34 44 18 45 10 39 C4 35 2 30 4 24 Z"/>
    <path d="M4 24 C8 12 22 8 32 12 C43 16 46 28 40 36 C34 44 18 45 10 39 C4 35 2 30 4 24 Z"/>
    </g>
    <g data-part="water">
    <path class="gap" d="M10 26 C12 18 22 15 30 18 C38 21 40 29 35 33.6 C30 39 19 39 14 35 C10 32.6 9 30 10 26 Z"/>
    <path d="M10 26 C12 18 22 15 30 18 C38 21 40 29 35 33.6 C30 39 19 39 14 35 C10 32.6 9 30 10 26 Z"/>
    <path class="ko" d="M16.95 25.1 Q16.32 26.35 17.58 26.98 L20.28 28.33 Q21 28.69 21.72 28.33 L24.42 26.98 Q25.68 26.35 25.05 25.1 L24.95 24.9 Q24.32 23.65 23.07 24.27 L21.72 24.95 Q21 25.31 20.28 24.95 L18.93 24.27 Q17.68 23.65 17.05 24.9 Z"/>
    <path class="ko" d="M22.95 32.1 Q22.32 33.35 23.58 33.98 L26.28 35.33 Q27 35.69 27.72 35.33 L30.42 33.98 Q31.68 33.35 31.05 32.1 L30.95 31.9 Q30.32 30.65 29.07 31.27 L27.72 31.95 Q27 32.31 26.28 31.95 L24.93 31.27 Q23.68 30.65 23.05 31.9 Z"/>
    </g>`,
  line: `
    <g data-part="sand">
    <path class="s ac" d="M4 24 C8 12 22 8 32 12 C43 16 46 28 40 36 C34 44 18 45 10 39 C4 35 2 30 4 24 Z"/>
    </g>
    <g data-part="water">
    <path class="s" d="M10 26 C12 18 22 15 30 18 C38 21 40 29 35 33.6 C30 39 19 39 14 35 C10 32.6 9 30 10 26 Z"/>
    <path d="M17 25 L21 27 L25 25 M23 32 L27 34 L31 32"/>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { sand: null, water: null },
  motion: [
    { verb: "press", part: "water", depth: 1.8, sfx: "water" },
  ],
};
