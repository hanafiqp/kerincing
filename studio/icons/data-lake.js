// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "data-lake", label: "Data lake", group: "Data at work", story: "Pour it all in", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["lake"], back: ["bits"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bits">
    <path class="sh" d="M12.6 4 H16.4 A2.6 2.6 0 0 1 19 6.6 V10.4 A2.6 2.6 0 0 1 16.4 13 H12.6 A2.6 2.6 0 0 1 10 10.4 V6.6 A2.6 2.6 0 0 1 12.6 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12.6 4 H16.4 A2.6 2.6 0 0 1 19 6.6 V10.4 A2.6 2.6 0 0 1 16.4 13 H12.6 A2.6 2.6 0 0 1 10 10.4 V6.6 A2.6 2.6 0 0 1 12.6 4 Z" fill="#FF8A3D"/>
    <path class="sh" d="M26 10 A5 5 0 1 0 36 10 A5 5 0 1 0 26 10 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26 10 A5 5 0 1 0 36 10 A5 5 0 1 0 26 10 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="lake">
    <path class="sh" d="M3 22 C8 16 13 16 17 20 C21 24 27 24 31 20 C35 16 40 16 45 22 V38 A6.4 6.4 0 0 1 38.6 44.4 H9.4 A6.4 6.4 0 0 1 3 38 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3 22 C8 16 13 16 17 20 C21 24 27 24 31 20 C35 16 40 16 45 22 V38 A6.4 6.4 0 0 1 38.6 44.4 H9.4 A6.4 6.4 0 0 1 3 38 Z" fill="#16B8C4"/>
    <path d="M11 33 L15 30.6 L19 33 L23 30.6 M28 37.6 L32 35.2 L36 37.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bits">
    <path class="gap" d="M12.6 4 H16.4 A2.6 2.6 0 0 1 19 6.6 V10.4 A2.6 2.6 0 0 1 16.4 13 H12.6 A2.6 2.6 0 0 1 10 10.4 V6.6 A2.6 2.6 0 0 1 12.6 4 Z"/>
    <path d="M12.6 4 H16.4 A2.6 2.6 0 0 1 19 6.6 V10.4 A2.6 2.6 0 0 1 16.4 13 H12.6 A2.6 2.6 0 0 1 10 10.4 V6.6 A2.6 2.6 0 0 1 12.6 4 Z"/>
    <path class="gap" d="M26 10 A5 5 0 1 0 36 10 A5 5 0 1 0 26 10 Z"/>
    <path d="M26 10 A5 5 0 1 0 36 10 A5 5 0 1 0 26 10 Z"/>
    </g>
    <g data-part="lake">
    <path class="gap" d="M3 22 C8 16 13 16 17 20 C21 24 27 24 31 20 C35 16 40 16 45 22 V38 A6.4 6.4 0 0 1 38.6 44.4 H9.4 A6.4 6.4 0 0 1 3 38 Z"/>
    <path d="M3 22 C8 16 13 16 17 20 C21 24 27 24 31 20 C35 16 40 16 45 22 V38 A6.4 6.4 0 0 1 38.6 44.4 H9.4 A6.4 6.4 0 0 1 3 38 Z"/>
    <path class="ko" d="M11.07 33.12 Q11.94 34.57 13.4 33.7 L14.31 33.15 Q15 32.74 15.69 33.15 L18.31 34.73 Q19 35.14 19.69 34.73 L22.49 33.05 Q23.94 32.17 23.07 30.72 L22.93 30.48 Q22.06 29.03 20.6 29.9 L19.69 30.45 Q19 30.86 18.31 30.45 L15.69 28.87 Q15 28.46 14.31 28.87 L11.51 30.55 Q10.06 31.43 10.93 32.88 Z"/>
    <path class="ko" d="M28.07 37.72 Q28.94 39.17 30.4 38.3 L31.31 37.75 Q32 37.34 32.69 37.75 L33.6 38.3 Q35.06 39.17 35.93 37.72 L36.07 37.48 Q36.94 36.03 35.49 35.15 L32.69 33.47 Q32 33.06 31.31 33.47 L28.51 35.15 Q27.06 36.03 27.93 37.48 Z"/>
    </g>`,
  line: `
    <g data-part="bits">
    <path class="s ac" d="M12.6 4 H16.4 A2.6 2.6 0 0 1 19 6.6 V10.4 A2.6 2.6 0 0 1 16.4 13 H12.6 A2.6 2.6 0 0 1 10 10.4 V6.6 A2.6 2.6 0 0 1 12.6 4 Z"/>
    <path class="s ac" d="M26 10 A5 5 0 1 0 36 10 A5 5 0 1 0 26 10 Z"/>
    </g>
    <g data-part="lake">
    <path class="s" d="M3 22 C8 16 13 16 17 20 C21 24 27 24 31 20 C35 16 40 16 45 22 V38 A6.4 6.4 0 0 1 38.6 44.4 H9.4 A6.4 6.4 0 0 1 3 38 Z"/>
    <path d="M11 33 L15 30.6 L19 33 L23 30.6 M28 37.6 L32 35.2 L36 37.6"/>
    </g>`,
  pen: { 2: [50.6, 7.4] },
  parts: { bits: null, lake: null },
  motion: [
    { verb: "slide", part: "bits", by: [0, 7], hold: 50, sfx: "drip" },
    { verb: "press", part: "lake", depth: 1.4, sfx: "none", delay: 140 },
  ],
};
