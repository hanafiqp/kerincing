// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bottom-sheet", label: "Bottom sheet", group: "UI parts", story: "Slides up from below", color: "#4A90FF", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["sheet"], back: ["phone"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="phone">
    <path class="sh" d="M15 2.6 H33 A6 6 0 0 1 39 8.6 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 V8.6 A6 6 0 0 1 15 2.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M15 2.6 H33 A6 6 0 0 1 39 8.6 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 V8.6 A6 6 0 0 1 15 2.6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="sheet">
    <path class="sh" d="M9 25 A5 5 0 0 1 14 20 H34 A5 5 0 0 1 39 25 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 25 A5 5 0 0 1 14 20 H34 A5 5 0 0 1 39 25 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 Z" fill="#FFBE2E"/>
    <path d="M20 26 L28 26 M15.6 33.6 L32.4 33.6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="phone">
    <path class="gap" d="M15 2.6 H33 A6 6 0 0 1 39 8.6 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 V8.6 A6 6 0 0 1 15 2.6 Z"/>
    <path d="M15 2.6 H33 A6 6 0 0 1 39 8.6 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 V8.6 A6 6 0 0 1 15 2.6 Z"/>
    </g>
    <g data-part="sheet">
    <path class="gap" d="M9 25 A5 5 0 0 1 14 20 H34 A5 5 0 0 1 39 25 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 Z"/>
    <path d="M9 25 A5 5 0 0 1 14 20 H34 A5 5 0 0 1 39 25 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 Z"/>
    <path class="ko" d="M20 26.13 Q20 27.73 21.6 27.73 L26.4 27.73 Q28 27.73 28 26.13 L28 25.87 Q28 24.27 26.4 24.27 L21.6 24.27 Q20 24.27 20 25.87 Z"/>
    <path class="ko" d="M15.6 33.73 Q15.6 35.33 17.2 35.33 L30.8 35.33 Q32.4 35.33 32.4 33.73 L32.4 33.47 Q32.4 31.87 30.8 31.87 L17.2 31.87 Q15.6 31.87 15.6 33.47 Z"/>
    </g>`,
  line: `
    <g data-part="phone">
    <path class="s" d="M15 2.6 H33 A6 6 0 0 1 39 8.6 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 V8.6 A6 6 0 0 1 15 2.6 Z"/>
    </g>
    <g data-part="sheet">
    <path class="s ac" d="M9 25 A5 5 0 0 1 14 20 H34 A5 5 0 0 1 39 25 V39.4 A6 6 0 0 1 33 45.4 H15 A6 6 0 0 1 9 39.4 Z"/>
    <path d="M20 26 L28 26 M15.6 33.6 L32.4 33.6"/>
    </g>`,
  pen: { 0: [25.4, 7.4], 1: [18.2, 7.1] },
  parts: { phone: null, sheet: null },
  motion: [
    { verb: "slide", part: "sheet", by: [0, -5], hold: 50, sfx: "stepup" },
  ],
};
