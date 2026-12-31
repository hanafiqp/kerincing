// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "aquarium-tunnel", label: "Aquarium tunnel", group: "Sights", story: "A shark passes overhead", color: "#38A8F0", accent: "#FF8A3D",
  body: "glass", size: 6,
  glass: { front: ["glass"], back: ["fish"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="glass">
    <path class="sh" d="M4 44 V24 A20 20 0 0 1 44 24 V44 H36 V26 A12 12 0 0 0 12 26 V44 Z" fill="#2e82be" transform="translate(0 1.6)"/>
    <path d="M4 44 V24 A20 20 0 0 1 44 24 V44 H36 V26 A12 12 0 0 0 12 26 V44 Z" fill="#38A8F0"/>
    </g>
    <g data-part="fish">
    <path class="sh" d="M17 32 C20 28 27 28 30 32 C27 36 20 36 17 32 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17 32 C20 28 27 28 30 32 C27 36 20 36 17 32 Z" fill="#FF8A3D"/>
    <path class="sh" d="M30.83 32.56 Q30 32 30.83 31.44 L34.17 29.16 Q35 28.6 35 29.6 L35 34.4 Q35 35.4 34.17 34.84 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M30.83 32.56 Q30 32 30.83 31.44 L34.17 29.16 Q35 28.6 35 29.6 L35 34.4 Q35 35.4 34.17 34.84 Z" fill="#FF8A3D"/>
    <circle cx="21" cy="31.4" r="1.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="glass">
    <path class="gap" d="M4 44 V24 A20 20 0 0 1 44 24 V44 H36 V26 A12 12 0 0 0 12 26 V44 Z"/>
    <path d="M4 44 V24 A20 20 0 0 1 44 24 V44 H36 V26 A12 12 0 0 0 12 26 V44 Z"/>
    </g>
    <g data-part="fish">
    <path class="gap" d="M17 32 C20 28 27 28 30 32 C27 36 20 36 17 32 Z"/>
    <path d="M17 32 C20 28 27 28 30 32 C27 36 20 36 17 32 Z"/>
    <path class="gap" d="M30.83 32.56 Q30 32 30.83 31.44 L34.17 29.16 Q35 28.6 35 29.6 L35 34.4 Q35 35.4 34.17 34.84 Z"/>
    <path d="M30.83 32.56 Q30 32 30.83 31.44 L34.17 29.16 Q35 28.6 35 29.6 L35 34.4 Q35 35.4 34.17 34.84 Z"/>
    <circle class="ko" cx="21" cy="31.4" r="1.2"/>
    </g>`,
  line: `
    <g data-part="glass">
    <path class="s" d="M4 44 V24 A20 20 0 0 1 44 24 V44 H36 V26 A12 12 0 0 0 12 26 V44 Z"/>
    </g>
    <g data-part="fish">
    <path class="s ac" d="M17 32 C20 28 27 28 30 32 C27 36 20 36 17 32 Z"/>
    <path class="s ac" d="M30.83 32.56 Q30 32 30.83 31.44 L34.17 29.16 Q35 28.6 35 29.6 L35 34.4 Q35 35.4 34.17 34.84 Z"/>
    <circle class="dot" cx="21" cy="31.4" r="1.3"/>
    </g>`,
  pen: { 0: [66.8, 7.4], 1: "M18.39 32.65 L20.9 32.32 Q23.41 32 25.92 32.3 L28.62 32.62" },
  parts: { glass: null, fish: null },
  motion: [
    { verb: "slide", part: "fish", by: [-4, 0], hold: 60, sfx: "bubble" },
  ],
};
