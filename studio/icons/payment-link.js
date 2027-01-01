// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "payment-link", label: "Payment link", group: "Money matters", story: "Tap, pay, done", color: "#16B8C4", accent: "#FFBE2E",
  body: "ui", size: 0.6,
  glass: { front: ["bubble"], back: [], top: ["link"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M9 4 H39 A6 6 0 0 1 45 10 V28 A6 6 0 0 1 39 34 H22 L13 42.6 A1.6 1.6 0 0 1 10.2 41.4 V34 H9 A6 6 0 0 1 3 28 V10 A6 6 0 0 1 9 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9 4 H39 A6 6 0 0 1 45 10 V28 A6 6 0 0 1 39 34 H22 L13 42.6 A1.6 1.6 0 0 1 10.2 41.4 V34 H9 A6 6 0 0 1 3 28 V10 A6 6 0 0 1 9 4 Z" fill="#16B8C4"/>
    </g>
    <g data-part="link">
    <path class="sh" d="M22 22.8 Q22 21 20.2 21 L20 21 Q18 21 18 19 L18 19 Q18 17 20 17 L20.2 17 Q22 17 22 15.2 L22 14.8 Q22 13 20.2 13 L18 13 Q14 13 14 17 L14 21 Q14 25 18 25 L20.2 25 Q22 25 22 23.2 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M22 22.8 Q22 21 20.2 21 L20 21 Q18 21 18 19 L18 19 Q18 17 20 17 L20.2 17 Q22 17 22 15.2 L22 14.8 Q22 13 20.2 13 L18 13 Q14 13 14 17 L14 21 Q14 25 18 25 L20.2 25 Q22 25 22 23.2 Z" fill="#fff"/>
    <path class="sh" d="M26 15.2 Q26 17 27.8 17 L28 17 Q30 17 30 19 L30 19 Q30 21 28 21 L27.8 21 Q26 21 26 22.8 L26 23.2 Q26 25 27.8 25 L30 25 Q34 25 34 21 L34 17 Q34 13 30 13 L27.8 13 Q26 13 26 14.8 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M26 15.2 Q26 17 27.8 17 L28 17 Q30 17 30 19 L30 19 Q30 21 28 21 L27.8 21 Q26 21 26 22.8 L26 23.2 Q26 25 27.8 25 L30 25 Q34 25 34 21 L34 17 Q34 13 30 13 L27.8 13 Q26 13 26 14.8 Z" fill="#fff"/>
    <path class="sh" d="M20.6 20.9 A1.9 1.9 0 0 1 20.6 17.1 L27.4 17.1 A1.9 1.9 0 0 1 27.4 20.9 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M20.6 20.9 A1.9 1.9 0 0 1 20.6 17.1 L27.4 17.1 A1.9 1.9 0 0 1 27.4 20.9 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path class="gap" d="M9 4 H39 A6 6 0 0 1 45 10 V28 A6 6 0 0 1 39 34 H22 L13 42.6 A1.6 1.6 0 0 1 10.2 41.4 V34 H9 A6 6 0 0 1 3 28 V10 A6 6 0 0 1 9 4 Z"/>
    <path d="M9 4 H39 A6 6 0 0 1 45 10 V28 A6 6 0 0 1 39 34 H22 L13 42.6 A1.6 1.6 0 0 1 10.2 41.4 V34 H9 A6 6 0 0 1 3 28 V10 A6 6 0 0 1 9 4 Z"/>
    </g>
    <g data-part="link">
    <path class="gap" d="M22 22.8 Q22 21 20.2 21 L20 21 Q18 21 18 19 L18 19 Q18 17 20 17 L20.2 17 Q22 17 22 15.2 L22 14.8 Q22 13 20.2 13 L18 13 Q14 13 14 17 L14 21 Q14 25 18 25 L20.2 25 Q22 25 22 23.2 Z"/>
    <path d="M22 22.8 Q22 21 20.2 21 L20 21 Q18 21 18 19 L18 19 Q18 17 20 17 L20.2 17 Q22 17 22 15.2 L22 14.8 Q22 13 20.2 13 L18 13 Q14 13 14 17 L14 21 Q14 25 18 25 L20.2 25 Q22 25 22 23.2 Z"/>
    <path class="gap" d="M26 15.2 Q26 17 27.8 17 L28 17 Q30 17 30 19 L30 19 Q30 21 28 21 L27.8 21 Q26 21 26 22.8 L26 23.2 Q26 25 27.8 25 L30 25 Q34 25 34 21 L34 17 Q34 13 30 13 L27.8 13 Q26 13 26 14.8 Z"/>
    <path d="M26 15.2 Q26 17 27.8 17 L28 17 Q30 17 30 19 L30 19 Q30 21 28 21 L27.8 21 Q26 21 26 22.8 L26 23.2 Q26 25 27.8 25 L30 25 Q34 25 34 21 L34 17 Q34 13 30 13 L27.8 13 Q26 13 26 14.8 Z"/>
    <path class="gap" d="M20.6 20.9 A1.9 1.9 0 0 1 20.6 17.1 L27.4 17.1 A1.9 1.9 0 0 1 27.4 20.9 Z"/>
    <path d="M20.6 20.9 A1.9 1.9 0 0 1 20.6 17.1 L27.4 17.1 A1.9 1.9 0 0 1 27.4 20.9 Z"/>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M9 4 H39 A6 6 0 0 1 45 10 V28 A6 6 0 0 1 39 34 H22 L13 42.6 A1.6 1.6 0 0 1 10.2 41.4 V34 H9 A6 6 0 0 1 3 28 V10 A6 6 0 0 1 9 4 Z"/>
    </g>
    <g data-part="link">
    <path class="s ac" d="M22 22.8 Q22 21 20.2 21 L20 21 Q18 21 18 19 L18 19 Q18 17 20 17 L20.2 17 Q22 17 22 15.2 L22 14.8 Q22 13 20.2 13 L18 13 Q14 13 14 17 L14 21 Q14 25 18 25 L20.2 25 Q22 25 22 23.2 Z"/>
    <path class="s ac" d="M26 15.2 Q26 17 27.8 17 L28 17 Q30 17 30 19 L30 19 Q30 21 28 21 L27.8 21 Q26 21 26 22.8 L26 23.2 Q26 25 27.8 25 L30 25 Q34 25 34 21 L34 17 Q34 13 30 13 L27.8 13 Q26 13 26 14.8 Z"/>
    <path class="s ac" d="M20.6 20.9 A1.9 1.9 0 0 1 20.6 17.1 L27.4 17.1 A1.9 1.9 0 0 1 27.4 20.9 Z"/>
    </g>`,
  pen: { 0: [41, 7.4], 1: "M22 23 L19 23 Q16 23 16 20 L16 18 Q16 15 19 15 L22 15", 2: "M26 15 L29 15 Q32 15 32 18 L32 20 Q32 23 29 23 L26 23", 3: "M20.2 19 L27.8 19" },
  parts: { bubble: null, link: null },
  motion: [
    { verb: "pop", part: "link", scale: 1.1, sfx: "sent" },
  ],
};
