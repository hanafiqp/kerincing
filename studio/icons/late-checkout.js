// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "late-checkout", label: "Late checkout", group: "Hotel desk", story: "Ten more minutes", color: "#8B5CF6", accent: "#FF8A3D",
  body: "wood", size: 2,
  glass: { front: ["sign"], back: ["door"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z" fill="#8B5CF6"/>
    <circle cx="25" cy="25" r="2.1" fill="#fff"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z" fill="#FF8A3D"/>
    <path d="M34.6 26.6 L34.6 33 L39 35.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <path d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="ko" cx="25" cy="25" r="2.1"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z"/>
    <path d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z"/>
    <path class="ko" d="M34.46 26.6 Q32.76 26.6 32.76 28.3 L32.76 33.25 Q32.76 34.05 33.45 34.45 L36.6 36.32 Q38.07 37.18 38.93 35.72 L39.07 35.48 Q39.93 34.02 38.47 33.15 L37.12 32.36 Q36.44 31.95 36.44 31.15 L36.44 28.3 Q36.44 26.6 34.74 26.6 Z"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s" d="M8 3 H27 A4 4 0 0 1 31 7 V41 A4 4 0 0 1 27 45 H8 A4 4 0 0 1 4 41 V7 A4 4 0 0 1 8 3 Z"/>
    <circle class="dot" cx="25" cy="25" r="1.78"/>
    </g>
    <g data-part="sign">
    <path class="s ac" d="M23.6 33 A11 11 0 1 0 45.6 33 A11 11 0 1 0 23.6 33 Z"/>
    <path d="M34.6 26.6 L34.6 33 L39 35.6"/>
    </g>`,
  pen: { 0: [26, 7.4], 2: [38, 6.2] },
  parts: { door: null, sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.1, sfx: "halt" },
  ],
};
