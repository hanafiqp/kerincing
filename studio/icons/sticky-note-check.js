// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sticky-note-check", label: "Sticky note check", group: "Basic documents", story: "Note peels up, check lands", color: "#FFBE2E", accent: "#2FC274",
  body: "paper", size: 0.5,
  glass: { front: ["mark"], back: ["note"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="note">
    <path class="sh" d="M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z" fill="#FFBE2E"/>
    <path d="M5 29.4 H14.2 A4.4 4.4 0 0 1 18.6 33.8 V43 Z" fill="#fff1d1"/>
    <path d="M13.4 16.1 A1.5 1.5 0 0 1 13.4 13.1 L34.6 13.1 A1.5 1.5 0 0 1 34.6 16.1 Z" fill="#c1922f"/>
    <path d="M13.4 23.1 A1.5 1.5 0 0 1 13.4 20.1 L28 20.1 A1.5 1.5 0 0 1 28 23.1 Z" fill="#c1922f"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="note">
    <path class="gap" d="M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z"/>
    <path d="M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z"/>
    <path class="ko" d="M5 29.4 H14.2 A4.4 4.4 0 0 1 18.6 33.8 V43 Z"/>
    <path class="ko" d="M13.4 16.2 A1.6 1.6 0 0 1 13.4 13 L34.6 13 A1.6 1.6 0 0 1 34.6 16.2 Z"/>
    <path class="ko" d="M13.4 23.2 A1.6 1.6 0 0 1 13.4 20 L28 20 A1.6 1.6 0 0 1 28 23.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
    </g>`,
  line: `
    <g data-part="note">
    <path class="s" d="M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z"/>
    <path class="s lt" d="M5 29.4 H14.2 A4.4 4.4 0 0 1 18.6 33.8 V43 Z"/>
    <path d="M13.4 14.6 H34.6 M13.4 21.6 H28"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { note: null, mark: null },
  motion: [
    { verb: "open", part: "note", hinge: [24, 5], mode: "fold", fold: 0.86, hold: 60, material: "paper", sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
