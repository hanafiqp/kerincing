// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sliders", label: "Sliders", group: "Basics", story: "Knobs slide to a new setting", color: "#5865F2", accent: "#FFC83D",
  body: "ui", size: 0.9,
  glass: { front: ["knob1", "knob2", "knob3"], back: ["tracks"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tracks">
    <path class="sh" d="M7.3 8.1 H40.7 A2.9 2.9 0 0 1 43.6 11 V11 A2.9 2.9 0 0 1 40.7 13.9 H7.3 A2.9 2.9 0 0 1 4.4 11 V11 A2.9 2.9 0 0 1 7.3 8.1 Z" fill="#4550c0" transform="translate(0 1.6)"/>
    <path d="M7.3 8.1 H40.7 A2.9 2.9 0 0 1 43.6 11 V11 A2.9 2.9 0 0 1 40.7 13.9 H7.3 A2.9 2.9 0 0 1 4.4 11 V11 A2.9 2.9 0 0 1 7.3 8.1 Z" fill="#5865F2"/>
    <path class="sh" d="M7.3 21.1 H40.7 A2.9 2.9 0 0 1 43.6 24 V24 A2.9 2.9 0 0 1 40.7 26.9 H7.3 A2.9 2.9 0 0 1 4.4 24 V24 A2.9 2.9 0 0 1 7.3 21.1 Z" fill="#4550c0" transform="translate(0 1.6)"/>
    <path d="M7.3 21.1 H40.7 A2.9 2.9 0 0 1 43.6 24 V24 A2.9 2.9 0 0 1 40.7 26.9 H7.3 A2.9 2.9 0 0 1 4.4 24 V24 A2.9 2.9 0 0 1 7.3 21.1 Z" fill="#5865F2"/>
    <path class="sh" d="M7.3 34.1 H40.7 A2.9 2.9 0 0 1 43.6 37 V37 A2.9 2.9 0 0 1 40.7 39.9 H7.3 A2.9 2.9 0 0 1 4.4 37 V37 A2.9 2.9 0 0 1 7.3 34.1 Z" fill="#4550c0" transform="translate(0 1.6)"/>
    <path d="M7.3 34.1 H40.7 A2.9 2.9 0 0 1 43.6 37 V37 A2.9 2.9 0 0 1 40.7 39.9 H7.3 A2.9 2.9 0 0 1 4.4 37 V37 A2.9 2.9 0 0 1 7.3 34.1 Z" fill="#5865F2"/>
    </g>
    <g data-part="knob1">
    <path class="sh" d="M26.1 11 A5.9 5.9 0 1 0 37.9 11 A5.9 5.9 0 1 0 26.1 11 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M26.1 11 A5.9 5.9 0 1 0 37.9 11 A5.9 5.9 0 1 0 26.1 11 Z" fill="#FFC83D"/>
    </g>
    <g data-part="knob2">
    <path class="sh" d="M9.1 24 A5.9 5.9 0 1 0 20.9 24 A5.9 5.9 0 1 0 9.1 24 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M9.1 24 A5.9 5.9 0 1 0 20.9 24 A5.9 5.9 0 1 0 9.1 24 Z" fill="#FFC83D"/>
    </g>
    <g data-part="knob3">
    <path class="sh" d="M23.1 37 A5.9 5.9 0 1 0 34.9 37 A5.9 5.9 0 1 0 23.1 37 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M23.1 37 A5.9 5.9 0 1 0 34.9 37 A5.9 5.9 0 1 0 23.1 37 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tracks">
    <path class="gap" d="M7.3 8.1 H40.7 A2.9 2.9 0 0 1 43.6 11 V11 A2.9 2.9 0 0 1 40.7 13.9 H7.3 A2.9 2.9 0 0 1 4.4 11 V11 A2.9 2.9 0 0 1 7.3 8.1 Z"/>
    <path d="M7.3 8.1 H40.7 A2.9 2.9 0 0 1 43.6 11 V11 A2.9 2.9 0 0 1 40.7 13.9 H7.3 A2.9 2.9 0 0 1 4.4 11 V11 A2.9 2.9 0 0 1 7.3 8.1 Z"/>
    <path class="gap" d="M7.3 21.1 H40.7 A2.9 2.9 0 0 1 43.6 24 V24 A2.9 2.9 0 0 1 40.7 26.9 H7.3 A2.9 2.9 0 0 1 4.4 24 V24 A2.9 2.9 0 0 1 7.3 21.1 Z"/>
    <path d="M7.3 21.1 H40.7 A2.9 2.9 0 0 1 43.6 24 V24 A2.9 2.9 0 0 1 40.7 26.9 H7.3 A2.9 2.9 0 0 1 4.4 24 V24 A2.9 2.9 0 0 1 7.3 21.1 Z"/>
    <path class="gap" d="M7.3 34.1 H40.7 A2.9 2.9 0 0 1 43.6 37 V37 A2.9 2.9 0 0 1 40.7 39.9 H7.3 A2.9 2.9 0 0 1 4.4 37 V37 A2.9 2.9 0 0 1 7.3 34.1 Z"/>
    <path d="M7.3 34.1 H40.7 A2.9 2.9 0 0 1 43.6 37 V37 A2.9 2.9 0 0 1 40.7 39.9 H7.3 A2.9 2.9 0 0 1 4.4 37 V37 A2.9 2.9 0 0 1 7.3 34.1 Z"/>
    </g>
    <g data-part="knob1">
    <path class="gap" d="M26.1 11 A5.9 5.9 0 1 0 37.9 11 A5.9 5.9 0 1 0 26.1 11 Z"/>
    <path d="M26.1 11 A5.9 5.9 0 1 0 37.9 11 A5.9 5.9 0 1 0 26.1 11 Z"/>
    </g>
    <g data-part="knob2">
    <path class="gap" d="M9.1 24 A5.9 5.9 0 1 0 20.9 24 A5.9 5.9 0 1 0 9.1 24 Z"/>
    <path d="M9.1 24 A5.9 5.9 0 1 0 20.9 24 A5.9 5.9 0 1 0 9.1 24 Z"/>
    </g>
    <g data-part="knob3">
    <path class="gap" d="M23.1 37 A5.9 5.9 0 1 0 34.9 37 A5.9 5.9 0 1 0 23.1 37 Z"/>
    <path d="M23.1 37 A5.9 5.9 0 1 0 34.9 37 A5.9 5.9 0 1 0 23.1 37 Z"/>
    </g>`,
  line: `
    <g data-part="tracks">
    <path d="M5 11 H43 M5 24 H43 M5 37 H43"/>
    </g>
    <g data-part="knob1">
    <path class="s ac" d="M26.1 11 A5.9 5.9 0 1 0 37.9 11 A5.9 5.9 0 1 0 26.1 11 Z"/>
    </g>
    <g data-part="knob2">
    <path class="s ac" d="M9.1 24 A5.9 5.9 0 1 0 20.9 24 A5.9 5.9 0 1 0 9.1 24 Z"/>
    </g>
    <g data-part="knob3">
    <path class="s ac" d="M23.1 37 A5.9 5.9 0 1 0 34.9 37 A5.9 5.9 0 1 0 23.1 37 Z"/>
    </g>`,
  pen: {},
  parts: { tracks: null, knob1: null, knob2: null, knob3: null },
  motion: [
    { verb: "slide", part: "knob1", by: [-9, 0], hold: 120, delay: 0, sfx: "tune" },
    { verb: "slide", part: "knob2", by: [9, 0], hold: 120, delay: 110, material: "switch", sfx: "none" },
    { verb: "slide", part: "knob3", by: [-9, 0], hold: 120, delay: 220, material: "switch", sfx: "none" },
  ],
};
