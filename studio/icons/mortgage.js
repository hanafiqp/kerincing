// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mortgage", label: "Mortgage", group: "Money matters", story: "Brick by brick, month by month", color: "#FF5263", accent: "#4A90FF",
  body: "ui", size: 0.6,
  glass: { front: ["percent"], back: ["house"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="house">
    <path class="sh" d="M19.51 7.18 Q21 5.84 22.49 7.18 L37.9 21 Q39.1 22.06 37.73 22.9 L35.38 24.35 Q35.04 24.56 35.04 24.96 L35.04 36.2 Q35.04 38.6 32.64 38.6 L9.36 38.6 Q6.96 38.6 6.96 36.2 L6.96 24.96 Q6.96 24.56 6.62 24.35 L4.27 22.9 Q2.9 22.06 4.1 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M19.51 7.18 Q21 5.84 22.49 7.18 L37.9 21 Q39.1 22.06 37.73 22.9 L35.38 24.35 Q35.04 24.56 35.04 24.96 L35.04 36.2 Q35.04 38.6 32.64 38.6 L9.36 38.6 Q6.96 38.6 6.96 36.2 L6.96 24.96 Q6.96 24.56 6.62 24.35 L4.27 22.9 Q2.9 22.06 4.1 21 Z" fill="#FF5263"/>
    </g>
    <g data-part="percent">
    <path class="sh" d="M26 35 A10 10 0 1 0 46 35 A10 10 0 1 0 26 35 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M26 35 A10 10 0 1 0 46 35 A10 10 0 1 0 26 35 Z" fill="#4A90FF"/>
    <path d="M40 31 L32 39" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32.4" cy="31.6" r="1.9" fill="#fff"/>
    <circle cx="39.6" cy="38.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="house">
    <path class="gap" d="M19.51 7.18 Q21 5.84 22.49 7.18 L37.9 21 Q39.1 22.06 37.73 22.9 L35.38 24.35 Q35.04 24.56 35.04 24.96 L35.04 36.2 Q35.04 38.6 32.64 38.6 L9.36 38.6 Q6.96 38.6 6.96 36.2 L6.96 24.96 Q6.96 24.56 6.62 24.35 L4.27 22.9 Q2.9 22.06 4.1 21 Z"/>
    <path d="M19.51 7.18 Q21 5.84 22.49 7.18 L37.9 21 Q39.1 22.06 37.73 22.9 L35.38 24.35 Q35.04 24.56 35.04 24.96 L35.04 36.2 Q35.04 38.6 32.64 38.6 L9.36 38.6 Q6.96 38.6 6.96 36.2 L6.96 24.96 Q6.96 24.56 6.62 24.35 L4.27 22.9 Q2.9 22.06 4.1 21 Z"/>
    </g>
    <g data-part="percent">
    <path class="gap" d="M26 35 A10 10 0 1 0 46 35 A10 10 0 1 0 26 35 Z"/>
    <path d="M26 35 A10 10 0 1 0 46 35 A10 10 0 1 0 26 35 Z"/>
    <path class="ko" d="M39.92 30.92 Q38.85 29.85 37.79 30.92 L31.92 36.79 Q30.85 37.85 31.92 38.92 L32.08 39.08 Q33.15 40.15 34.21 39.08 L40.08 33.21 Q41.15 32.15 40.08 31.08 Z"/>
    <circle class="ko" cx="32.4" cy="31.6" r="1.9"/>
    <circle class="ko" cx="39.6" cy="38.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="house">
    <path class="s" d="M19.51 7.18 Q21 5.84 22.49 7.18 L37.9 21 Q39.1 22.06 37.73 22.9 L35.38 24.35 Q35.04 24.56 35.04 24.96 L35.04 36.2 Q35.04 38.6 32.64 38.6 L9.36 38.6 Q6.96 38.6 6.96 36.2 L6.96 24.96 Q6.96 24.56 6.62 24.35 L4.27 22.9 Q2.9 22.06 4.1 21 Z"/>
    </g>
    <g data-part="percent">
    <path class="s ac" d="M26 35 A10 10 0 1 0 46 35 A10 10 0 1 0 26 35 Z"/>
    <path d="M40 31 L32 39"/>
    <circle class="dot" cx="32.4" cy="31.6" r="1.61"/>
    <circle class="dot" cx="39.6" cy="38.4" r="1.61"/>
    </g>`,
  pen: { 0: [12.2, 7.4] },
  parts: { house: null, percent: null },
  motion: [
    { verb: "pop", part: "percent", scale: 1.14, sfx: "percent" },
  ],
};
