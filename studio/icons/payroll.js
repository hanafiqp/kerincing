// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "payroll", label: "Payroll", group: "Business papers", story: "Payday for the whole team", color: "#2FC274", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["people"], back: ["coins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="people">
    <path class="sh" d="M7 11 A6 6 0 1 0 19 11 A6 6 0 1 0 7 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M7 11 A6 6 0 1 0 19 11 A6 6 0 1 0 7 11 Z" fill="#2FC274"/>
    <path class="sh" d="M29 11 A6 6 0 1 0 41 11 A6 6 0 1 0 29 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M29 11 A6 6 0 1 0 41 11 A6 6 0 1 0 29 11 Z" fill="#2FC274"/>
    <path class="sh" d="M3 29 C3 21.6 7 19 13 19 C19 19 23 21.6 23 29 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M3 29 C3 21.6 7 19 13 19 C19 19 23 21.6 23 29 Z" fill="#2FC274"/>
    <path class="sh" d="M25 29 C25 21.6 29 19 35 19 C41 19 45 21.6 45 29 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M25 29 C25 21.6 29 19 35 19 C41 19 45 21.6 45 29 Z" fill="#2FC274"/>
    </g>
    <g data-part="coins">
    <path class="sh" d="M8 33 H19 A3 3 0 0 1 22 36 V41 A3 3 0 0 1 19 44 H8 A3 3 0 0 1 5 41 V36 A3 3 0 0 1 8 33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 33 H19 A3 3 0 0 1 22 36 V41 A3 3 0 0 1 19 44 H8 A3 3 0 0 1 5 41 V36 A3 3 0 0 1 8 33 Z" fill="#FFBE2E"/>
    <path class="sh" d="M29 33 H40 A3 3 0 0 1 43 36 V41 A3 3 0 0 1 40 44 H29 A3 3 0 0 1 26 41 V36 A3 3 0 0 1 29 33 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M29 33 H40 A3 3 0 0 1 43 36 V41 A3 3 0 0 1 40 44 H29 A3 3 0 0 1 26 41 V36 A3 3 0 0 1 29 33 Z" fill="#FFBE2E"/>
    <circle cx="13.5" cy="38.5" r="2.5" fill="#fff"/>
    <circle cx="34.5" cy="38.5" r="2.5" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="people">
    <path class="gap" d="M7 11 A6 6 0 1 0 19 11 A6 6 0 1 0 7 11 Z"/>
    <path d="M7 11 A6 6 0 1 0 19 11 A6 6 0 1 0 7 11 Z"/>
    <path class="gap" d="M29 11 A6 6 0 1 0 41 11 A6 6 0 1 0 29 11 Z"/>
    <path d="M29 11 A6 6 0 1 0 41 11 A6 6 0 1 0 29 11 Z"/>
    <path class="gap" d="M3 29 C3 21.6 7 19 13 19 C19 19 23 21.6 23 29 Z"/>
    <path d="M3 29 C3 21.6 7 19 13 19 C19 19 23 21.6 23 29 Z"/>
    <path class="gap" d="M25 29 C25 21.6 29 19 35 19 C41 19 45 21.6 45 29 Z"/>
    <path d="M25 29 C25 21.6 29 19 35 19 C41 19 45 21.6 45 29 Z"/>
    </g>
    <g data-part="coins">
    <path class="gap" d="M8 33 H19 A3 3 0 0 1 22 36 V41 A3 3 0 0 1 19 44 H8 A3 3 0 0 1 5 41 V36 A3 3 0 0 1 8 33 Z"/>
    <path d="M8 33 H19 A3 3 0 0 1 22 36 V41 A3 3 0 0 1 19 44 H8 A3 3 0 0 1 5 41 V36 A3 3 0 0 1 8 33 Z"/>
    <path class="gap" d="M29 33 H40 A3 3 0 0 1 43 36 V41 A3 3 0 0 1 40 44 H29 A3 3 0 0 1 26 41 V36 A3 3 0 0 1 29 33 Z"/>
    <path d="M29 33 H40 A3 3 0 0 1 43 36 V41 A3 3 0 0 1 40 44 H29 A3 3 0 0 1 26 41 V36 A3 3 0 0 1 29 33 Z"/>
    <circle class="ko" cx="13.5" cy="38.5" r="2.5"/>
    <circle class="ko" cx="34.5" cy="38.5" r="2.5"/>
    </g>`,
  line: `
    <g data-part="people">
    <path class="s" d="M7 11 A6 6 0 1 0 19 11 A6 6 0 1 0 7 11 Z"/>
    <path class="s" d="M29 11 A6 6 0 1 0 41 11 A6 6 0 1 0 29 11 Z"/>
    <path class="s" d="M3 29 C3 21.6 7 19 13 19 C19 19 23 21.6 23 29 Z"/>
    <path class="s" d="M25 29 C25 21.6 29 19 35 19 C41 19 45 21.6 45 29 Z"/>
    </g>
    <g data-part="coins">
    <path class="s ac" d="M8 33 H19 A3 3 0 0 1 22 36 V41 A3 3 0 0 1 19 44 H8 A3 3 0 0 1 5 41 V36 A3 3 0 0 1 8 33 Z"/>
    <path class="s ac" d="M29 33 H40 A3 3 0 0 1 43 36 V41 A3 3 0 0 1 40 44 H29 A3 3 0 0 1 26 41 V36 A3 3 0 0 1 29 33 Z"/>
    <circle class="dot" cx="13.5" cy="38.5" r="2.13"/>
    <circle class="dot" cx="34.5" cy="38.5" r="2.13"/>
    </g>`,
  pen: { 2: "M3.72 25.65 L13 24 L22.28 25.65", 3: "M25.72 25.65 L35 24 L44.28 25.65", 4: [13.4, 6.2], 5: [13.4, 6.2] },
  parts: { people: null, coins: null },
  motion: [
    { verb: "slide", part: "coins", by: [0, -3], hold: 50, sfx: "coin" },
  ],
};
