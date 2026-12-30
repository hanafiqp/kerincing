// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chalkboard", label: "Chalkboard", group: "School & office", story: "Chalk squeaks", color: "#2FC274", accent: "#C98A3A",
  body: "wood", size: 2,
  glass: { front: ["frame"], back: ["legs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M7.4 5 H40.6 A4 4 0 0 1 44.6 9 V32 A4 4 0 0 1 40.6 36 H7.4 A4 4 0 0 1 3.4 32 V9 A4 4 0 0 1 7.4 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M7.4 5 H40.6 A4 4 0 0 1 44.6 9 V32 A4 4 0 0 1 40.6 36 H7.4 A4 4 0 0 1 3.4 32 V9 A4 4 0 0 1 7.4 5 Z" fill="#2FC274"/>
    <path d="M10 14 L22 14 M10 21 L30 21 M10 28 L18 28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="legs">
    <path class="sh" d="M9.94 35.23 A2.2 2.2 0 0 1 14.06 36.77 L11.06 44.77 A2.2 2.2 0 0 1 6.94 43.23 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M9.94 35.23 A2.2 2.2 0 0 1 14.06 36.77 L11.06 44.77 A2.2 2.2 0 0 1 6.94 43.23 Z" fill="#C98A3A"/>
    <path class="sh" d="M33.94 36.77 A2.2 2.2 0 0 1 38.06 35.23 L41.06 43.23 A2.2 2.2 0 0 1 36.94 44.77 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M33.94 36.77 A2.2 2.2 0 0 1 38.06 35.23 L41.06 43.23 A2.2 2.2 0 0 1 36.94 44.77 Z" fill="#C98A3A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M7.4 5 H40.6 A4 4 0 0 1 44.6 9 V32 A4 4 0 0 1 40.6 36 H7.4 A4 4 0 0 1 3.4 32 V9 A4 4 0 0 1 7.4 5 Z"/>
    <path d="M7.4 5 H40.6 A4 4 0 0 1 44.6 9 V32 A4 4 0 0 1 40.6 36 H7.4 A4 4 0 0 1 3.4 32 V9 A4 4 0 0 1 7.4 5 Z"/>
    <path class="ko" d="M10 14.12 Q10 15.62 11.5 15.62 L20.5 15.62 Q22 15.62 22 14.12 L22 13.88 Q22 12.38 20.5 12.38 L11.5 12.38 Q10 12.38 10 13.88 Z"/>
    <path class="ko" d="M10 21.12 Q10 22.62 11.5 22.62 L28.5 22.62 Q30 22.62 30 21.12 L30 20.88 Q30 19.38 28.5 19.38 L11.5 19.38 Q10 19.38 10 20.88 Z"/>
    <path class="ko" d="M10 28.12 Q10 29.62 11.5 29.62 L16.5 29.62 Q18 29.62 18 28.12 L18 27.88 Q18 26.38 16.5 26.38 L11.5 26.38 Q10 26.38 10 27.88 Z"/>
    </g>
    <g data-part="legs">
    <path class="gap" d="M9.94 35.23 A2.2 2.2 0 0 1 14.06 36.77 L11.06 44.77 A2.2 2.2 0 0 1 6.94 43.23 Z"/>
    <path d="M9.94 35.23 A2.2 2.2 0 0 1 14.06 36.77 L11.06 44.77 A2.2 2.2 0 0 1 6.94 43.23 Z"/>
    <path class="gap" d="M33.94 36.77 A2.2 2.2 0 0 1 38.06 35.23 L41.06 43.23 A2.2 2.2 0 0 1 36.94 44.77 Z"/>
    <path d="M33.94 36.77 A2.2 2.2 0 0 1 38.06 35.23 L41.06 43.23 A2.2 2.2 0 0 1 36.94 44.77 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M7.4 5 H40.6 A4 4 0 0 1 44.6 9 V32 A4 4 0 0 1 40.6 36 H7.4 A4 4 0 0 1 3.4 32 V9 A4 4 0 0 1 7.4 5 Z"/>
    <path d="M10 14 L22 14 M10 21 L30 21 M10 28 L18 28"/>
    </g>
    <g data-part="legs">
    <path class="s ac" d="M9.94 35.23 A2.2 2.2 0 0 1 14.06 36.77 L11.06 44.77 A2.2 2.2 0 0 1 6.94 43.23 Z"/>
    <path class="s ac" d="M33.94 36.77 A2.2 2.2 0 0 1 38.06 35.23 L41.06 43.23 A2.2 2.2 0 0 1 36.94 44.77 Z"/>
    </g>`,
  pen: { 0: [41, 7.4], 2: "M12.25 35.34 L8.75 44.66", 3: "M35.75 35.34 L39.25 44.66" },
  parts: { frame: null, legs: null },
  motion: [
    { verb: "press", part: "frame", depth: 1.8, sfx: "squeak" },
  ],
};
