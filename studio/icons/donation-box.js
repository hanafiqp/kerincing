// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "donation-box", label: "Donation box", group: "Money", story: "A coin drops in", color: "#FF5263", accent: "#FFBE2E",
  body: "wood", size: 1.4,
  glass: { front: ["box"], back: ["coin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="coin">
    <path class="sh" d="M17.4 9 A6.6 6.6 0 1 0 30.6 9 A6.6 6.6 0 1 0 17.4 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17.4 9 A6.6 6.6 0 1 0 30.6 9 A6.6 6.6 0 1 0 17.4 9 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M9.4 16 H38.6 A4.4 4.4 0 0 1 43 20.4 V40 A4.4 4.4 0 0 1 38.6 44.4 H9.4 A4.4 4.4 0 0 1 5 40 V20.4 A4.4 4.4 0 0 1 9.4 16 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9.4 16 H38.6 A4.4 4.4 0 0 1 43 20.4 V40 A4.4 4.4 0 0 1 38.6 44.4 H9.4 A4.4 4.4 0 0 1 5 40 V20.4 A4.4 4.4 0 0 1 9.4 16 Z" fill="#FF5263"/>
    <path d="M24 39.6 C20.26 36.96 16.3 33.88 16.3 30.36 C16.3 25.74 22.02 24.86 24 29.04 C25.98 24.86 31.7 25.74 31.7 30.36 C31.7 33.88 27.74 36.96 24 39.6 Z" fill="#ffd9dd"/>
    <path d="M15 21.6 L33 21.6" fill="none" stroke="#c14256" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="coin">
    <path class="gap" d="M17.4 9 A6.6 6.6 0 1 0 30.6 9 A6.6 6.6 0 1 0 17.4 9 Z"/>
    <path d="M17.4 9 A6.6 6.6 0 1 0 30.6 9 A6.6 6.6 0 1 0 17.4 9 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M9.4 16 H38.6 A4.4 4.4 0 0 1 43 20.4 V40 A4.4 4.4 0 0 1 38.6 44.4 H9.4 A4.4 4.4 0 0 1 5 40 V20.4 A4.4 4.4 0 0 1 9.4 16 Z"/>
    <path d="M9.4 16 H38.6 A4.4 4.4 0 0 1 43 20.4 V40 A4.4 4.4 0 0 1 38.6 44.4 H9.4 A4.4 4.4 0 0 1 5 40 V20.4 A4.4 4.4 0 0 1 9.4 16 Z"/>
    <path class="ko" d="M24 39.6 C20.26 36.96 16.3 33.88 16.3 30.36 C16.3 25.74 22.02 24.86 24 29.04 C25.98 24.86 31.7 25.74 31.7 30.36 C31.7 33.88 27.74 36.96 24 39.6 Z"/>
    <path class="ko" d="M15 21.7 Q15 23 16.3 23 L31.7 23 Q33 23 33 21.7 L33 21.5 Q33 20.2 31.7 20.2 L16.3 20.2 Q15 20.2 15 21.5 Z"/>
    </g>`,
  line: `
    <g data-part="coin">
    <path class="s ac" d="M17.4 9 A6.6 6.6 0 1 0 30.6 9 A6.6 6.6 0 1 0 17.4 9 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M9.4 16 H38.6 A4.4 4.4 0 0 1 43 20.4 V40 A4.4 4.4 0 0 1 38.6 44.4 H9.4 A4.4 4.4 0 0 1 5 40 V20.4 A4.4 4.4 0 0 1 9.4 16 Z"/>
    <path class="s lt" d="M24 39.6 C20.26 36.96 16.3 33.88 16.3 30.36 C16.3 25.74 22.02 24.86 24 29.04 C25.98 24.86 31.7 25.74 31.7 30.36 C31.7 33.88 27.74 36.96 24 39.6 Z"/>
    <path d="M15 21.6 L33 21.6"/>
    </g>`,
  pen: { 1: [38, 7.4] },
  parts: { coin: null, box: null },
  motion: [
    { verb: "slide", part: "coin", by: [0, 5], hold: 30, sfx: "coin" },
  ],
};
