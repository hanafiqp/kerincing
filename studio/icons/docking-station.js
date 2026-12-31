// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "docking-station", label: "Docking station", group: "Gear & gadgets", story: "Everything at once", color: "#7C8DB5", accent: "#4A90FF",
  body: "metal", size: 0.6,
  glass: { front: ["dock"], back: ["screen"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screen">
    <path class="sh" d="M11.4 4 H36.6 A3.4 3.4 0 0 1 40 7.4 V21.6 A3.4 3.4 0 0 1 36.6 25 H11.4 A3.4 3.4 0 0 1 8 21.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M11.4 4 H36.6 A3.4 3.4 0 0 1 40 7.4 V21.6 A3.4 3.4 0 0 1 36.6 25 H11.4 A3.4 3.4 0 0 1 8 21.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z" fill="#4A90FF"/>
    </g>
    <g data-part="dock">
    <path class="sh" d="M20 24 H28 V30 H20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M20 24 H28 V30 H20 Z" fill="#7C8DB5"/>
    <path class="sh" d="M7.6 30 H40.4 A4 4 0 0 1 44.4 34 V39 A4 4 0 0 1 40.4 43 H7.6 A4 4 0 0 1 3.6 39 V34 A4 4 0 0 1 7.6 30 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M7.6 30 H40.4 A4 4 0 0 1 44.4 34 V39 A4 4 0 0 1 40.4 43 H7.6 A4 4 0 0 1 3.6 39 V34 A4 4 0 0 1 7.6 30 Z" fill="#7C8DB5"/>
    <path d="M28 36.6 L37 36.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="11" cy="36.6" r="2" fill="#fff"/>
    <circle cx="18" cy="36.6" r="2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screen">
    <path class="gap" d="M11.4 4 H36.6 A3.4 3.4 0 0 1 40 7.4 V21.6 A3.4 3.4 0 0 1 36.6 25 H11.4 A3.4 3.4 0 0 1 8 21.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z"/>
    <path d="M11.4 4 H36.6 A3.4 3.4 0 0 1 40 7.4 V21.6 A3.4 3.4 0 0 1 36.6 25 H11.4 A3.4 3.4 0 0 1 8 21.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z"/>
    </g>
    <g data-part="dock">
    <path class="gap" d="M20 24 H28 V30 H20 Z"/>
    <path d="M20 24 H28 V30 H20 Z"/>
    <path class="gap" d="M7.6 30 H40.4 A4 4 0 0 1 44.4 34 V39 A4 4 0 0 1 40.4 43 H7.6 A4 4 0 0 1 3.6 39 V34 A4 4 0 0 1 7.6 30 Z"/>
    <path d="M7.6 30 H40.4 A4 4 0 0 1 44.4 34 V39 A4 4 0 0 1 40.4 43 H7.6 A4 4 0 0 1 3.6 39 V34 A4 4 0 0 1 7.6 30 Z"/>
    <path class="ko" d="M28 36.72 Q28 38.22 29.5 38.22 L35.5 38.22 Q37 38.22 37 36.72 L37 36.48 Q37 34.98 35.5 34.98 L29.5 34.98 Q28 34.98 28 36.48 Z"/>
    <circle class="ko" cx="11" cy="36.6" r="2"/>
    <circle class="ko" cx="18" cy="36.6" r="2"/>
    </g>`,
  line: `
    <g data-part="screen">
    <path class="s ac" d="M11.4 4 H36.6 A3.4 3.4 0 0 1 40 7.4 V21.6 A3.4 3.4 0 0 1 36.6 25 H11.4 A3.4 3.4 0 0 1 8 21.6 V7.4 A3.4 3.4 0 0 1 11.4 4 Z"/>
    </g>
    <g data-part="dock">
    <path class="s" d="M20 24 H28 V30 H20 Z"/>
    <path class="s" d="M7.6 30 H40.4 A4 4 0 0 1 44.4 34 V39 A4 4 0 0 1 40.4 43 H7.6 A4 4 0 0 1 3.6 39 V34 A4 4 0 0 1 7.6 30 Z"/>
    <path d="M28 36.6 L37 36.6"/>
    <circle class="dot" cx="11" cy="36.6" r="1.7"/>
    <circle class="dot" cx="18" cy="36.6" r="1.7"/>
    </g>`,
  pen: { 0: [32, 7], 2: [35, 7] },
  parts: { screen: null, dock: null },
  motion: [
    { verb: "slide", part: "screen", by: [0, 3], hold: 50, sfx: "click" },
  ],
};
