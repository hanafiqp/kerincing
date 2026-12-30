// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "canned-food", label: "Canned food", group: "Food", story: "Tab snaps open", color: "#FF5263", accent: "#8FA6C6",
  body: "metal", size: 0.6,
  glass: { front: ["can"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="can">
    <path class="sh" d="M8 10 H40 V38 A6 4 0 0 1 34 43.4 H14 A6 4 0 0 1 8 38 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8 10 H40 V38 A6 4 0 0 1 34 43.4 H14 A6 4 0 0 1 8 38 Z" fill="#FF5263"/>
    <path d="M8 19 H40 V34 H8 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="lid">
    <path class="sh" d="M9.2 4.6 H38.8 A3.6 3.6 0 0 1 42.4 8.2 V9.4 A3.6 3.6 0 0 1 38.8 13 H9.2 A3.6 3.6 0 0 1 5.6 9.4 V8.2 A3.6 3.6 0 0 1 9.2 4.6 Z" fill="#6e809f" transform="translate(0 1.6)"/>
    <path d="M9.2 4.6 H38.8 A3.6 3.6 0 0 1 42.4 8.2 V9.4 A3.6 3.6 0 0 1 38.8 13 H9.2 A3.6 3.6 0 0 1 5.6 9.4 V8.2 A3.6 3.6 0 0 1 9.2 4.6 Z" fill="#8FA6C6"/>
    </g>
    <g data-part="label">
    <circle cx="24" cy="26.6" r="4.4" fill="#c14256"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="can">
    <path class="gap" d="M8 10 H40 V38 A6 4 0 0 1 34 43.4 H14 A6 4 0 0 1 8 38 Z"/>
    <path d="M8 10 H40 V38 A6 4 0 0 1 34 43.4 H14 A6 4 0 0 1 8 38 Z"/>
    <path class="ko" d="M8 19 H40 V34 H8 Z"/>
    </g>
    <g data-part="lid">
    <path class="gap" d="M9.2 4.6 H38.8 A3.6 3.6 0 0 1 42.4 8.2 V9.4 A3.6 3.6 0 0 1 38.8 13 H9.2 A3.6 3.6 0 0 1 5.6 9.4 V8.2 A3.6 3.6 0 0 1 9.2 4.6 Z"/>
    <path d="M9.2 4.6 H38.8 A3.6 3.6 0 0 1 42.4 8.2 V9.4 A3.6 3.6 0 0 1 38.8 13 H9.2 A3.6 3.6 0 0 1 5.6 9.4 V8.2 A3.6 3.6 0 0 1 9.2 4.6 Z"/>
    </g>
    <g data-part="label">
    <circle class="ko" cx="24" cy="26.6" r="4.4"/>
    </g>`,
  line: `
    <g data-part="can">
    <path class="s" d="M8 10 H40 V38 A6 4 0 0 1 34 43.4 H14 A6 4 0 0 1 8 38 Z"/>
    <path class="s lt" d="M8 19 H40 V34 H8 Z"/>
    </g>
    <g data-part="lid">
    <path class="s ac" d="M9.2 4.6 H38.8 A3.6 3.6 0 0 1 42.4 8.2 V9.4 A3.6 3.6 0 0 1 38.8 13 H9.2 A3.6 3.6 0 0 1 5.6 9.4 V8.2 A3.6 3.6 0 0 1 9.2 4.6 Z"/>
    </g>
    <g data-part="label">
    <circle class="dot" cx="24" cy="26.6" r="3.74"/>
    </g>`,
  pen: { 0: [71, 7.4], 1: [19.4, 6.7] },
  parts: { can: null, lid: null, label: null },
  motion: [
    { verb: "open", hinge: [10, 8], angle: -12, hold: 120, material: "soft", sfx: "clink", part: "lid" },
  ],
};
