// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chimney", label: "Chimney", group: "Everyday things", story: "Smoke curls up", color: "#D9643A", accent: "#7C8DB5",
  body: "stone", size: 2.4,
  glass: { front: ["stack"], back: ["smoke"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="smoke">
    <path class="sh" d="M24.6 6 A3.4 3.4 0 1 0 31.4 6 A3.4 3.4 0 1 0 24.6 6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24.6 6 A3.4 3.4 0 1 0 31.4 6 A3.4 3.4 0 1 0 24.6 6 Z" fill="#7C8DB5"/>
    <path class="sh" d="M33.4 4.4 A2.6 2.6 0 1 0 38.6 4.4 A2.6 2.6 0 1 0 33.4 4.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M33.4 4.4 A2.6 2.6 0 1 0 38.6 4.4 A2.6 2.6 0 1 0 33.4 4.4 Z" fill="#7C8DB5"/>
    <path class="sh" d="M19.2 11.4 A2.8 2.8 0 1 0 24.8 11.4 A2.8 2.8 0 1 0 19.2 11.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M19.2 11.4 A2.8 2.8 0 1 0 24.8 11.4 A2.8 2.8 0 1 0 19.2 11.4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="stack">
    <path class="sh" d="M14.2 17 H33.8 A2.2 2.2 0 0 1 36 19.2 V21.8 A2.2 2.2 0 0 1 33.8 24 H14.2 A2.2 2.2 0 0 1 12 21.8 V19.2 A2.2 2.2 0 0 1 14.2 17 Z" fill="#a54f37" transform="translate(0 1.6)"/>
    <path d="M14.2 17 H33.8 A2.2 2.2 0 0 1 36 19.2 V21.8 A2.2 2.2 0 0 1 33.8 24 H14.2 A2.2 2.2 0 0 1 12 21.8 V19.2 A2.2 2.2 0 0 1 14.2 17 Z" fill="#D9643A"/>
    <path class="sh" d="M16.6 23 H31.4 A1.6 1.6 0 0 1 33 24.6 V42.4 A1.6 1.6 0 0 1 31.4 44 H16.6 A1.6 1.6 0 0 1 15 42.4 V24.6 A1.6 1.6 0 0 1 16.6 23 Z" fill="#a54f37" transform="translate(0 1.6)"/>
    <path d="M16.6 23 H31.4 A1.6 1.6 0 0 1 33 24.6 V42.4 A1.6 1.6 0 0 1 31.4 44 H16.6 A1.6 1.6 0 0 1 15 42.4 V24.6 A1.6 1.6 0 0 1 16.6 23 Z" fill="#D9643A"/>
    <path d="M16 30 L32 30 M16 37 L32 37 M24 31 L24 36" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="smoke">
    <path class="gap" d="M24.6 6 A3.4 3.4 0 1 0 31.4 6 A3.4 3.4 0 1 0 24.6 6 Z"/>
    <path d="M24.6 6 A3.4 3.4 0 1 0 31.4 6 A3.4 3.4 0 1 0 24.6 6 Z"/>
    <path class="gap" d="M33.4 4.4 A2.6 2.6 0 1 0 38.6 4.4 A2.6 2.6 0 1 0 33.4 4.4 Z"/>
    <path d="M33.4 4.4 A2.6 2.6 0 1 0 38.6 4.4 A2.6 2.6 0 1 0 33.4 4.4 Z"/>
    <path class="gap" d="M19.2 11.4 A2.8 2.8 0 1 0 24.8 11.4 A2.8 2.8 0 1 0 19.2 11.4 Z"/>
    <path d="M19.2 11.4 A2.8 2.8 0 1 0 24.8 11.4 A2.8 2.8 0 1 0 19.2 11.4 Z"/>
    </g>
    <g data-part="stack">
    <path class="gap" d="M14.2 17 H33.8 A2.2 2.2 0 0 1 36 19.2 V21.8 A2.2 2.2 0 0 1 33.8 24 H14.2 A2.2 2.2 0 0 1 12 21.8 V19.2 A2.2 2.2 0 0 1 14.2 17 Z"/>
    <path d="M14.2 17 H33.8 A2.2 2.2 0 0 1 36 19.2 V21.8 A2.2 2.2 0 0 1 33.8 24 H14.2 A2.2 2.2 0 0 1 12 21.8 V19.2 A2.2 2.2 0 0 1 14.2 17 Z"/>
    <path class="gap" d="M16.6 23 H31.4 A1.6 1.6 0 0 1 33 24.6 V42.4 A1.6 1.6 0 0 1 31.4 44 H16.6 A1.6 1.6 0 0 1 15 42.4 V24.6 A1.6 1.6 0 0 1 16.6 23 Z"/>
    <path d="M16.6 23 H31.4 A1.6 1.6 0 0 1 33 24.6 V42.4 A1.6 1.6 0 0 1 31.4 44 H16.6 A1.6 1.6 0 0 1 15 42.4 V24.6 A1.6 1.6 0 0 1 16.6 23 Z"/>
    <path class="ko" d="M16 30.11 Q16 31.51 17.4 31.51 L30.6 31.51 Q32 31.51 32 30.11 L32 29.89 Q32 28.49 30.6 28.49 L17.4 28.49 Q16 28.49 16 29.89 Z"/>
    <path class="ko" d="M16 37.11 Q16 38.51 17.4 38.51 L30.6 38.51 Q32 38.51 32 37.11 L32 36.89 Q32 35.49 30.6 35.49 L17.4 35.49 Q16 35.49 16 36.89 Z"/>
    <path class="ko" d="M23.89 31 Q22.49 31 22.49 32.4 L22.49 34.6 Q22.49 36 23.89 36 L24.11 36 Q25.51 36 25.51 34.6 L25.51 32.4 Q25.51 31 24.11 31 Z"/>
    </g>`,
  line: `
    <g data-part="smoke">
    <path class="s ac" d="M24.6 6 A3.4 3.4 0 1 0 31.4 6 A3.4 3.4 0 1 0 24.6 6 Z"/>
    <path class="s ac" d="M33.4 4.4 A2.6 2.6 0 1 0 38.6 4.4 A2.6 2.6 0 1 0 33.4 4.4 Z"/>
    <path class="s ac" d="M19.2 11.4 A2.8 2.8 0 1 0 24.8 11.4 A2.8 2.8 0 1 0 19.2 11.4 Z"/>
    </g>
    <g data-part="stack">
    <path class="s" d="M14.2 17 H33.8 A2.2 2.2 0 0 1 36 19.2 V21.8 A2.2 2.2 0 0 1 33.8 24 H14.2 A2.2 2.2 0 0 1 12 21.8 V19.2 A2.2 2.2 0 0 1 14.2 17 Z"/>
    <path class="s" d="M16.6 23 H31.4 A1.6 1.6 0 0 1 33 24.6 V42.4 A1.6 1.6 0 0 1 31.4 44 H16.6 A1.6 1.6 0 0 1 15 42.4 V24.6 A1.6 1.6 0 0 1 16.6 23 Z"/>
    <path d="M16 30 L32 30 M16 37 L32 37 M24 31 L24 36"/>
    </g>`,
  pen: { 3: "M13.3 20.5 L34.7 20.5", 4: [39.2, 6.2] },
  parts: { smoke: null, stack: null },
  motion: [
    { verb: "slide", part: "smoke", by: [2, -3], hold: 50, sfx: "steam" },
  ],
};
