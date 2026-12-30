// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "space-shuttle", label: "Space shuttle", group: "Aircraft", story: "Clears the tower", color: "#4A90FF", accent: "#FF8A3D",
  body: "metal", size: 9,
  glass: { front: ["ship"], back: ["flame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flame">
    <path class="sh" d="M18 36 H30 C30 41 27 43 24 46 C21 43 18 41 18 36 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18 36 H30 C30 41 27 43 24 46 C21 43 18 41 18 36 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="ship">
    <path class="sh" d="M24 2 C29 6 31 12 31 18 V25 L42 34 V38 H6 V34 L17 25 V18 C17 12 19 6 24 2 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 2 C29 6 31 12 31 18 V25 L42 34 V38 H6 V34 L17 25 V18 C17 12 19 6 24 2 Z" fill="#4A90FF"/>
    <path d="M20.6 14 H27.4 L28 18 H20 Z" fill="#d7e7ff"/>
    <path d="M24 25 L24 34" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flame">
    <path class="gap" d="M18 36 H30 C30 41 27 43 24 46 C21 43 18 41 18 36 Z"/>
    <path d="M18 36 H30 C30 41 27 43 24 46 C21 43 18 41 18 36 Z"/>
    </g>
    <g data-part="ship">
    <path class="gap" d="M24 2 C29 6 31 12 31 18 V25 L42 34 V38 H6 V34 L17 25 V18 C17 12 19 6 24 2 Z"/>
    <path d="M24 2 C29 6 31 12 31 18 V25 L42 34 V38 H6 V34 L17 25 V18 C17 12 19 6 24 2 Z"/>
    <path class="ko" d="M20.6 14 H27.4 L28 18 H20 Z"/>
    <path class="ko" d="M23.9 25 Q22.6 25 22.6 26.3 L22.6 32.7 Q22.6 34 23.9 34 L24.1 34 Q25.4 34 25.4 32.7 L25.4 26.3 Q25.4 25 24.1 25 Z"/>
    </g>`,
  line: `
    <g data-part="flame">
    <path class="s ac" d="M18 36 H30 C30 41 27 43 24 46 C21 43 18 41 18 36 Z"/>
    </g>
    <g data-part="ship">
    <path class="s" d="M24 2 C29 6 31 12 31 18 V25 L42 34 V38 H6 V34 L17 25 V18 C17 12 19 6 24 2 Z"/>
    <path class="s lt" d="M20.6 14 H27.4 L28 18 H20 Z"/>
    <path d="M24 25 L24 34"/>
    </g>`,
  pen: { 1: [11.6, 7.4], 2: "M26.7 16 L21.3 16" },
  parts: { flame: null, ship: null },
  motion: [
    { verb: "slide", part: "ship", by: [0, -5], hold: 50, sfx: "jet" },
    { verb: "pop", part: "flame", scale: 1.3, sfx: "none", beats: 2 },
  ],
};
