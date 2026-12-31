// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-bolt", label: "Cart bolt", group: "Cart & bag", story: "Cart rolls, bolt zaps", color: "#2F80ED", accent: "#FFC83D",
  body: "metal", size: 1.6,
  glass: { front: ["mark"], back: ["cart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cart">
    <path class="sh" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z" fill="#2764bc" transform="translate(0 1.6)"/>
    <path d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z" fill="#2F80ED"/>
    <path class="sh" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z" fill="#2764bc" transform="translate(0 1.6)"/>
    <path d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z" fill="#2F80ED"/>
    <path class="sh" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z" fill="#2764bc" transform="translate(0 1.6)"/>
    <path d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z" fill="#2F80ED"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M37.9 5.65 L29.15 16.15 H34.65 L32.9 23.15 L41.65 12.4 H36.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M37.9 5.65 L29.15 16.15 H34.65 L32.9 23.15 L41.65 12.4 H36.4 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cart">
    <path class="gap" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path class="gap" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path class="gap" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    <path d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M37.9 5.65 L29.15 16.15 H34.65 L32.9 23.15 L41.65 12.4 H36.4 Z"/>
    <path d="M37.9 5.65 L29.15 16.15 H34.65 L32.9 23.15 L41.65 12.4 H36.4 Z"/>
    </g>`,
  line: `
    <g data-part="cart">
    <path class="s" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path class="s" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path class="s" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M37.9 5.65 L29.15 16.15 H34.65 L32.9 23.15 L41.65 12.4 H36.4 Z"/>
    </g>`,
  pen: { 0: [20, 7.4] },
  parts: { cart: null, mark: null },
  motion: [
    { verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150 },
  ],
};
