// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-gift", label: "Mail gift", group: "Mail actions", story: "Flap lifts, bow wiggles", color: "#4C8DFF", accent: "#FF6FA5",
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
    <path class="sh" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#c15787" transform="translate(0 1.1)"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#FF6FA5"/>
    <path d="M36.6 31.4 Q37.19 30.84 36.63 30.25 L35.85 29.43 Q35.29 28.84 34.7 29.4 L34.7 29.4 Q34.11 29.96 34.67 30.55 L35.45 31.37 Q36.01 31.96 36.6 31.4 Z" fill="#fff"/>
    <path d="M36.6 31.4 Q37.19 31.96 37.75 31.37 L38.53 30.55 Q39.09 29.96 38.5 29.4 L38.5 29.4 Q37.91 28.84 37.35 29.43 L36.57 30.25 Q36.01 30.84 36.6 31.4 Z" fill="#fff"/>
    <path d="M32.8 31.6 H40.4 A.6 .6 0 0 1 41 32.2 V33.3 A.6 .6 0 0 1 40.4 33.9 H32.8 A.6 .6 0 0 1 32.2 33.3 V32.2 A.6 .6 0 0 1 32.8 31.6 Z" fill="#fff"/>
    <path d="M32.9 34.9 Q32.9 34.7 33.1 34.7 L40.1 34.7 Q40.3 34.7 40.3 34.9 L40.3 37.2 Q40.3 38.3 39.2 38.3 L34 38.3 Q32.9 38.3 32.9 37.2 Z" fill="#fff"/>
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
    <path class="ko" d="M36.6 31.4 Q37.19 30.84 36.63 30.25 L35.85 29.43 Q35.29 28.84 34.7 29.4 L34.7 29.4 Q34.11 29.96 34.67 30.55 L35.45 31.37 Q36.01 31.96 36.6 31.4 Z"/>
    <path class="ko" d="M36.6 31.4 Q37.19 31.96 37.75 31.37 L38.53 30.55 Q39.09 29.96 38.5 29.4 L38.5 29.4 Q37.91 28.84 37.35 29.43 L36.57 30.25 Q36.01 30.84 36.6 31.4 Z"/>
    <path class="ko" d="M32.8 31.6 H40.4 A.6 .6 0 0 1 41 32.2 V33.3 A.6 .6 0 0 1 40.4 33.9 H32.8 A.6 .6 0 0 1 32.2 33.3 V32.2 A.6 .6 0 0 1 32.8 31.6 Z"/>
    <path class="ko" d="M32.9 34.9 Q32.9 34.7 33.1 34.7 L40.1 34.7 Q40.3 34.7 40.3 34.9 L40.3 37.2 Q40.3 38.3 39.2 38.3 L34 38.3 Q32.9 38.3 32.9 37.2 Z"/>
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
    <path class="s lt" d="M32.8 31.6 H40.4 A.6 .6 0 0 1 41 32.2 V33.3 A.6 .6 0 0 1 40.4 33.9 H32.8 A.6 .6 0 0 1 32.2 33.3 V32.2 A.6 .6 0 0 1 32.8 31.6 Z"/>
    <path class="s lt" d="M32.9 34.9 Q32.9 34.7 33.1 34.7 L40.1 34.7 Q40.3 34.7 40.3 34.9 L40.3 37.2 Q40.3 38.3 39.2 38.3 L34 38.3 Q32.9 38.3 32.9 37.2 Z"/>
    <path d="M36.6 31.4 L34.7 29.4 M36.6 31.4 L38.5 29.4"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "ring", pivot: [36.6, 33.8], amp: 9, cycles: 2, tone: "none", sfx: "sparkle", delay: 150 },
  ],
};
