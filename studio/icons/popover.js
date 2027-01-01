// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "popover", label: "Popover", group: "UI parts", story: "Opens where you press", color: "#8B5CF6", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["card"], back: ["button"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="button">
    <path class="sh" d="M17 3 H31 A4 4 0 0 1 35 7 V8 A4 4 0 0 1 31 12 H17 A4 4 0 0 1 13 8 V7 A4 4 0 0 1 17 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17 3 H31 A4 4 0 0 1 35 7 V8 A4 4 0 0 1 31 12 H17 A4 4 0 0 1 13 8 V7 A4 4 0 0 1 17 3 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="card">
    <path class="sh" d="M24 14.6 L30 21 H40 A5 5 0 0 1 45 26 V39.6 A5 5 0 0 1 40 44.6 H8 A5 5 0 0 1 3 39.6 V26 A5 5 0 0 1 8 21 H18 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 14.6 L30 21 H40 A5 5 0 0 1 45 26 V39.6 A5 5 0 0 1 40 44.6 H8 A5 5 0 0 1 3 39.6 V26 A5 5 0 0 1 8 21 H18 Z" fill="#8B5CF6"/>
    <path d="M11 29 L37 29 M11 36.6 L26 36.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="button">
    <path class="gap" d="M17 3 H31 A4 4 0 0 1 35 7 V8 A4 4 0 0 1 31 12 H17 A4 4 0 0 1 13 8 V7 A4 4 0 0 1 17 3 Z"/>
    <path d="M17 3 H31 A4 4 0 0 1 35 7 V8 A4 4 0 0 1 31 12 H17 A4 4 0 0 1 13 8 V7 A4 4 0 0 1 17 3 Z"/>
    </g>
    <g data-part="card">
    <path class="gap" d="M24 14.6 L30 21 H40 A5 5 0 0 1 45 26 V39.6 A5 5 0 0 1 40 44.6 H8 A5 5 0 0 1 3 39.6 V26 A5 5 0 0 1 8 21 H18 Z"/>
    <path d="M24 14.6 L30 21 H40 A5 5 0 0 1 45 26 V39.6 A5 5 0 0 1 40 44.6 H8 A5 5 0 0 1 3 39.6 V26 A5 5 0 0 1 8 21 H18 Z"/>
    <path class="ko" d="M11 29.14 Q11 30.84 12.7 30.84 L35.3 30.84 Q37 30.84 37 29.14 L37 28.86 Q37 27.16 35.3 27.16 L12.7 27.16 Q11 27.16 11 28.86 Z"/>
    <path class="ko" d="M11 36.74 Q11 38.44 12.7 38.44 L24.3 38.44 Q26 38.44 26 36.74 L26 36.46 Q26 34.76 24.3 34.76 L12.7 34.76 Q11 34.76 11 36.46 Z"/>
    </g>`,
  line: `
    <g data-part="button">
    <path class="s ac" d="M17 3 H31 A4 4 0 0 1 35 7 V8 A4 4 0 0 1 31 12 H17 A4 4 0 0 1 13 8 V7 A4 4 0 0 1 17 3 Z"/>
    </g>
    <g data-part="card">
    <path class="s" d="M24 14.6 L30 21 H40 A5 5 0 0 1 45 26 V39.6 A5 5 0 0 1 40 44.6 H8 A5 5 0 0 1 3 39.6 V26 A5 5 0 0 1 8 21 H18 Z"/>
    <path d="M11 29 L37 29 M11 36.6 L26 36.6"/>
    </g>`,
  pen: { 1: [10.4, 7.4] },
  parts: { button: null, card: null },
  motion: [
    { verb: "press", part: "button", depth: 1.6, sfx: "key" },
    { verb: "pop", part: "card", scale: 1.08, sfx: "none", origin: "50% 0%", delay: 120 },
  ],
};
