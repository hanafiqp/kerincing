// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "toilet-clock", label: "Toilet clock", group: "Room & key actions", story: "Cistern fills, hands tick", color: "#7A86E0", accent: "#B98CFF",
  body: "ceramic", size: 1.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect data-part="flush" x="10" y="3.8" width="5" height="2.8" rx="1.2" fill="#7A86E0"/>
    <path class="sh" d="M14 26 H39 A2 2 0 0 1 41 28 V29 C41 35 36 38 31 39 V42 H33 A1 1 0 0 1 34 43 V44 H17 V43 A1 1 0 0 1 18 42 H20 V38.5 C16.5 36.5 14 33 14 29 Z" fill="#B3BAD8" transform="translate(0 1)"/>
    <path d="M14 26 H39 A2 2 0 0 1 41 28 V29 C41 35 36 38 31 39 V42 H33 A1 1 0 0 1 34 43 V44 H17 V43 A1 1 0 0 1 18 42 H20 V38.5 C16.5 36.5 14 33 14 29 Z" fill="#E6E9F8"/>
    <path class="sh" d="M10 6 H15 A3 3 0 0 1 18 9 V26 H7 V9 A3 3 0 0 1 10 6 Z" fill="#B3BAD8" transform="translate(0 1)"/>
    <path d="M10 6 H15 A3 3 0 0 1 18 9 V26 H7 V9 A3 3 0 0 1 10 6 Z" fill="#E6E9F8"/>
    <rect class="hl" x="9" y="9" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path class="dt" d="M21 29.5 C21 32 24 34 29 34 C33 34 36 32 37 29.5" fill="none" stroke="#B3BAD8" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="lid">
    <path class="sh" d="M19 23 H39.5 A1.5 1.5 0 0 1 41 24.5 A1.5 1.5 0 0 1 39.5 26 H18 V24 A1 1 0 0 1 19 23 Z" fill="#5562C2" transform="translate(0 1)"/>
    <path d="M19 23 H39.5 A1.5 1.5 0 0 1 41 24.5 A1.5 1.5 0 0 1 39.5 26 H18 V24 A1 1 0 0 1 19 23 Z" fill="#7A86E0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect data-part="flush" x="10" y="3.8" width="5" height="2.8" rx="1.2"/>
    <path d="M14 26 H39 A2 2 0 0 1 41 28 V29 C41 35 36 38 31 39 V42 H33 A1 1 0 0 1 34 43 V44 H17 V43 A1 1 0 0 1 18 42 H20 V38.5 C16.5 36.5 14 33 14 29 Z"/>
    <path d="M10 6 H15 A3 3 0 0 1 18 9 V26 H7 V9 A3 3 0 0 1 10 6 Z"/>
    <g data-part="lid">
    <path class="gap" d="M19 23 H39.5 A1.5 1.5 0 0 1 41 24.5 A1.5 1.5 0 0 1 39.5 26 H18 V24 A1 1 0 0 1 19 23 Z"/>
    <path d="M19 23 H39.5 A1.5 1.5 0 0 1 41 24.5 A1.5 1.5 0 0 1 39.5 26 H18 V24 A1 1 0 0 1 19 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <rect data-part="flush" class="s" x="10" y="3.5" width="5" height="3.5" rx="1.75"/>
    <path class="s lt" d="M14 26 H39 A2 2 0 0 1 41 28 V29 C41 35 36 38 31 39 V42 H33 A1 1 0 0 1 34 43 V44 H17 V43 A1 1 0 0 1 18 42 H20 V38.5 C16.5 36.5 14 33 14 29 Z"/>
    <path class="s lt" d="M10 6 H15 A3 3 0 0 1 18 9 V26 H7 V9 A3 3 0 0 1 10 6 Z"/>
    <path data-part="lid" class="s" d="M20 21.5 H38.75 A2.25 2.25 0 0 1 38.75 26 H18 V23.5 A2 2 0 0 1 20 21.5 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 1: [60.8, 6.6], 3: "M39.7 23.75 L19.3 23.75", 4: [0.2, 6.2] },
  parts: { base: null, flush: "base", lid: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "drip", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
