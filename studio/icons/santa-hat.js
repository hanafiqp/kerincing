// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "santa-hat", label: "Santa hat", group: "Holidays", story: "Ho, ho, ho", color: "#FF5263", accent: "#A3B1CC",
  body: "cloth", size: 0.2,
  glass: { front: ["hat"], back: ["brim", "pom"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hat">
    <path class="sh" d="M8 33 C8 17 17 6 30 6 C37 6 41 12 41 20 C37 17 34 17 33 19 C36 24 38 28 39 33 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8 33 C8 17 17 6 30 6 C37 6 41 12 41 20 C37 17 34 17 33 19 C36 24 38 28 39 33 Z" fill="#FF5263"/>
    </g>
    <g data-part="brim">
    <path class="sh" d="M9.4 31 H36.6 A5.4 5.4 0 0 1 42 36.4 V36.6 A5.4 5.4 0 0 1 36.6 42 H9.4 A5.4 5.4 0 0 1 4 36.6 V36.4 A5.4 5.4 0 0 1 9.4 31 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M9.4 31 H36.6 A5.4 5.4 0 0 1 42 36.4 V36.6 A5.4 5.4 0 0 1 36.6 42 H9.4 A5.4 5.4 0 0 1 4 36.6 V36.4 A5.4 5.4 0 0 1 9.4 31 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="pom">
    <path class="sh" d="M35.4 23.4 A5 5 0 1 0 45.4 23.4 A5 5 0 1 0 35.4 23.4 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M35.4 23.4 A5 5 0 1 0 45.4 23.4 A5 5 0 1 0 35.4 23.4 Z" fill="#A3B1CC"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hat">
    <path class="gap" d="M8 33 C8 17 17 6 30 6 C37 6 41 12 41 20 C37 17 34 17 33 19 C36 24 38 28 39 33 Z"/>
    <path d="M8 33 C8 17 17 6 30 6 C37 6 41 12 41 20 C37 17 34 17 33 19 C36 24 38 28 39 33 Z"/>
    </g>
    <g data-part="brim">
    <path class="gap" d="M9.4 31 H36.6 A5.4 5.4 0 0 1 42 36.4 V36.6 A5.4 5.4 0 0 1 36.6 42 H9.4 A5.4 5.4 0 0 1 4 36.6 V36.4 A5.4 5.4 0 0 1 9.4 31 Z"/>
    <path d="M9.4 31 H36.6 A5.4 5.4 0 0 1 42 36.4 V36.6 A5.4 5.4 0 0 1 36.6 42 H9.4 A5.4 5.4 0 0 1 4 36.6 V36.4 A5.4 5.4 0 0 1 9.4 31 Z"/>
    </g>
    <g data-part="pom">
    <path class="gap" d="M35.4 23.4 A5 5 0 1 0 45.4 23.4 A5 5 0 1 0 35.4 23.4 Z"/>
    <path d="M35.4 23.4 A5 5 0 1 0 45.4 23.4 A5 5 0 1 0 35.4 23.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hat">
    <path class="s" d="M8 33 C8 17 17 6 30 6 C37 6 41 12 41 20 C37 17 34 17 33 19 C36 24 38 28 39 33 Z"/>
    </g>
    <g data-part="brim">
    <path class="s ac" d="M9.4 31 H36.6 A5.4 5.4 0 0 1 42 36.4 V36.6 A5.4 5.4 0 0 1 36.6 42 H9.4 A5.4 5.4 0 0 1 4 36.6 V36.4 A5.4 5.4 0 0 1 9.4 31 Z"/>
    </g>
    <g data-part="pom">
    <path class="s ac" d="M35.4 23.4 A5 5 0 1 0 45.4 23.4 A5 5 0 1 0 35.4 23.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [42.2, 7.4], 1: [15.2, 6.4] },
  parts: { all: null, hat: "all", brim: "all", pom: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 9, cycles: 2, tone: "none", sfx: "jingle" },
  ],
};
