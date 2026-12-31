// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "parking-meter", label: "Parking meter", group: "Street", story: "Time is running out", color: "#4A90FF", accent: "#7C8DB5",
  body: "metal", size: 1.4,
  glass: { front: ["head"], back: ["pole"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M21.3 28 A2.7 2.7 0 0 1 26.7 28 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.3 28 A2.7 2.7 0 0 1 26.7 28 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z" fill="#7C8DB5"/>
    <path class="sh" d="M16 45.8 A2.2 2.2 0 0 1 16 41.4 L32 41.4 A2.2 2.2 0 0 1 32 45.8 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M16 45.8 A2.2 2.2 0 0 1 16 41.4 L32 41.4 A2.2 2.2 0 0 1 32 45.8 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 3 A12.6 12.6 0 0 1 36.6 15.6 V26 A4.4 4.4 0 0 1 32.2 30.4 H15.8 A4.4 4.4 0 0 1 11.4 26 V15.6 A12.6 12.6 0 0 1 24 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 3 A12.6 12.6 0 0 1 36.6 15.6 V26 A4.4 4.4 0 0 1 32.2 30.4 H15.8 A4.4 4.4 0 0 1 11.4 26 V15.6 A12.6 12.6 0 0 1 24 3 Z" fill="#4A90FF"/>
    <path d="M24 8 A8 8 0 0 1 32 16 H16 A8 8 0 0 1 24 8 Z" fill="#d7e7ff"/>
    <path d="M20 23.6 L28 23.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M21.3 28 A2.7 2.7 0 0 1 26.7 28 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z"/>
    <path d="M21.3 28 A2.7 2.7 0 0 1 26.7 28 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z"/>
    <path class="gap" d="M16 45.8 A2.2 2.2 0 0 1 16 41.4 L32 41.4 A2.2 2.2 0 0 1 32 45.8 Z"/>
    <path d="M16 45.8 A2.2 2.2 0 0 1 16 41.4 L32 41.4 A2.2 2.2 0 0 1 32 45.8 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 3 A12.6 12.6 0 0 1 36.6 15.6 V26 A4.4 4.4 0 0 1 32.2 30.4 H15.8 A4.4 4.4 0 0 1 11.4 26 V15.6 A12.6 12.6 0 0 1 24 3 Z"/>
    <path d="M24 3 A12.6 12.6 0 0 1 36.6 15.6 V26 A4.4 4.4 0 0 1 32.2 30.4 H15.8 A4.4 4.4 0 0 1 11.4 26 V15.6 A12.6 12.6 0 0 1 24 3 Z"/>
    <path class="ko" d="M24 8 A8 8 0 0 1 32 16 H16 A8 8 0 0 1 24 8 Z"/>
    <path class="ko" d="M20 23.74 Q20 25.44 21.7 25.44 L26.3 25.44 Q28 25.44 28 23.74 L28 23.46 Q28 21.76 26.3 21.76 L21.7 21.76 Q20 21.76 20 23.46 Z"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M21.3 28 A2.7 2.7 0 0 1 26.7 28 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z"/>
    <path class="s ac" d="M16 45.8 A2.2 2.2 0 0 1 16 41.4 L32 41.4 A2.2 2.2 0 0 1 32 45.8 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 3 A12.6 12.6 0 0 1 36.6 15.6 V26 A4.4 4.4 0 0 1 32.2 30.4 H15.8 A4.4 4.4 0 0 1 11.4 26 V15.6 A12.6 12.6 0 0 1 24 3 Z"/>
    <path class="s lt" d="M24 8 A8 8 0 0 1 32 16 H16 A8 8 0 0 1 24 8 Z"/>
    <path d="M20 23.6 L28 23.6"/>
    </g>`,
  pen: { 0: "M24 26.8 L24 43.2", 1: "M15.3 43.6 L32.7 43.6", 2: [9.2, 6.5] },
  parts: { pole: null, head: null },
  motion: [
    { verb: "press", part: "head", depth: 2, sfx: "coin" },
  ],
};
