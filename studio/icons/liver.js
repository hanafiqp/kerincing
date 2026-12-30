// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "liver", label: "Liver", group: "Body", story: "Works without a word", color: "#B4483F", accent: "#2FC274",
  body: "creature", size: 1,
  glass: { front: ["liver"], back: ["bile"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="liver">
    <path class="sh" d="M5 17 C9 9.4 21 9 31 10.4 C39 11.6 45 13.4 45 17 C45 22 36 22.6 32 26 C27 30.4 23 38.6 14.4 38.6 C6 38.6 2.6 26 5 17 Z" fill="#893a3b" transform="translate(0 1.6)"/>
    <path d="M5 17 C9 9.4 21 9 31 10.4 C39 11.6 45 13.4 45 17 C45 22 36 22.6 32 26 C27 30.4 23 38.6 14.4 38.6 C6 38.6 2.6 26 5 17 Z" fill="#B4483F"/>
    <path d="M26 12.6 L25 19 L21.4 23" fill="none" stroke="#893a3b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="bile">
    <path class="sh" d="M31 27.6 C35 28 37.4 31 36.6 35 C36 38.4 31.4 39 29.6 36 C28 33 28 29.6 31 27.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M31 27.6 C35 28 37.4 31 36.6 35 C36 38.4 31.4 39 29.6 36 C28 33 28 29.6 31 27.6 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="liver">
    <path class="gap" d="M5 17 C9 9.4 21 9 31 10.4 C39 11.6 45 13.4 45 17 C45 22 36 22.6 32 26 C27 30.4 23 38.6 14.4 38.6 C6 38.6 2.6 26 5 17 Z"/>
    <path d="M5 17 C9 9.4 21 9 31 10.4 C39 11.6 45 13.4 45 17 C45 22 36 22.6 32 26 C27 30.4 23 38.6 14.4 38.6 C6 38.6 2.6 26 5 17 Z"/>
    <path class="ko" d="M25.9 12.58 Q24.61 12.38 24.41 13.67 L23.8 17.58 Q23.68 18.37 23.14 18.97 L21.23 21.09 Q20.36 22.06 21.32 22.93 L21.48 23.07 Q22.44 23.94 23.31 22.97 L25.79 20.22 Q26.32 19.63 26.45 18.84 L27.19 14.1 Q27.39 12.82 26.1 12.62 Z"/>
    </g>
    <g data-part="bile">
    <path class="gap" d="M31 27.6 C35 28 37.4 31 36.6 35 C36 38.4 31.4 39 29.6 36 C28 33 28 29.6 31 27.6 Z"/>
    <path d="M31 27.6 C35 28 37.4 31 36.6 35 C36 38.4 31.4 39 29.6 36 C28 33 28 29.6 31 27.6 Z"/>
    </g>`,
  line: `
    <g data-part="liver">
    <path class="s" d="M5 17 C9 9.4 21 9 31 10.4 C39 11.6 45 13.4 45 17 C45 22 36 22.6 32 26 C27 30.4 23 38.6 14.4 38.6 C6 38.6 2.6 26 5 17 Z"/>
    <path d="M26 12.6 L25 19 L21.4 23"/>
    </g>
    <g data-part="bile">
    <path class="s ac" d="M31 27.6 C35 28 37.4 31 36.6 35 C36 38.4 31.4 39 29.6 36 C28 33 28 29.6 31 27.6 Z"/>
    </g>`,
  pen: { 0: [31.4, 7.4], 2: "M29.86 32.04 L32.17 32.3 L32.41 32.58 Q32.65 32.87 32.66 33.24 L32.75 36.64" },
  parts: { liver: null, bile: null },
  motion: [
    { verb: "pop", part: "liver", scale: 1.08, sfx: "squish" },
    { verb: "slide", part: "bile", by: [0, 2], hold: 50, sfx: "none", delay: 90 },
  ],
};
