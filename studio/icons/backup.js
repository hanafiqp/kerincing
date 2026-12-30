// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "backup", label: "Backup", group: "Infrastructure", story: "A copy, just in case", color: "#4A90FF", accent: "#FF8A3D",
  body: "metal", size: 0.8,
  glass: { front: ["disk"], back: ["arrow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="disk">
    <path class="sh" d="M4 28 A4 4 0 0 1 8 24 H40 A4 4 0 0 1 44 28 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 28 A4 4 0 0 1 8 24 H40 A4 4 0 0 1 44 28 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z" fill="#4A90FF"/>
    <path d="M11 33.6 L24 33.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="36" cy="33.6" r="2.3" fill="#fff"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M26.7 20 A2.7 2.7 0 0 1 21.3 20 L21.3 10 A2.7 2.7 0 0 1 26.7 10 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26.7 20 A2.7 2.7 0 0 1 21.3 20 L21.3 10 A2.7 2.7 0 0 1 26.7 10 Z" fill="#FF8A3D"/>
    <path class="sh" d="M23.44 2.46 Q24 1.4 24.56 2.46 L30.64 13.94 Q31.2 15 30 15 L18 15 Q16.8 15 17.36 13.94 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M23.44 2.46 Q24 1.4 24.56 2.46 L30.64 13.94 Q31.2 15 30 15 L18 15 Q16.8 15 17.36 13.94 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="disk">
    <path class="gap" d="M4 28 A4 4 0 0 1 8 24 H40 A4 4 0 0 1 44 28 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
    <path d="M4 28 A4 4 0 0 1 8 24 H40 A4 4 0 0 1 44 28 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
    <path class="ko" d="M11 33.72 Q11 35.22 12.5 35.22 L22.5 35.22 Q24 35.22 24 33.72 L24 33.48 Q24 31.98 22.5 31.98 L12.5 31.98 Q11 31.98 11 33.48 Z"/>
    <circle class="ko" cx="36" cy="33.6" r="2.3"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M26.7 20 A2.7 2.7 0 0 1 21.3 20 L21.3 10 A2.7 2.7 0 0 1 26.7 10 Z"/>
    <path d="M26.7 20 A2.7 2.7 0 0 1 21.3 20 L21.3 10 A2.7 2.7 0 0 1 26.7 10 Z"/>
    <path class="gap" d="M23.44 2.46 Q24 1.4 24.56 2.46 L30.64 13.94 Q31.2 15 30 15 L18 15 Q16.8 15 17.36 13.94 Z"/>
    <path d="M23.44 2.46 Q24 1.4 24.56 2.46 L30.64 13.94 Q31.2 15 30 15 L18 15 Q16.8 15 17.36 13.94 Z"/>
    </g>`,
  line: `
    <g data-part="disk">
    <path class="s" d="M4 28 A4 4 0 0 1 8 24 H40 A4 4 0 0 1 44 28 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z"/>
    <path d="M11 33.6 L24 33.6"/>
    <circle class="dot" cx="36" cy="33.6" r="1.95"/>
    </g>
    <g data-part="arrow">
    <path class="s ac" d="M26.7 20 A2.7 2.7 0 0 1 21.3 20 L21.3 10 A2.7 2.7 0 0 1 26.7 10 Z"/>
    <path class="s ac" d="M23.44 2.46 Q24 1.4 24.56 2.46 L30.64 13.94 Q31.2 15 30 15 L18 15 Q16.8 15 17.36 13.94 Z"/>
    </g>`,
  pen: { 0: [29, 7.4], 3: "M24 21.2 L24 8.8", 4: "M24 8.8 L23.87 3.56 M30.14 13.99 L23.87 3.56 L17.75 13.88" },
  parts: { disk: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -4], hold: 50, material: "switch" },
  ],
};
