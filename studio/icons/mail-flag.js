// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-flag", label: "Mail flag", group: "Mail actions", story: "Flap lifts, flag waves", color: "#4C8DFF", accent: "#FF5263",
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
    <path d="M33.5 29.6 Q32.48 29.6 32.48 30.61 L32.48 37.18 Q32.48 38.2 33.5 38.2 L33.5 38.2 Q34.52 38.2 34.52 37.18 L34.52 30.61 Q34.52 29.6 33.5 29.6 Z" fill="#fff"/>
    <path d="M33.3 29.5 C35 28.6 36.4 29.2 37.6 29.8 C38.8 30.4 39.8 30.4 40.7 30 V35 C39.6 35.6 38.4 35.4 37.2 34.8 C36 34.2 34.6 34 33.3 34.8 Z" fill="#fff"/>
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
    <path class="ko" d="M33.5 29.6 Q32.48 29.6 32.48 30.61 L32.48 37.18 Q32.48 38.2 33.5 38.2 L33.5 38.2 Q34.52 38.2 34.52 37.18 L34.52 30.61 Q34.52 29.6 33.5 29.6 Z"/>
    <path class="ko" d="M33.3 29.5 C35 28.6 36.4 29.2 37.6 29.8 C38.8 30.4 39.8 30.4 40.7 30 V35 C39.6 35.6 38.4 35.4 37.2 34.8 C36 34.2 34.6 34 33.3 34.8 Z"/>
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
    <path class="s lt" d="M33.3 29.5 C35 28.6 36.4 29.2 37.6 29.8 C38.8 30.4 39.8 30.4 40.7 30 V35 C39.6 35.6 38.4 35.4 37.2 34.8 C36 34.2 34.6 34 33.3 34.8 Z"/>
    <path d="M33.5 29.6 L33.5 38.2"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "ring", pivot: [36.6, 33.8], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150 },
  ],
};
