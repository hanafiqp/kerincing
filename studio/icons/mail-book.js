// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-book", label: "Mail book", group: "Mail actions", story: "Flap lifts, pages turn", color: "#4C8DFF", accent: "#FF5263",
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
    <path class="sh" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#FF5263"/>
    <path d="M36.6 30.9 C35.4 30 33.6 29.8 32 30.1 V36.8 C33.6 36.5 35.4 36.7 36.6 37.7 C37.8 36.7 39.6 36.5 41.2 36.8 V30.1 C39.6 29.8 37.8 30 36.6 30.9 Z M36.6 36 Q37.27 36 37.27 35.33 L37.27 32.97 Q37.27 32.3 36.6 32.3 L36.6 32.3 Q35.93 32.3 35.93 32.97 L35.93 35.33 Q35.93 36 36.6 36 Z" fill="#fff"/>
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
    <path class="ko" d="M36.6 30.9 C35.4 30 33.6 29.8 32 30.1 V36.8 C33.6 36.5 35.4 36.7 36.6 37.7 C37.8 36.7 39.6 36.5 41.2 36.8 V30.1 C39.6 29.8 37.8 30 36.6 30.9 Z M36.6 36 Q37.27 36 37.27 35.33 L37.27 32.97 Q37.27 32.3 36.6 32.3 L36.6 32.3 Q35.93 32.3 35.93 32.97 L35.93 35.33 Q35.93 36 36.6 36 Z"/>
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
    <path class="s lt" d="M36.6 30.9 C35.4 30 33.6 29.8 32 30.1 V36.8 C33.6 36.5 35.4 36.7 36.6 37.7 C37.8 36.7 39.6 36.5 41.2 36.8 V30.1 C39.6 29.8 37.8 30 36.6 30.9 Z"/>
    <path d="M36.6 32.3 L36.6 36"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "ring", pivot: [36.6, 33.8], amp: 8, cycles: 2, tone: "none", sfx: "rustle", delay: 150 },
  ],
};
