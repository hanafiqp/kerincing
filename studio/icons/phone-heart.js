// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-heart", label: "Phone heart", group: "Calls & calendar", story: "Handset rattles, heart beats", color: "#22C55E", accent: "#FF5C93",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 21.2 C31.18 18.08 26.5 14.44 26.5 10.28 C26.5 4.82 33.26 3.78 35.6 8.72 C37.94 3.78 44.7 4.82 44.7 10.28 C44.7 14.44 40.02 18.08 35.6 21.2 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M35.6 21.2 C31.18 18.08 26.5 14.44 26.5 10.28 C26.5 4.82 33.26 3.78 35.6 8.72 C37.94 3.78 44.7 4.82 44.7 10.28 C44.7 14.44 40.02 18.08 35.6 21.2 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 21.2 C31.18 18.08 26.5 14.44 26.5 10.28 C26.5 4.82 33.26 3.78 35.6 8.72 C37.94 3.78 44.7 4.82 44.7 10.28 C44.7 14.44 40.02 18.08 35.6 21.2 Z"/>
    <path d="M35.6 21.2 C31.18 18.08 26.5 14.44 26.5 10.28 C26.5 4.82 33.26 3.78 35.6 8.72 C37.94 3.78 44.7 4.82 44.7 10.28 C44.7 14.44 40.02 18.08 35.6 21.2 Z"/>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 21.2 C31.18 18.08 26.5 14.44 26.5 10.28 C26.5 4.82 33.26 3.78 35.6 8.72 C37.94 3.78 44.7 4.82 44.7 10.28 C44.7 14.44 40.02 18.08 35.6 21.2 Z"/>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
