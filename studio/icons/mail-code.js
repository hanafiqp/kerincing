// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-code", label: "Mail code", group: "Mail actions", story: "Flap lifts, brackets type", color: "#4C8DFF", accent: "#B98CFF",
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
    <path class="sh" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#B98CFF"/>
    <path d="M33.66 29.89 A1.45 1.45 0 0 1 35.74 31.91 L32.94 34.81 A1.45 1.45 0 0 1 30.86 32.79 Z" fill="#fff"/>
    <path d="M30.86 34.81 A1.45 1.45 0 0 1 32.94 32.79 L35.74 35.69 A1.45 1.45 0 0 1 33.66 37.71 Z" fill="#fff"/>
    <path d="M37.46 31.91 A1.45 1.45 0 0 1 39.54 29.89 L42.34 32.79 A1.45 1.45 0 0 1 40.26 34.81 Z" fill="#fff"/>
    <path d="M40.26 32.79 A1.45 1.45 0 0 1 42.34 34.81 L39.54 37.71 A1.45 1.45 0 0 1 37.46 35.69 Z" fill="#fff"/>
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
    <path class="ko" d="M33.66 29.89 A1.45 1.45 0 0 1 35.74 31.91 L32.94 34.81 A1.45 1.45 0 0 1 30.86 32.79 Z"/>
    <path class="ko" d="M30.86 34.81 A1.45 1.45 0 0 1 32.94 32.79 L35.74 35.69 A1.45 1.45 0 0 1 33.66 37.71 Z"/>
    <path class="ko" d="M37.46 31.91 A1.45 1.45 0 0 1 39.54 29.89 L42.34 32.79 A1.45 1.45 0 0 1 40.26 34.81 Z"/>
    <path class="ko" d="M40.26 32.79 A1.45 1.45 0 0 1 42.34 34.81 L39.54 37.71 A1.45 1.45 0 0 1 37.46 35.69 Z"/>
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
    <path d="M34.7 30.9 L31.9 33.8 L34.7 36.7 M38.5 30.9 L41.3 33.8 L38.5 36.7"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
