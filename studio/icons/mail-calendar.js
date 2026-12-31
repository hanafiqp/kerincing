// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-calendar", label: "Mail calendar", group: "Mail actions", story: "Flap lifts, page flips", color: "#4C8DFF", accent: "#FF5263",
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
    <path d="M33.9 30.4 H39.3 A1.4 1.4 0 0 1 40.7 31.8 V36.8 A1.4 1.4 0 0 1 39.3 38.2 H33.9 A1.4 1.4 0 0 1 32.5 36.8 V31.8 A1.4 1.4 0 0 1 33.9 30.4 Z M34.3 29 H34.6 A.6 .6 0 0 1 35.2 29.6 V30.4 A.6 .6 0 0 1 34.6 31 H34.3 A.6 .6 0 0 1 33.7 30.4 V29.6 A.6 .6 0 0 1 34.3 29 Z M38.6 29 H38.9 A.6 .6 0 0 1 39.5 29.6 V30.4 A.6 .6 0 0 1 38.9 31 H38.6 A.6 .6 0 0 1 38 30.4 V29.6 A.6 .6 0 0 1 38.6 29 Z M34.4 33.1 Q33.8 33.1 33.8 33.7 L33.8 36.2 Q33.8 36.8 34.4 36.8 L38.8 36.8 Q39.4 36.8 39.4 36.2 L39.4 33.7 Q39.4 33.1 38.8 33.1 Z" fill="#fff"/>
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
    <path class="ko" d="M33.9 30.4 H39.3 A1.4 1.4 0 0 1 40.7 31.8 V36.8 A1.4 1.4 0 0 1 39.3 38.2 H33.9 A1.4 1.4 0 0 1 32.5 36.8 V31.8 A1.4 1.4 0 0 1 33.9 30.4 Z M34.3 29 H34.6 A.6 .6 0 0 1 35.2 29.6 V30.4 A.6 .6 0 0 1 34.6 31 H34.3 A.6 .6 0 0 1 33.7 30.4 V29.6 A.6 .6 0 0 1 34.3 29 Z M38.6 29 H38.9 A.6 .6 0 0 1 39.5 29.6 V30.4 A.6 .6 0 0 1 38.9 31 H38.6 A.6 .6 0 0 1 38 30.4 V29.6 A.6 .6 0 0 1 38.6 29 Z M34.4 33.1 Q33.8 33.1 33.8 33.7 L33.8 36.2 Q33.8 36.8 34.4 36.8 L38.8 36.8 Q39.4 36.8 39.4 36.2 L39.4 33.7 Q39.4 33.1 38.8 33.1 Z"/>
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
    <path class="s lt" d="M33.9 30.4 H39.3 A1.4 1.4 0 0 1 40.7 31.8 V36.8 A1.4 1.4 0 0 1 39.3 38.2 H33.9 A1.4 1.4 0 0 1 32.5 36.8 V31.8 A1.4 1.4 0 0 1 33.9 30.4 Z"/>
    <path class="s lt" d="M34.3 29 H34.6 A.6 .6 0 0 1 35.2 29.6 V30.4 A.6 .6 0 0 1 34.6 31 H34.3 A.6 .6 0 0 1 33.7 30.4 V29.6 A.6 .6 0 0 1 34.3 29 Z"/>
    <path class="s lt" d="M38.6 29 H38.9 A.6 .6 0 0 1 39.5 29.6 V30.4 A.6 .6 0 0 1 38.9 31 H38.6 A.6 .6 0 0 1 38 30.4 V29.6 A.6 .6 0 0 1 38.6 29 Z"/>
    <path class="s" d="M34.4 33.1 Q33.8 33.1 33.8 33.7 L33.8 36.2 Q33.8 36.8 34.4 36.8 L38.8 36.8 Q39.4 36.8 39.4 36.2 L39.4 33.7 Q39.4 33.1 38.8 33.1 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "slide", by: [0, -2.0999999999999996], hold: 70, sfx: "card", delay: 150 },
  ],
};
