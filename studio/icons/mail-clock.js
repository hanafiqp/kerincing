// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-clock", label: "Mail clock", group: "Mail", story: "Flap lifts, hands tick", color: "#4C8DFF", accent: "#B98CFF",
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
    <path class="sh" d="M27.6 33.8 A9 9 0 1 0 45.6 33.8 A9 9 0 1 0 27.6 33.8 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.6 33.8 A9 9 0 1 0 45.6 33.8 A9 9 0 1 0 27.6 33.8 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M37.7 33.8 A1.1 1.1 0 0 1 35.5 33.8 L35.5 29.12 A1.1 1.1 0 0 1 37.7 29.12 Z" fill="#fff"/>
    <path d="M36.09 34.77 A1.1 1.1 0 0 1 37.11 32.83 L40.53 34.63 A1.1 1.1 0 0 1 39.51 36.57 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M27.6 33.8 A9 9 0 1 0 45.6 33.8 A9 9 0 1 0 27.6 33.8 Z"/>
    <path d="M27.6 33.8 A9 9 0 1 0 45.6 33.8 A9 9 0 1 0 27.6 33.8 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.9 33.8 A1.3 1.3 0 0 1 35.3 33.8 L35.3 29.12 A1.3 1.3 0 0 1 37.9 29.12 Z"/>
    <path class="ko" d="M35.99 34.95 A1.3 1.3 0 0 1 37.21 32.65 L40.63 34.45 A1.3 1.3 0 0 1 39.41 36.75 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36.6" cy="33.8" r="9"/>
    <g data-part="hands">
    <path d="M36.6 29.12 V33.8 L40.02 35.6"/>
    </g>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null, hands: "mark" },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "spin", part: "hands", pivot: [36.6, 33.8], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
