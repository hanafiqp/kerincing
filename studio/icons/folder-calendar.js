// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-calendar", label: "Folder calendar", group: "Folder types", story: "Folder tips open, page flips", color: "#FFB431", accent: "#FF5263",
  body: "paper", size: 1.2,
  glass: { front: ["mark"], back: ["back", "front"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z" fill="#c18a31" transform="translate(0 0)"/>
    <path d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z" fill="#FFB431"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" fill="#c18a31" transform="translate(0 1.6)"/>
    <path d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z" fill="#FFB431"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z" fill="#FF5263"/>
    <path d="M33.3 31 H38.7 A1.4 1.4 0 0 1 40.1 32.4 V37.4 A1.4 1.4 0 0 1 38.7 38.8 H33.3 A1.4 1.4 0 0 1 31.9 37.4 V32.4 A1.4 1.4 0 0 1 33.3 31 Z M33.7 29.6 H34 A.6 .6 0 0 1 34.6 30.2 V31 A.6 .6 0 0 1 34 31.6 H33.7 A.6 .6 0 0 1 33.1 31 V30.2 A.6 .6 0 0 1 33.7 29.6 Z M38 29.6 H38.3 A.6 .6 0 0 1 38.9 30.2 V31 A.6 .6 0 0 1 38.3 31.6 H38 A.6 .6 0 0 1 37.4 31 V30.2 A.6 .6 0 0 1 38 29.6 Z M33.8 33.7 Q33.2 33.7 33.2 34.3 L33.2 36.8 Q33.2 37.4 33.8 37.4 L38.2 37.4 Q38.8 37.4 38.8 36.8 L38.8 34.3 Q38.8 33.7 38.2 33.7 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    <path d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    <path d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z"/>
    <path d="M27.3 34.4 A8.7 8.7 0 1 0 44.7 34.4 A8.7 8.7 0 1 0 27.3 34.4 Z"/>
    <path class="ko" d="M33.3 31 H38.7 A1.4 1.4 0 0 1 40.1 32.4 V37.4 A1.4 1.4 0 0 1 38.7 38.8 H33.3 A1.4 1.4 0 0 1 31.9 37.4 V32.4 A1.4 1.4 0 0 1 33.3 31 Z M33.7 29.6 H34 A.6 .6 0 0 1 34.6 30.2 V31 A.6 .6 0 0 1 34 31.6 H33.7 A.6 .6 0 0 1 33.1 31 V30.2 A.6 .6 0 0 1 33.7 29.6 Z M38 29.6 H38.3 A.6 .6 0 0 1 38.9 30.2 V31 A.6 .6 0 0 1 38.3 31.6 H38 A.6 .6 0 0 1 37.4 31 V30.2 A.6 .6 0 0 1 38 29.6 Z M33.8 33.7 Q33.2 33.7 33.2 34.3 L33.2 36.8 Q33.2 37.4 33.8 37.4 L38.2 37.4 Q38.8 37.4 38.8 36.8 L38.8 34.3 Q38.8 33.7 38.2 33.7 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s" d="M8 7 H16.6 A3 3 0 0 1 19 8.3 L20.6 10.6 H37 A3.4 3.4 0 0 1 40.4 14 V34 H4.6 V10.4 A3.4 3.4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M7 17 H38.4 A3.2 3.2 0 0 1 41.6 20.4 L40.6 37.8 A3.4 3.4 0 0 1 37.2 41 H7.8 A3.4 3.4 0 0 1 4.4 37.8 L3.8 20.4 A3.2 3.2 0 0 1 7 17 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36" cy="34.4" r="8.7"/>
    <path class="s lt" d="M33.3 31 H38.7 A1.4 1.4 0 0 1 40.1 32.4 V37.4 A1.4 1.4 0 0 1 38.7 38.8 H33.3 A1.4 1.4 0 0 1 31.9 37.4 V32.4 A1.4 1.4 0 0 1 33.3 31 Z"/>
    <path class="s lt" d="M33.7 29.6 H34 A.6 .6 0 0 1 34.6 30.2 V31 A.6 .6 0 0 1 34 31.6 H33.7 A.6 .6 0 0 1 33.1 31 V30.2 A.6 .6 0 0 1 33.7 29.6 Z"/>
    <path class="s lt" d="M38 29.6 H38.3 A.6 .6 0 0 1 38.9 30.2 V31 A.6 .6 0 0 1 38.3 31.6 H38 A.6 .6 0 0 1 37.4 31 V30.2 A.6 .6 0 0 1 38 29.6 Z"/>
    <path class="s" d="M33.8 33.7 Q33.2 33.7 33.2 34.3 L33.2 36.8 Q33.2 37.4 33.8 37.4 L38.2 37.4 Q38.8 37.4 38.8 36.8 L38.8 34.3 Q38.8 33.7 38.2 33.7 Z"/>
    </g>`,
  pen: { 0: [21.2, 7.4] },
  parts: { back: null, front: null, mark: null },
  motion: [
    { verb: "open", part: "front", hinge: [23, 41], mode: "fold", fold: 0.72, hold: 260, material: "paper" },
    { part: "mark", verb: "slide", by: [0, -2.0999999999999996], hold: 70, sfx: "card", delay: 150 },
  ],
};
