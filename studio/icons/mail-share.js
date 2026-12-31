// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-share", label: "Mail share", group: "Mail actions", story: "Flap lifts, share spreads", color: "#4C8DFF", accent: "#FFC83D",
  body: "paper", size: 0.6,
  glass: { front: ["flap", "mark"], back: ["mail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mail">
    <path class="sh" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z" fill="#4C8DFF"/>
    </g>
    <g data-part="flap">
    <path d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z" fill="#77a8ff"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#FFC83D"/>
    <path d="M39.5 30.8 Q39.1 30.03 38.33 30.43 L32.52 33.43 Q31.81 33.8 32.52 34.17 L38.33 37.17 Q39.1 37.57 39.5 36.8 L39.5 36.8 Q39.9 36.03 39.13 35.63 L36.3 34.17 Q35.59 33.8 36.3 33.43 L39.13 31.97 Q39.9 31.57 39.5 30.8 Z" fill="#fff"/>
    <path d="M37.95 30.8 A1.55 1.55 0 1 0 41.05 30.8 A1.55 1.55 0 1 0 37.95 30.8 Z" fill="#fff"/>
    <path d="M32.15 33.8 A1.55 1.55 0 1 0 35.25 33.8 A1.55 1.55 0 1 0 32.15 33.8 Z" fill="#fff"/>
    <path d="M37.95 36.8 A1.55 1.55 0 1 0 41.05 36.8 A1.55 1.55 0 1 0 37.95 36.8 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mail">
    <path d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="gap" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    <path d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z"/>
    <path class="ko" d="M39.5 30.8 Q39.1 30.03 38.33 30.43 L32.52 33.43 Q31.81 33.8 32.52 34.17 L38.33 37.17 Q39.1 37.57 39.5 36.8 L39.5 36.8 Q39.9 36.03 39.13 35.63 L36.3 34.17 Q35.59 33.8 36.3 33.43 L39.13 31.97 Q39.9 31.57 39.5 30.8 Z"/>
    <path class="ko" d="M37.95 30.8 A1.55 1.55 0 1 0 41.05 30.8 A1.55 1.55 0 1 0 37.95 30.8 Z"/>
    <path class="ko" d="M32.15 33.8 A1.55 1.55 0 1 0 35.25 33.8 A1.55 1.55 0 1 0 32.15 33.8 Z"/>
    <path class="ko" d="M37.95 36.8 A1.55 1.55 0 1 0 41.05 36.8 A1.55 1.55 0 1 0 37.95 36.8 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36.6" cy="33.8" r="8.7"/>
    <path d="M39.5 30.8 L33.7 33.8 L39.5 36.8"/>
    <circle class="s lt" cx="39.5" cy="30.8" r="1.4"/>
    <circle class="s lt" cx="33.7" cy="33.8" r="1.4"/>
    <circle class="s lt" cx="39.5" cy="36.8" r="1.4"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
