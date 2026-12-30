// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-cream", label: "Face cream", group: "Home & furniture", story: "Lid comes off", color: "#16B8C4", accent: "#C9D6EE",
  body: "glass", size: 0.2,
  glass: { front: ["jar"], back: ["cream"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cream">
    <path class="sh" d="M13 21 C13 16 19 17 20 13 C21 9 27 9 27 13 C28 17 35 16 35 21 Z" fill="#99a4bd" transform="translate(0 1.6)"/>
    <path d="M13 21 C13 16 19 17 20 13 C21 9 27 9 27 13 C28 17 35 16 35 21 Z" fill="#C9D6EE"/>
    </g>
    <g data-part="jar">
    <path class="sh" d="M6 21 H42 V37 A6.4 6.4 0 0 1 35.6 43.4 H12.4 A6.4 6.4 0 0 1 6 37 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6 21 H42 V37 A6.4 6.4 0 0 1 35.6 43.4 H12.4 A6.4 6.4 0 0 1 6 37 Z" fill="#16B8C4"/>
    <path d="M15 32 L33 32" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cream">
    <path class="gap" d="M13 21 C13 16 19 17 20 13 C21 9 27 9 27 13 C28 17 35 16 35 21 Z"/>
    <path d="M13 21 C13 16 19 17 20 13 C21 9 27 9 27 13 C28 17 35 16 35 21 Z"/>
    </g>
    <g data-part="jar">
    <path class="gap" d="M6 21 H42 V37 A6.4 6.4 0 0 1 35.6 43.4 H12.4 A6.4 6.4 0 0 1 6 37 Z"/>
    <path d="M6 21 H42 V37 A6.4 6.4 0 0 1 35.6 43.4 H12.4 A6.4 6.4 0 0 1 6 37 Z"/>
    <path class="ko" d="M15 32.14 Q15 33.84 16.7 33.84 L31.3 33.84 Q33 33.84 33 32.14 L33 31.86 Q33 30.16 31.3 30.16 L16.7 30.16 Q15 30.16 15 31.86 Z"/>
    </g>`,
  line: `
    <g data-part="cream">
    <path class="s ac" d="M13 21 C13 16 19 17 20 13 C21 9 27 9 27 13 C28 17 35 16 35 21 Z"/>
    </g>
    <g data-part="jar">
    <path class="s" d="M6 21 H42 V37 A6.4 6.4 0 0 1 35.6 43.4 H12.4 A6.4 6.4 0 0 1 6 37 Z"/>
    <path d="M15 32 L33 32"/>
    </g>`,
  pen: { 1: [38, 7.4] },
  parts: { cream: null, jar: null },
  motion: [
    { verb: "pop", part: "cream", scale: 1.12, sfx: "squish" },
  ],
};
