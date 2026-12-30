// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gateway", label: "Gateway", group: "Infrastructure", story: "Everything enters here", color: "#FF8A3D", accent: "#4A90FF",
  body: "stone", size: 2,
  glass: { front: ["arch"], back: ["arrow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arch">
    <path class="sh" d="M4 44 V22 A20 18.4 0 0 1 44 22 V44 H33 V23 A9 9 0 0 0 15 23 V44 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M4 44 V22 A20 18.4 0 0 1 44 22 V44 H33 V23 A9 9 0 0 0 15 23 V44 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M26.5 44 A2.5 2.5 0 0 1 21.5 44 L21.5 33 A2.5 2.5 0 0 1 26.5 33 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M26.5 44 A2.5 2.5 0 0 1 21.5 44 L21.5 33 A2.5 2.5 0 0 1 26.5 33 Z" fill="#4A90FF"/>
    <path class="sh" d="M23.44 26.06 Q24 25 24.56 26.06 L29.74 35.84 Q30.3 36.9 29.1 36.9 L18.9 36.9 Q17.7 36.9 18.26 35.84 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M23.44 26.06 Q24 25 24.56 26.06 L29.74 35.84 Q30.3 36.9 29.1 36.9 L18.9 36.9 Q17.7 36.9 18.26 35.84 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arch">
    <path class="gap" d="M4 44 V22 A20 18.4 0 0 1 44 22 V44 H33 V23 A9 9 0 0 0 15 23 V44 Z"/>
    <path d="M4 44 V22 A20 18.4 0 0 1 44 22 V44 H33 V23 A9 9 0 0 0 15 23 V44 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M26.5 44 A2.5 2.5 0 0 1 21.5 44 L21.5 33 A2.5 2.5 0 0 1 26.5 33 Z"/>
    <path d="M26.5 44 A2.5 2.5 0 0 1 21.5 44 L21.5 33 A2.5 2.5 0 0 1 26.5 33 Z"/>
    <path class="gap" d="M23.44 26.06 Q24 25 24.56 26.06 L29.74 35.84 Q30.3 36.9 29.1 36.9 L18.9 36.9 Q17.7 36.9 18.26 35.84 Z"/>
    <path d="M23.44 26.06 Q24 25 24.56 26.06 L29.74 35.84 Q30.3 36.9 29.1 36.9 L18.9 36.9 Q17.7 36.9 18.26 35.84 Z"/>
    </g>`,
  line: `
    <g data-part="arch">
    <path class="s" d="M4 44 V22 A20 18.4 0 0 1 44 22 V44 H33 V23 A9 9 0 0 0 15 23 V44 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s ac" d="M26.5 44 A2.5 2.5 0 0 1 21.5 44 L21.5 33 A2.5 2.5 0 0 1 26.5 33 Z"/>
    <path class="s ac" d="M23.44 26.06 Q24 25 24.56 26.06 L29.74 35.84 Q30.3 36.9 29.1 36.9 L18.9 36.9 Q17.7 36.9 18.26 35.84 Z"/>
    </g>`,
  pen: { 0: "M9.5 42.71 L9.52 24.48 Q9.52 22.04 10.06 19.67 L10.14 19.29 Q10.59 17.29 11.69 15.56 Q12.79 13.83 14.35 12.5 L14.37 12.48 Q15.95 11.12 17.85 10.27 Q19.75 9.41 21.82 9.11 L21.88 9.1 Q24 8.8 26.12 9.1 L26.18 9.11 Q28.25 9.41 30.15 10.26 Q32.05 11.12 33.63 12.48 L33.65 12.5 Q35.21 13.83 36.31 15.56 Q37.41 17.29 37.86 19.29 L37.94 19.67 Q38.48 22.04 38.48 24.48 L38.5 42.71", 1: "M24 45 L24 32", 2: "M24 32 L24.13 27.16 M18.77 35.9 L24.13 27.16 L29.34 35.78" },
  parts: { arch: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -4], hold: 50, sfx: "swoosh" },
  ],
};
