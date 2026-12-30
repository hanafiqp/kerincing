// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sticky-note-edit", label: "Sticky note edit", group: "Basic documents", story: "Note peels up, pencil scribbles", color: "#FFBE2E", accent: "#5B7CFF",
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
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#5B7CFF"/>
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
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
    </g>`,
  line: `
    <g data-part="note">
    <path class="s" d="M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z"/>
    <path class="s lt" d="M5 29.4 H14.2 A4.4 4.4 0 0 1 18.6 33.8 V43 Z"/>
    <path d="M13.4 14.6 H34.6 M13.4 21.6 H28"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { note: null, mark: null },
  motion: [
    { verb: "open", part: "note", hinge: [24, 5], mode: "fold", fold: 0.86, hold: 60, material: "paper", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
