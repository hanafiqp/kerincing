// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "purchase-order", label: "Purchase order", group: "Business papers", story: "Ten of these, please", color: "#4A90FF", accent: "#FF8A3D",
  body: "paper", size: 0.5,
  glass: { front: ["page"], back: [], top: ["cart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#4A90FF"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="cart">
    <path class="sh" d="M19 24.6 H24 L25.6 28 H45.4 L42.6 38.4 H27 L22.6 27.8 H19 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19 24.6 H24 L25.6 28 H45.4 L42.6 38.4 H27 L22.6 27.8 H19 Z" fill="#FF8A3D"/>
    <path class="sh" d="M26.2 42.4 A2.8 2.8 0 1 0 31.8 42.4 A2.8 2.8 0 1 0 26.2 42.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26.2 42.4 A2.8 2.8 0 1 0 31.8 42.4 A2.8 2.8 0 1 0 26.2 42.4 Z" fill="#FF8A3D"/>
    <path class="sh" d="M36.8 42.4 A2.8 2.8 0 1 0 42.4 42.4 A2.8 2.8 0 1 0 36.8 42.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M36.8 42.4 A2.8 2.8 0 1 0 42.4 42.4 A2.8 2.8 0 1 0 36.8 42.4 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    </g>
    <g data-part="cart">
    <path class="gap" d="M19 24.6 H24 L25.6 28 H45.4 L42.6 38.4 H27 L22.6 27.8 H19 Z"/>
    <path d="M19 24.6 H24 L25.6 28 H45.4 L42.6 38.4 H27 L22.6 27.8 H19 Z"/>
    <path class="gap" d="M26.2 42.4 A2.8 2.8 0 1 0 31.8 42.4 A2.8 2.8 0 1 0 26.2 42.4 Z"/>
    <path d="M26.2 42.4 A2.8 2.8 0 1 0 31.8 42.4 A2.8 2.8 0 1 0 26.2 42.4 Z"/>
    <path class="gap" d="M36.8 42.4 A2.8 2.8 0 1 0 42.4 42.4 A2.8 2.8 0 1 0 36.8 42.4 Z"/>
    <path d="M36.8 42.4 A2.8 2.8 0 1 0 42.4 42.4 A2.8 2.8 0 1 0 36.8 42.4 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6"/>
    </g>
    <g data-part="cart">
    <path class="s ac" d="M19 24.6 H24 L25.6 28 H45.4 L42.6 38.4 H27 L22.6 27.8 H19 Z"/>
    <path class="s ac" d="M26.2 42.4 A2.8 2.8 0 1 0 31.8 42.4 A2.8 2.8 0 1 0 26.2 42.4 Z"/>
    <path class="s ac" d="M36.8 42.4 A2.8 2.8 0 1 0 42.4 42.4 A2.8 2.8 0 1 0 36.8 42.4 Z"/>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { page: null, cart: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "cart", scale: 1.14, sfx: "rattle", delay: 130 },
  ],
};
