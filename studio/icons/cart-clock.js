// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-clock", label: "Cart clock", group: "Cart & bag", story: "Cart rolls, hands tick", color: "#2F80ED", accent: "#B98CFF",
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
    <path class="sh" d="M26.4 14.4 A9 9 0 1 0 44.4 14.4 A9 9 0 1 0 26.4 14.4 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.4 14.4 A9 9 0 1 0 44.4 14.4 A9 9 0 1 0 26.4 14.4 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.5 14.4 A1.1 1.1 0 0 1 34.3 14.4 L34.3 9.72 A1.1 1.1 0 0 1 36.5 9.72 Z" fill="#fff"/>
    <path d="M34.89 15.37 A1.1 1.1 0 0 1 35.91 13.43 L39.33 15.23 A1.1 1.1 0 0 1 38.31 17.17 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.4 14.4 A9 9 0 1 0 44.4 14.4 A9 9 0 1 0 26.4 14.4 Z"/>
    <path d="M26.4 14.4 A9 9 0 1 0 44.4 14.4 A9 9 0 1 0 26.4 14.4 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.7 14.4 A1.3 1.3 0 0 1 34.1 14.4 L34.1 9.72 A1.3 1.3 0 0 1 36.7 9.72 Z"/>
    <path class="ko" d="M34.79 15.55 A1.3 1.3 0 0 1 36.01 13.25 L39.43 15.05 A1.3 1.3 0 0 1 38.21 17.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cart">
    <path class="s" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path class="s" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path class="s" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.4" cy="14.4" r="9"/>
    <g data-part="hands">
    <path d="M35.4 9.72 V14.4 L38.82 16.2"/>
    </g>
    </g>`,
  pen: { 0: [67.4, 7.4] },
  parts: { cart: null, mark: null, hands: "mark" },
  motion: [
    { verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle" },
    { verb: "spin", part: "hands", pivot: [35.4, 14.4], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
