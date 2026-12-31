// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-lock", label: "Cart lock", group: "Cart & bag", story: "Cart rolls, lock snaps", color: "#2F80ED", accent: "#FFC83D",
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
    <g data-part="shackle">
    <path class="sh" d="M30.1 17.4 V11 A5.3 5.3 0 0 1 40.7 11 V17.4 H37.9 V11 A2.5 2.5 0 0 0 32.9 11 V17.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.1 17.4 V11 A5.3 5.3 0 0 1 40.7 11 V17.4 H37.9 V11 A2.5 2.5 0 0 0 32.9 11 V17.4 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31 12.8 H39.8 A2.6 2.6 0 0 1 42.4 15.4 V20.6 A2.6 2.6 0 0 1 39.8 23.2 H31 A2.6 2.6 0 0 1 28.4 20.6 V15.4 A2.6 2.6 0 0 1 31 12.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31 12.8 H39.8 A2.6 2.6 0 0 1 42.4 15.4 V20.6 A2.6 2.6 0 0 1 39.8 23.2 H31 A2.6 2.6 0 0 1 28.4 20.6 V15.4 A2.6 2.6 0 0 1 31 12.8 Z" fill="#FFC83D"/>
    <path d="M33.8 17.9 A1.6 1.6 0 1 0 37 17.9 A1.6 1.6 0 1 0 33.8 17.9 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.1 17.4 V11 A5.3 5.3 0 0 1 40.7 11 V17.4 H37.9 V11 A2.5 2.5 0 0 0 32.9 11 V17.4 Z"/>
    <path d="M30.1 17.4 V11 A5.3 5.3 0 0 1 40.7 11 V17.4 H37.9 V11 A2.5 2.5 0 0 0 32.9 11 V17.4 Z"/>
    </g>
    <path class="gap" d="M31 12.8 H39.8 A2.6 2.6 0 0 1 42.4 15.4 V20.6 A2.6 2.6 0 0 1 39.8 23.2 H31 A2.6 2.6 0 0 1 28.4 20.6 V15.4 A2.6 2.6 0 0 1 31 12.8 Z"/>
    <path d="M31 12.8 H39.8 A2.6 2.6 0 0 1 42.4 15.4 V20.6 A2.6 2.6 0 0 1 39.8 23.2 H31 A2.6 2.6 0 0 1 28.4 20.6 V15.4 A2.6 2.6 0 0 1 31 12.8 Z"/>
    <path class="ko" d="M33.7 17.9 A1.7 1.7 0 1 0 37.1 17.9 A1.7 1.7 0 1 0 33.7 17.9 Z"/>
    </g>`,
  line: `
    <g data-part="cart">
    <path class="s" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path class="s" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path class="s" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.4 14.4 V11 A4 4 0 0 1 39.4 11 V14.4"/>
    </g>
    <path class="s ac" d="M31 12.8 H39.8 A2.6 2.6 0 0 1 42.4 15.4 V20.6 A2.6 2.6 0 0 1 39.8 23.2 H31 A2.6 2.6 0 0 1 28.4 20.6 V15.4 A2.6 2.6 0 0 1 31 12.8 Z"/>
    <circle class="dot" cx="35.4" cy="17.9" r="1.4"/>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { cart: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
