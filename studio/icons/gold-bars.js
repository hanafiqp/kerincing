// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gold-bars", label: "Gold bars", group: "Money", story: "Heavy and shiny", color: "#FFBE2E", accent: "#FF8A3D",
  body: "metal", size: 5,
  glass: { front: ["low"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M9 29 H21 L24.4 42 A2 2 0 0 1 22.4 44.4 H5.6 A2 2 0 0 1 3.6 42 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 29 H21 L24.4 42 A2 2 0 0 1 22.4 44.4 H5.6 A2 2 0 0 1 3.6 42 Z" fill="#FFBE2E"/>
    <path class="sh" d="M29 29 H39 L44.4 42 A2 2 0 0 1 42.4 44.4 H27.4 A2 2 0 0 1 25.6 42 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M29 29 H39 L44.4 42 A2 2 0 0 1 42.4 44.4 H27.4 A2 2 0 0 1 25.6 42 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M18.6 11 H29.4 L34 25 A2 2 0 0 1 32 27.4 H16 A2 2 0 0 1 14 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18.6 11 H29.4 L34 25 A2 2 0 0 1 32 27.4 H16 A2 2 0 0 1 14 25 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="low">
    <path class="gap" d="M9 29 H21 L24.4 42 A2 2 0 0 1 22.4 44.4 H5.6 A2 2 0 0 1 3.6 42 Z"/>
    <path d="M9 29 H21 L24.4 42 A2 2 0 0 1 22.4 44.4 H5.6 A2 2 0 0 1 3.6 42 Z"/>
    <path class="gap" d="M29 29 H39 L44.4 42 A2 2 0 0 1 42.4 44.4 H27.4 A2 2 0 0 1 25.6 42 Z"/>
    <path d="M29 29 H39 L44.4 42 A2 2 0 0 1 42.4 44.4 H27.4 A2 2 0 0 1 25.6 42 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M18.6 11 H29.4 L34 25 A2 2 0 0 1 32 27.4 H16 A2 2 0 0 1 14 25 Z"/>
    <path d="M18.6 11 H29.4 L34 25 A2 2 0 0 1 32 27.4 H16 A2 2 0 0 1 14 25 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s" d="M9 29 H21 L24.4 42 A2 2 0 0 1 22.4 44.4 H5.6 A2 2 0 0 1 3.6 42 Z"/>
    <path class="s" d="M29 29 H39 L44.4 42 A2 2 0 0 1 42.4 44.4 H27.4 A2 2 0 0 1 25.6 42 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M18.6 11 H29.4 L34 25 A2 2 0 0 1 32 27.4 H16 A2 2 0 0 1 14 25 Z"/>
    </g>`,
  pen: { 0: [55.4, 6.2], 2: [12.8, 6.2] },
  parts: { low: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -4], hold: 50, sfx: "clink" },
  ],
};
