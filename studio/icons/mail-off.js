// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-off", label: "Mail off", group: "Mail", story: "Flap lifts, line strikes it out", color: "#4C8DFF", accent: "#FF5263",
  body: "paper", size: 0.6,
  glass: { front: ["flap", "mark"], back: ["mail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mail">
    <path class="sh" d="M8 11 H40 A4 4 0 0 1 44 15 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V15 A4 4 0 0 1 8 11 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M8 11 H40 A4 4 0 0 1 44 15 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V15 A4 4 0 0 1 8 11 Z" fill="#4C8DFF"/>
    </g>
    <g data-part="flap">
    <path d="M8 11 H40 Q44 11 41 13.1 L26.8 20.4 A6 6 0 0 1 21.2 20.4 L7 13.1 Q4 11 8 11 Z" fill="#77a8ff"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mail">
    <path d="M8 11 H40 A4 4 0 0 1 44 15 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V15 A4 4 0 0 1 8 11 Z"/>
    </g>
    <g data-part="flap">
    <path class="gap" d="M8 11 H40 Q44 11 41 13.1 L26.8 20.4 A6 6 0 0 1 21.2 20.4 L7 13.1 Q4 11 8 11 Z"/>
    <path d="M8 11 H40 Q44 11 41 13.1 L26.8 20.4 A6 6 0 0 1 21.2 20.4 L7 13.1 Q4 11 8 11 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 11 H40 A4 4 0 0 1 44 15 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V15 A4 4 0 0 1 8 11 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 11 H40 Q44 11 41 13.1 L26.8 20.4 A6 6 0 0 1 21.2 20.4 L7 13.1 Q4 11 8 11 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [42.8, 7.4], 2: "M6.45 5.42 L41.55 42.58" },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 11], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
