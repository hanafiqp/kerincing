// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-arrow-left", label: "Cart arrow left", group: "Cart & bag", story: "Cart rolls, arrow darts", color: "#2F80ED", accent: "#9B6BFF",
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
    <path class="sh" d="M26.7 14.4 A8.7 8.7 0 1 0 44.1 14.4 A8.7 8.7 0 1 0 26.7 14.4 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.7 14.4 A8.7 8.7 0 1 0 44.1 14.4 A8.7 8.7 0 1 0 26.7 14.4 Z" fill="#9B6BFF"/>
    <path d="M39.5 14.4 Q39.5 12.95 38.05 12.95 L33.15 12.95 Q31.7 12.95 31.7 14.4 L31.7 14.4 Q31.7 15.85 33.15 15.85 L38.05 15.85 Q39.5 15.85 39.5 14.4 Z" fill="#fff"/>
    <path d="M35 17.9 Q36.03 16.87 35 15.85 L34.12 14.97 Q33.55 14.4 34.12 13.83 L35 12.95 Q36.03 11.93 35 10.9 L35 10.9 Q33.97 9.87 32.95 10.9 L30.02 13.83 Q29.45 14.4 30.02 14.97 L32.95 17.9 Q33.97 18.93 35 17.9 Z" fill="#fff"/>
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
    <path class="gap" d="M26.7 14.4 A8.7 8.7 0 1 0 44.1 14.4 A8.7 8.7 0 1 0 26.7 14.4 Z"/>
    <path d="M26.7 14.4 A8.7 8.7 0 1 0 44.1 14.4 A8.7 8.7 0 1 0 26.7 14.4 Z"/>
    <path class="ko" d="M39.5 14.4 Q39.5 12.95 38.05 12.95 L33.15 12.95 Q31.7 12.95 31.7 14.4 L31.7 14.4 Q31.7 15.85 33.15 15.85 L38.05 15.85 Q39.5 15.85 39.5 14.4 Z"/>
    <path class="ko" d="M35 17.9 Q36.03 16.87 35 15.85 L34.12 14.97 Q33.55 14.4 34.12 13.83 L35 12.95 Q36.03 11.93 35 10.9 L35 10.9 Q33.97 9.87 32.95 10.9 L30.02 13.83 Q29.45 14.4 30.02 14.97 L32.95 17.9 Q33.97 18.93 35 17.9 Z"/>
    </g>`,
  line: `
    <g data-part="cart">
    <path class="s" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path class="s" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path class="s" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.4" cy="14.4" r="8.7"/>
    <path d="M39.5 14.4 L31.7 14.4 M35 17.9 L31.5 14.4 L35 10.9"/>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { cart: null, mark: null },
  motion: [
    { verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle" },
    { part: "mark", verb: "slide", by: [-3.4, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
