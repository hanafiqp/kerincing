// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "delivery-note", label: "Delivery note", group: "Business papers", story: "Sign here, and here", color: "#8B5CF6", accent: "#FFBE2E",
  body: "paper", size: 0.5,
  glass: { front: ["page"], back: [], top: ["truck"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#8B5CF6"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="truck">
    <path class="sh" d="M15 25 H32 V40 H15 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15 25 H32 V40 H15 Z" fill="#FFBE2E"/>
    <path class="sh" d="M33.6 29.6 H40 L45.4 35 V40 H33.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M33.6 29.6 H40 L45.4 35 V40 H33.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M18.2 41.4 A3.8 3.8 0 1 0 25.8 41.4 A3.8 3.8 0 1 0 18.2 41.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M18.2 41.4 A3.8 3.8 0 1 0 25.8 41.4 A3.8 3.8 0 1 0 18.2 41.4 Z" fill="#FFBE2E"/>
    <path class="sh" d="M35.2 41.4 A3.8 3.8 0 1 0 42.8 41.4 A3.8 3.8 0 1 0 35.2 41.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M35.2 41.4 A3.8 3.8 0 1 0 42.8 41.4 A3.8 3.8 0 1 0 35.2 41.4 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    </g>
    <g data-part="truck">
    <path class="gap" d="M15 25 H32 V40 H15 Z"/>
    <path d="M15 25 H32 V40 H15 Z"/>
    <path class="gap" d="M33.6 29.6 H40 L45.4 35 V40 H33.6 Z"/>
    <path d="M33.6 29.6 H40 L45.4 35 V40 H33.6 Z"/>
    <path class="gap" d="M18.2 41.4 A3.8 3.8 0 1 0 25.8 41.4 A3.8 3.8 0 1 0 18.2 41.4 Z"/>
    <path d="M18.2 41.4 A3.8 3.8 0 1 0 25.8 41.4 A3.8 3.8 0 1 0 18.2 41.4 Z"/>
    <path class="gap" d="M35.2 41.4 A3.8 3.8 0 1 0 42.8 41.4 A3.8 3.8 0 1 0 35.2 41.4 Z"/>
    <path d="M35.2 41.4 A3.8 3.8 0 1 0 42.8 41.4 A3.8 3.8 0 1 0 35.2 41.4 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6"/>
    </g>
    <g data-part="truck">
    <path class="s ac" d="M15 25 H32 V40 H15 Z"/>
    <path class="s ac" d="M33.6 29.6 H40 L45.4 35 V40 H33.6 Z"/>
    <path class="s ac" d="M18.2 41.4 A3.8 3.8 0 1 0 25.8 41.4 A3.8 3.8 0 1 0 18.2 41.4 Z"/>
    <path class="s ac" d="M35.2 41.4 A3.8 3.8 0 1 0 42.8 41.4 A3.8 3.8 0 1 0 35.2 41.4 Z"/>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { page: null, truck: null },
  motion: [
    { verb: "slide", part: "truck", by: [2, 0], hold: 50, sfx: "motor" },
    { verb: "press", part: "page", depth: 1, sfx: "none" },
  ],
};
