// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hanger-search", label: "Hanger search", group: "Laundry & cleaning actions", story: "Hanger swings, lens looks round", color: "#12B886", accent: "#46C8FF",
  body: "wood", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="hanger">
    <path d="M24 16 V10.7 A3.2 3.2 0 1 0 20.8 7.5" fill="none" stroke="#0B8A64" stroke-width="2.4" stroke-linecap="round"/>
    <path class="sh" d="M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z M24 20.4 L15 26.3 H33 Z" fill="#0B8A64" fill-rule="evenodd" transform="translate(0 1.4)"/>
    <path d="M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z M24 20.4 L15 26.3 H33 Z" fill="#12B886" fill-rule="evenodd"/>
    <g data-part="towel">
    <path d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z" fill="#E0A21E"/>
    <path d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z" fill="#FFC94D"/>
    <rect class="dt" x="18" y="33.5" width="12" height="1.8" fill="#fff" opacity=".7"/>
    <rect class="dt" x="18" y="36.5" width="12" height="1.2" fill="#fff" opacity=".5"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="hanger">
    <path d="M24 11.9 A4.4 4.4 0 1 0 19.6 7.5 A1.2 1.2 0 0 0 22 7.5 A2 2 0 1 1 24 9.5 Z M22.8 10 H25.2 V17 H22.8 Z"/>
    <path d="M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z M24 20.4 L15 26.3 H33 Z" fill-rule="evenodd"/>
    <g data-part="towel">
    <path class="gap" d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <path d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <path class="gap" d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <path d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <rect class="ko dt" x="18" y="33.5" width="12" height="1.8"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="hanger">
    <path d="M24 16 V10.7 A3.2 3.2 0 1 0 20.8 7.5"/>
    <path class="s" d="M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z"/>
    <g data-part="towel">
    <path class="s" d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <path class="s lt" d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 1: [7.4, 6.5], 2: [28.4, 6.2], 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, hanger: "base", towel: "hanger", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
