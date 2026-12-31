// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beer-keg", label: "Beer keg", group: "Snacks & sweets", story: "Tap it", color: "#A3B1CC", accent: "#FF8A3D",
  body: "metal", size: 1.6,
  glass: { front: ["keg"], back: ["tap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tap">
    <path class="sh" d="M22.4 5 H25.6 A1.8 1.8 0 0 1 27.4 6.8 V14.2 A1.8 1.8 0 0 1 25.6 16 H22.4 A1.8 1.8 0 0 1 20.6 14.2 V6.8 A1.8 1.8 0 0 1 22.4 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.4 5 H25.6 A1.8 1.8 0 0 1 27.4 6.8 V14.2 A1.8 1.8 0 0 1 25.6 16 H22.4 A1.8 1.8 0 0 1 20.6 14.2 V6.8 A1.8 1.8 0 0 1 22.4 5 Z" fill="#FF8A3D"/>
    <path class="sh" d="M16 7.3 A2.3 2.3 0 0 1 16 2.7 L32 2.7 A2.3 2.3 0 0 1 32 7.3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M16 7.3 A2.3 2.3 0 0 1 16 2.7 L32 2.7 A2.3 2.3 0 0 1 32 7.3 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="keg">
    <path class="sh" d="M10 14 H38 V21 H40 V37 H38 V44.4 H10 V37 H8 V21 H10 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M10 14 H38 V21 H40 V37 H38 V44.4 H10 V37 H8 V21 H10 Z" fill="#A3B1CC"/>
    <path d="M10 22 L38 22 M10 36 L38 36" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tap">
    <path class="gap" d="M22.4 5 H25.6 A1.8 1.8 0 0 1 27.4 6.8 V14.2 A1.8 1.8 0 0 1 25.6 16 H22.4 A1.8 1.8 0 0 1 20.6 14.2 V6.8 A1.8 1.8 0 0 1 22.4 5 Z"/>
    <path d="M22.4 5 H25.6 A1.8 1.8 0 0 1 27.4 6.8 V14.2 A1.8 1.8 0 0 1 25.6 16 H22.4 A1.8 1.8 0 0 1 20.6 14.2 V6.8 A1.8 1.8 0 0 1 22.4 5 Z"/>
    <path class="gap" d="M16 7.3 A2.3 2.3 0 0 1 16 2.7 L32 2.7 A2.3 2.3 0 0 1 32 7.3 Z"/>
    <path d="M16 7.3 A2.3 2.3 0 0 1 16 2.7 L32 2.7 A2.3 2.3 0 0 1 32 7.3 Z"/>
    </g>
    <g data-part="keg">
    <path class="gap" d="M10 14 H38 V21 H40 V37 H38 V44.4 H10 V37 H8 V21 H10 Z"/>
    <path d="M10 14 H38 V21 H40 V37 H38 V44.4 H10 V37 H8 V21 H10 Z"/>
    <path class="ko" d="M10 22.12 Q10 23.62 11.5 23.62 L36.5 23.62 Q38 23.62 38 22.12 L38 21.88 Q38 20.38 36.5 20.38 L11.5 20.38 Q10 20.38 10 21.88 Z"/>
    <path class="ko" d="M10 36.12 Q10 37.62 11.5 37.62 L36.5 37.62 Q38 37.62 38 36.12 L38 35.88 Q38 34.38 36.5 34.38 L11.5 34.38 Q10 34.38 10 35.88 Z"/>
    </g>`,
  line: `
    <g data-part="tap">
    <path class="s ac" d="M22.4 5 H25.6 A1.8 1.8 0 0 1 27.4 6.8 V14.2 A1.8 1.8 0 0 1 25.6 16 H22.4 A1.8 1.8 0 0 1 20.6 14.2 V6.8 A1.8 1.8 0 0 1 22.4 5 Z"/>
    <path class="s ac" d="M16 7.3 A2.3 2.3 0 0 1 16 2.7 L32 2.7 A2.3 2.3 0 0 1 32 7.3 Z"/>
    </g>
    <g data-part="keg">
    <path class="s" d="M10 14 H38 V21 H40 V37 H38 V44.4 H10 V37 H8 V21 H10 Z"/>
    <path d="M10 22 L38 22 M10 36 L38 36"/>
    </g>`,
  pen: { 1: "M15.2 5 L32.8 5", 2: [64.4, 7.4] },
  parts: { tap: null, keg: null },
  motion: [
    { verb: "slide", part: "tap", by: [0, 2.6], hold: 90, sfx: "bubble" },
  ],
};
