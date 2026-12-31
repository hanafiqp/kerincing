// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-user", label: "Cart user", group: "Cart & bag", story: "Cart rolls, face nods", color: "#2F80ED", accent: "#20C997",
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
    <path class="sh" d="M27.08 22.98 V21.68 A6.24 6.24 0 0 1 33.32 15.96 H37.48 A6.24 6.24 0 0 1 43.72 21.68 V22.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.08 22.98 V21.68 A6.24 6.24 0 0 1 33.32 15.96 H37.48 A6.24 6.24 0 0 1 43.72 21.68 V22.98 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.11 9.98 A4.29 4.29 0 1 0 39.69 9.98 A4.29 4.29 0 1 0 31.11 9.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.11 9.98 A4.29 4.29 0 1 0 39.69 9.98 A4.29 4.29 0 1 0 31.11 9.98 Z" fill="#20C997"/>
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
    <path class="gap" d="M27.08 22.98 V21.68 A6.24 6.24 0 0 1 33.32 15.96 H37.48 A6.24 6.24 0 0 1 43.72 21.68 V22.98 Z"/>
    <path d="M27.08 22.98 V21.68 A6.24 6.24 0 0 1 33.32 15.96 H37.48 A6.24 6.24 0 0 1 43.72 21.68 V22.98 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.11 9.98 A4.29 4.29 0 1 0 39.69 9.98 A4.29 4.29 0 1 0 31.11 9.98 Z"/>
    <path d="M31.11 9.98 A4.29 4.29 0 1 0 39.69 9.98 A4.29 4.29 0 1 0 31.11 9.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cart">
    <path class="s" d="M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z"/>
    <path class="s" d="M14 38.8 A4.4 4.4 0 1 0 22.8 38.8 A4.4 4.4 0 1 0 14 38.8 Z"/>
    <path class="s" d="M28.6 38.8 A4.4 4.4 0 1 0 37.4 38.8 A4.4 4.4 0 1 0 28.6 38.8 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.08 22.98 V21.68 A6.24 6.24 0 0 1 33.32 15.96 H37.48 A6.24 6.24 0 0 1 43.72 21.68 V22.98 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.11 9.98 A4.29 4.29 0 1 0 39.69 9.98 A4.29 4.29 0 1 0 31.11 9.98 Z"/>
    </g>
    </g>`,
  pen: { 0: [19.4, 7.4] },
  parts: { cart: null, mark: null, face: "mark" },
  motion: [
    { verb: "slide", part: "cart", by: [4, 0], hold: 60, sfx: "rattle" },
    { verb: "ring", part: "face", pivot: [35.4, 14.4], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
