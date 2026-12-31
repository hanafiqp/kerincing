// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bag-gift", label: "Bag gift", group: "Cart & bag", story: "Bag swings, bow wiggles", color: "#FF8A3D", accent: "#FF6FA5", accent2: "#7C5CFA",
  body: "paper", size: 1.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="bag">
    <path d="M16.5 19 V14 A7.5 7.5 0 0 1 31.5 14 V19" fill="none" stroke="#D9661C" stroke-width="2.4" stroke-linecap="round"/>
    <g data-part="item">
    <path d="M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z" fill="#7C5CFA"/>
    <rect class="dt" x="22.6" y="13" width="2.8" height="11" fill="#FFE3CC" opacity=".8"/>
    </g>
    <path class="sh" d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z" fill="#D9661C" transform="translate(0 1.6)"/>
    <path d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z" fill="#FF8A3D"/>
    <rect class="dt" x="9.4" y="18" width="29.2" height="2.6" fill="#D9661C" opacity=".5"/>
    <circle cx="24" cy="31.5" r="4.5" fill="#FFE3CC"/>
    <rect class="hl" x="12" y="24" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c15787" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF6FA5"/>
    <path d="M35.6 32.2 Q36.19 31.64 35.63 31.05 L34.85 30.23 Q34.29 29.64 33.7 30.2 L33.7 30.2 Q33.11 30.76 33.67 31.35 L34.45 32.17 Q35.01 32.76 35.6 32.2 Z" fill="#fff"/>
    <path d="M35.6 32.2 Q36.19 32.76 36.75 32.17 L37.53 31.35 Q38.09 30.76 37.5 30.2 L37.5 30.2 Q36.91 29.64 36.35 30.23 L35.57 31.05 Q35.01 31.64 35.6 32.2 Z" fill="#fff"/>
    <path d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z" fill="#fff"/>
    <path d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="bag">
    <path d="M15.3 19 V14 A8.7 8.7 0 0 1 32.7 14 V19 H30.3 V14 A6.3 6.3 0 0 0 17.7 14 V19 Z"/>
    <g data-part="item">
    <path class="gap" d="M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z"/>
    <path d="M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z"/>
    </g>
    <path class="gap" d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z"/>
    <path d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z"/>
    <circle class="ko" cx="24" cy="31.5" r="4.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 32.2 Q36.19 31.64 35.63 31.05 L34.85 30.23 Q34.29 29.64 33.7 30.2 L33.7 30.2 Q33.11 30.76 33.67 31.35 L34.45 32.17 Q35.01 32.76 35.6 32.2 Z"/>
    <path class="ko" d="M35.6 32.2 Q36.19 32.76 36.75 32.17 L37.53 31.35 Q38.09 30.76 37.5 30.2 L37.5 30.2 Q36.91 29.64 36.35 30.23 L35.57 31.05 Q35.01 31.64 35.6 32.2 Z"/>
    <path class="ko" d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z"/>
    <path class="ko" d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="bag">
    <path d="M16.5 19 V14 A7.5 7.5 0 0 1 31.5 14 V19"/>
    <g data-part="item">
    <path class="s a2" d="M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z"/>
    </g>
    <path class="s" d="M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z"/>
    <circle class="s lt" cx="24" cy="31.5" r="4.5"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z"/>
    <path class="s lt" d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z"/>
    <path d="M35.6 32.2 L33.7 30.2 M35.6 32.2 L37.5 30.2"/>
    </g>`,
  pen: { 2: [96.8, 7.4] },
  parts: { base: null, bag: "base", item: "bag", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 7], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 9, cycles: 2, tone: "none", sfx: "sparkle", delay: 150 },
  ],
};
