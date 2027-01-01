// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "petty-cash", label: "Petty cash", group: "Money matters", story: "For stamps and biscuits", color: "#16B8C4", accent: "#FFBE2E",
  body: "metal", size: 0.6,
  glass: { front: ["tin"], back: ["coins"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="coins">
    <path class="sh" d="M6 17.4 A8.6 8.6 0 1 0 23.2 17.4 A8.6 8.6 0 1 0 6 17.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6 17.4 A8.6 8.6 0 1 0 23.2 17.4 A8.6 8.6 0 1 0 6 17.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M25 17.4 A8.6 8.6 0 1 0 42.2 17.4 A8.6 8.6 0 1 0 25 17.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M25 17.4 A8.6 8.6 0 1 0 42.2 17.4 A8.6 8.6 0 1 0 25 17.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M15.4 12 A8.6 8.6 0 1 0 32.6 12 A8.6 8.6 0 1 0 15.4 12 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15.4 12 A8.6 8.6 0 1 0 32.6 12 A8.6 8.6 0 1 0 15.4 12 Z" fill="#FFBE2E"/>
    <path d="M24 8.6 L24 15" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="tin">
    <path class="sh" d="M9 24 H39 A4.4 4.4 0 0 1 43.4 28.4 V40.6 A4.4 4.4 0 0 1 39 45 H9 A4.4 4.4 0 0 1 4.6 40.6 V28.4 A4.4 4.4 0 0 1 9 24 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9 24 H39 A4.4 4.4 0 0 1 43.4 28.4 V40.6 A4.4 4.4 0 0 1 39 45 H9 A4.4 4.4 0 0 1 4.6 40.6 V28.4 A4.4 4.4 0 0 1 9 24 Z" fill="#16B8C4"/>
    <path class="sh" d="M5.4 21 H42.6 A3 3 0 0 1 45.6 24 V26 A3 3 0 0 1 42.6 29 H5.4 A3 3 0 0 1 2.4 26 V24 A3 3 0 0 1 5.4 21 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5.4 21 H42.6 A3 3 0 0 1 45.6 24 V26 A3 3 0 0 1 42.6 29 H5.4 A3 3 0 0 1 2.4 26 V24 A3 3 0 0 1 5.4 21 Z" fill="#16B8C4"/>
    <path d="M20 37 L28 37" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="coins">
    <path class="gap" d="M6 17.4 A8.6 8.6 0 1 0 23.2 17.4 A8.6 8.6 0 1 0 6 17.4 Z"/>
    <path d="M6 17.4 A8.6 8.6 0 1 0 23.2 17.4 A8.6 8.6 0 1 0 6 17.4 Z"/>
    <path class="gap" d="M25 17.4 A8.6 8.6 0 1 0 42.2 17.4 A8.6 8.6 0 1 0 25 17.4 Z"/>
    <path d="M25 17.4 A8.6 8.6 0 1 0 42.2 17.4 A8.6 8.6 0 1 0 25 17.4 Z"/>
    <path class="gap" d="M15.4 12 A8.6 8.6 0 1 0 32.6 12 A8.6 8.6 0 1 0 15.4 12 Z"/>
    <path d="M15.4 12 A8.6 8.6 0 1 0 32.6 12 A8.6 8.6 0 1 0 15.4 12 Z"/>
    <path class="ko" d="M23.86 8.6 Q22.16 8.6 22.16 10.3 L22.16 13.3 Q22.16 15 23.86 15 L24.14 15 Q25.84 15 25.84 13.3 L25.84 10.3 Q25.84 8.6 24.14 8.6 Z"/>
    </g>
    <g data-part="tin">
    <path class="gap" d="M9 24 H39 A4.4 4.4 0 0 1 43.4 28.4 V40.6 A4.4 4.4 0 0 1 39 45 H9 A4.4 4.4 0 0 1 4.6 40.6 V28.4 A4.4 4.4 0 0 1 9 24 Z"/>
    <path d="M9 24 H39 A4.4 4.4 0 0 1 43.4 28.4 V40.6 A4.4 4.4 0 0 1 39 45 H9 A4.4 4.4 0 0 1 4.6 40.6 V28.4 A4.4 4.4 0 0 1 9 24 Z"/>
    <path class="gap" d="M5.4 21 H42.6 A3 3 0 0 1 45.6 24 V26 A3 3 0 0 1 42.6 29 H5.4 A3 3 0 0 1 2.4 26 V24 A3 3 0 0 1 5.4 21 Z"/>
    <path d="M5.4 21 H42.6 A3 3 0 0 1 45.6 24 V26 A3 3 0 0 1 42.6 29 H5.4 A3 3 0 0 1 2.4 26 V24 A3 3 0 0 1 5.4 21 Z"/>
    <path class="ko" d="M20 37.14 Q20 38.84 21.7 38.84 L26.3 38.84 Q28 38.84 28 37.14 L28 36.86 Q28 35.16 26.3 35.16 L21.7 35.16 Q20 35.16 20 36.86 Z"/>
    </g>`,
  line: `
    <g data-part="coins">
    <path class="s ac" d="M6 17.4 A8.6 8.6 0 1 0 23.2 17.4 A8.6 8.6 0 1 0 6 17.4 Z"/>
    <path class="s ac" d="M25 17.4 A8.6 8.6 0 1 0 42.2 17.4 A8.6 8.6 0 1 0 25 17.4 Z"/>
    <path class="s ac" d="M15.4 12 A8.6 8.6 0 1 0 32.6 12 A8.6 8.6 0 1 0 15.4 12 Z"/>
    <path d="M24 8.6 L24 15"/>
    </g>
    <g data-part="tin">
    <path class="s" d="M9 24 H39 A4.4 4.4 0 0 1 43.4 28.4 V40.6 A4.4 4.4 0 0 1 39 45 H9 A4.4 4.4 0 0 1 4.6 40.6 V28.4 A4.4 4.4 0 0 1 9 24 Z"/>
    <path class="s" d="M5.4 21 H42.6 A3 3 0 0 1 45.6 24 V26 A3 3 0 0 1 42.6 29 H5.4 A3 3 0 0 1 2.4 26 V24 A3 3 0 0 1 5.4 21 Z"/>
    <path d="M20 37 L28 37"/>
    </g>`,
  pen: { 4: [42.8, 7.4], 5: [55.4, 6.9] },
  parts: { coins: null, tin: null },
  motion: [
    { verb: "slide", part: "coins", by: [0, -4], hold: 50, sfx: "coin" },
  ],
};
