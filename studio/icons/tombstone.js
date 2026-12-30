// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tombstone", label: "Tombstone", group: "Holidays", story: "Rest in peace", color: "#7C8DB5", accent: "#2FC274",
  body: "stone", size: 4,
  glass: { front: ["stone"], back: ["grass"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stone">
    <path class="sh" d="M10 40 V18 A14 14 0 0 1 38 18 V40 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 40 V18 A14 14 0 0 1 38 18 V40 Z" fill="#7C8DB5"/>
    <path d="M24 12 L24 27 M18 17 L30 17 M18 33 L30 33" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="grass">
    <path class="sh" d="M3 44.4 C4 37 8 36 11 39 C14 36 17 37 19 40 C22 36 26 36 29 40 C31 37 34 36 37 39 C40 36 44 37 45 44.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M3 44.4 C4 37 8 36 11 39 C14 36 17 37 19 40 C22 36 26 36 29 40 C31 37 34 36 37 39 C40 36 44 37 45 44.4 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stone">
    <path class="gap" d="M10 40 V18 A14 14 0 0 1 38 18 V40 Z"/>
    <path d="M10 40 V18 A14 14 0 0 1 38 18 V40 Z"/>
    <path class="ko" d="M23.88 12 Q22.38 12 22.38 13.5 L22.38 25.5 Q22.38 27 23.88 27 L24.12 27 Q25.62 27 25.62 25.5 L25.62 13.5 Q25.62 12 24.12 12 Z"/>
    <path class="ko" d="M18 17.12 Q18 18.62 19.5 18.62 L28.5 18.62 Q30 18.62 30 17.12 L30 16.88 Q30 15.38 28.5 15.38 L19.5 15.38 Q18 15.38 18 16.88 Z"/>
    <path class="ko" d="M18 33.12 Q18 34.62 19.5 34.62 L28.5 34.62 Q30 34.62 30 33.12 L30 32.88 Q30 31.38 28.5 31.38 L19.5 31.38 Q18 31.38 18 32.88 Z"/>
    </g>
    <g data-part="grass">
    <path class="gap" d="M3 44.4 C4 37 8 36 11 39 C14 36 17 37 19 40 C22 36 26 36 29 40 C31 37 34 36 37 39 C40 36 44 37 45 44.4 Z"/>
    <path d="M3 44.4 C4 37 8 36 11 39 C14 36 17 37 19 40 C22 36 26 36 29 40 C31 37 34 36 37 39 C40 36 44 37 45 44.4 Z"/>
    </g>`,
  line: `
    <g data-part="stone">
    <path class="s" d="M10 40 V18 A14 14 0 0 1 38 18 V40 Z"/>
    <path d="M24 12 L24 27 M18 17 L30 17 M18 33 L30 33"/>
    </g>
    <g data-part="grass">
    <path class="s ac" d="M3 44.4 C4 37 8 36 11 39 C14 36 17 37 19 40 C22 36 26 36 29 40 C31 37 34 36 37 39 C40 36 44 37 45 44.4 Z"/>
    </g>`,
  pen: { 0: [54.8, 7.4] },
  parts: { stone: null, grass: null },
  motion: [
    { verb: "press", part: "stone", depth: 1.6, sfx: "touch" },
  ],
};
