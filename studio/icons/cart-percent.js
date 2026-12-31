// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-percent", label: "Cart percent", group: "Cart & bag", story: "Cart rolls, percent tilts", color: "#2F80ED", accent: "#9B6BFF",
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
    <path d="M32.4 18 Q33.51 18.93 34.44 17.81 L38.59 12.84 Q39.51 11.73 38.4 10.8 L38.4 10.8 Q37.29 9.87 36.36 10.99 L32.21 15.96 Q31.29 17.07 32.4 18 Z" fill="#fff"/>
    <path d="M31.2 12 A1.5 1.5 0 1 0 34.2 12 A1.5 1.5 0 1 0 31.2 12 Z" fill="#fff"/>
    <path d="M36.6 16.8 A1.5 1.5 0 1 0 39.6 16.8 A1.5 1.5 0 1 0 36.6 16.8 Z" fill="#fff"/>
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
    <path class="ko" d="M32.4 18 Q33.51 18.93 34.44 17.81 L38.59 12.84 Q39.51 11.73 38.4 10.8 L38.4 10.8 Q37.29 9.87 36.36 10.99 L32.21 15.96 Q31.29 17.07 32.4 18 Z"/>
    <path class="ko" d="M31.2 12 A1.5 1.5 0 1 0 34.2 12 A1.5 1.5 0 1 0 31.2 12 Z"/>
    <path class="ko" d="M36.6 16.8 A1.5 1.5 0 1 0 39.6 16.8 A1.5 1.5 0 1 0 36.6 16.8 Z"/>
    </g>`,
  line: `
    <g data-part="cart">
    <path class="s" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path class="s" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path class="s" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.4" cy="14.4" r="8.7"/>
    <path d="M32.4 18 L38.4 10.8"/>
    <circle class="s lt" cx="32.7" cy="12" r="1.35"/>
    <circle class="s lt" cx="38.1" cy="16.8" r="1.35"/>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { cart: null, mark: null },
  motion: [
    { verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle" },
    { part: "mark", verb: "ring", pivot: [35.4, 14.4], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
