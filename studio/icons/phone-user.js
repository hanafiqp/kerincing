// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-user", label: "Phone user", group: "Calls & robots", story: "Handset rattles, face nods", color: "#22C55E", accent: "#FFC83D",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 21.58 V20.28 A6.24 6.24 0 0 1 33.52 14.56 H37.68 A6.24 6.24 0 0 1 43.92 20.28 V21.58 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.28 21.58 V20.28 A6.24 6.24 0 0 1 33.52 14.56 H37.68 A6.24 6.24 0 0 1 43.92 20.28 V21.58 Z" fill="#FFC83D"/>
    <g data-part="face">
    <path class="sh" d="M31.31 8.58 A4.29 4.29 0 1 0 39.89 8.58 A4.29 4.29 0 1 0 31.31 8.58 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.31 8.58 A4.29 4.29 0 1 0 39.89 8.58 A4.29 4.29 0 1 0 31.31 8.58 Z" fill="#FFC83D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 21.58 V20.28 A6.24 6.24 0 0 1 33.52 14.56 H37.68 A6.24 6.24 0 0 1 43.92 20.28 V21.58 Z"/>
    <path d="M27.28 21.58 V20.28 A6.24 6.24 0 0 1 33.52 14.56 H37.68 A6.24 6.24 0 0 1 43.92 20.28 V21.58 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 8.58 A4.29 4.29 0 1 0 39.89 8.58 A4.29 4.29 0 1 0 31.31 8.58 Z"/>
    <path d="M31.31 8.58 A4.29 4.29 0 1 0 39.89 8.58 A4.29 4.29 0 1 0 31.31 8.58 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 21.58 V20.28 A6.24 6.24 0 0 1 33.52 14.56 H37.68 A6.24 6.24 0 0 1 43.92 20.28 V21.58 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 8.58 A4.29 4.29 0 1 0 39.89 8.58 A4.29 4.29 0 1 0 31.31 8.58 Z"/>
    </g>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null, face: "mark" },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { verb: "ring", part: "face", pivot: [35.6, 13], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
