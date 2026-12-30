// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-star", label: "Phone star", group: "Calls & calendar", story: "Handset rattles, star twirls", color: "#22C55E", accent: "#FFC83D",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 3.2 L38.66 9.39 L45.49 10.39 L40.55 15.21 L41.71 22.01 L35.6 18.8 L29.49 22.01 L30.65 15.21 L25.71 10.39 L32.54 9.39 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 3.2 L38.66 9.39 L45.49 10.39 L40.55 15.21 L41.71 22.01 L35.6 18.8 L29.49 22.01 L30.65 15.21 L25.71 10.39 L32.54 9.39 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 3.2 L38.66 9.39 L45.49 10.39 L40.55 15.21 L41.71 22.01 L35.6 18.8 L29.49 22.01 L30.65 15.21 L25.71 10.39 L32.54 9.39 Z"/>
    <path d="M35.6 3.2 L38.66 9.39 L45.49 10.39 L40.55 15.21 L41.71 22.01 L35.6 18.8 L29.49 22.01 L30.65 15.21 L25.71 10.39 L32.54 9.39 Z"/>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 3.2 L38.66 9.39 L45.49 10.39 L40.55 15.21 L41.71 22.01 L35.6 18.8 L29.49 22.01 L30.65 15.21 L25.71 10.39 L32.54 9.39 Z"/>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { verb: "spin", part: "mark", pivot: [35.6, 13.6], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
