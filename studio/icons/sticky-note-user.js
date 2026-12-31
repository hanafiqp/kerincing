// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sticky-note-user", label: "Sticky note user", group: "Lists & layers", story: "Note peels up, face nods", color: "#FFBE2E", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="note">
    <path class="s" d="M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z"/>
    <path class="s lt" d="M5 29.4 H14.2 A4.4 4.4 0 0 1 18.6 33.8 V43 Z"/>
    <path d="M13.4 14.6 H34.6 M13.4 21.6 H28"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { note: null, mark: null, face: "mark" },
  motion: [
    { verb: "open", part: "note", hinge: [24, 5], mode: "fold", fold: 0.86, hold: 60, material: "paper" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
