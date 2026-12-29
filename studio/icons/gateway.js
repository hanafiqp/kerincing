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
  parts: { arch: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -4], hold: 50, sfx: "swoosh" },
  ],
};
