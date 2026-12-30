// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sticky-note-x", label: "Sticky note x", group: "Basic documents", story: "Note peels up, x shakes no", color: "#FFBE2E", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="note">
    <path class="s" d="M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z"/>
    <path class="s lt" d="M5 29.4 H14.2 A4.4 4.4 0 0 1 18.6 33.8 V43 Z"/>
    <path d="M13.4 14.6 H34.6 M13.4 21.6 H28"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { note: null, mark: null },
  motion: [
    { verb: "open", part: "note", hinge: [24, 5], mode: "fold", fold: 0.86, hold: 60, material: "paper", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
