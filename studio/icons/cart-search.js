// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-search", label: "Cart search", group: "Cart & bag", story: "Cart rolls, lens looks round", color: "#2F80ED", accent: "#FFC83D",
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
    <path class="sh" d="M37.94 19.77 A2 2 0 0 1 40.77 16.94 L44.01 20.19 A2 2 0 0 1 41.19 23.01 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M37.94 19.77 A2 2 0 0 1 40.77 16.94 L44.01 20.19 A2 2 0 0 1 41.19 23.01 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.2 12.8 A6.6 6.6 0 1 0 40.4 12.8 A6.6 6.6 0 1 0 27.2 12.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.2 12.8 A6.6 6.6 0 1 0 40.4 12.8 A6.6 6.6 0 1 0 27.2 12.8 Z" fill="#FFC83D"/>
    <path d="M29.97 12.8 A3.83 3.83 0 1 0 37.63 12.8 A3.83 3.83 0 1 0 29.97 12.8 Z" fill="#fff"/>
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
    <path class="gap" d="M37.94 19.77 A2 2 0 0 1 40.77 16.94 L44.01 20.19 A2 2 0 0 1 41.19 23.01 Z"/>
    <path class="gap" d="M27.2 12.8 A6.6 6.6 0 1 0 40.4 12.8 A6.6 6.6 0 1 0 27.2 12.8 Z"/>
    <path d="M37.94 19.77 A2 2 0 0 1 40.77 16.94 L44.01 20.19 A2 2 0 0 1 41.19 23.01 Z"/>
    <path d="M27.2 12.8 A6.6 6.6 0 1 0 40.4 12.8 A6.6 6.6 0 1 0 27.2 12.8 Z"/>
    <path class="ko" d="M30.17 12.8 A3.63 3.63 0 1 0 37.43 12.8 A3.63 3.63 0 1 0 30.17 12.8 Z"/>
    </g>`,
  line: `
    <g data-part="cart">
    <path class="s" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path class="s" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path class="s" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M37.94 19.77 A2 2 0 0 1 40.77 16.94 L44.01 20.19 A2 2 0 0 1 41.19 23.01 Z"/>
    <circle class="s lt" cx="33.8" cy="12.8" r="6.6"/>
    </g>`,
  pen: { 0: [18.2, 7.4], 3: "M39 18 L42.95 21.95" },
  parts: { cart: null, mark: null },
  motion: [
    { verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
