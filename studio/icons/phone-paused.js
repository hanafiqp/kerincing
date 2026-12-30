// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-paused", label: "Phone paused", group: "Calls & calendar", story: "Handset rattles, bars press in", color: "#22C55E", accent: "#FF8F4A",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["handset"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="handset">
    <path class="sh" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#1d9752" transform="translate(0 1.6)"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z" fill="#22C55E"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z" fill="#FF8F4A"/>
    <path d="M32.9 9.1 H33.8 A.9 .9 0 0 1 34.7 10 V16 A.9 .9 0 0 1 33.8 16.9 H32.9 A.9 .9 0 0 1 32 16 V10 A.9 .9 0 0 1 32.9 9.1 Z" fill="#fff"/>
    <path d="M37.4 9.1 H38.3 A.9 .9 0 0 1 39.2 10 V16 A.9 .9 0 0 1 38.3 16.9 H37.4 A.9 .9 0 0 1 36.5 16 V10 A.9 .9 0 0 1 37.4 9.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="handset">
    <path class="gap" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    <path d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z"/>
    <path d="M26.9 13 A8.7 8.7 0 1 0 44.3 13 A8.7 8.7 0 1 0 26.9 13 Z"/>
    <path class="ko" d="M32.9 9.1 H33.8 A.9 .9 0 0 1 34.7 10 V16 A.9 .9 0 0 1 33.8 16.9 H32.9 A.9 .9 0 0 1 32 16 V10 A.9 .9 0 0 1 32.9 9.1 Z"/>
    <path class="ko" d="M37.4 9.1 H38.3 A.9 .9 0 0 1 39.2 10 V16 A.9 .9 0 0 1 38.3 16.9 H37.4 A.9 .9 0 0 1 36.5 16 V10 A.9 .9 0 0 1 37.4 9.1 Z"/>
    </g>`,
  line: `
    <g data-part="handset">
    <path class="s" d="M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="13" r="8.7"/>
    <path class="s lt" d="M32.9 9.1 H33.8 A.9 .9 0 0 1 34.7 10 V16 A.9 .9 0 0 1 33.8 16.9 H32.9 A.9 .9 0 0 1 32 16 V10 A.9 .9 0 0 1 32.9 9.1 Z"/>
    <path class="s lt" d="M37.4 9.1 H38.3 A.9 .9 0 0 1 39.2 10 V16 A.9 .9 0 0 1 38.3 16.9 H37.4 A.9 .9 0 0 1 36.5 16 V10 A.9 .9 0 0 1 37.4 9.1 Z"/>
    </g>`,
  pen: { 0: [50, 7.4] },
  parts: { handset: null, mark: null },
  motion: [
    { verb: "ring", part: "handset", pivot: [20, 28], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring" },
    { part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150 },
  ],
};
