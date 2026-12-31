// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hot-air-basket", label: "Hot air basket", group: "Sights", story: "Up among the birds", color: "#C98A3A", accent: "#FF8A3D",
  body: "wood", size: 2,
  glass: { front: ["basket"], back: ["flame", "ropes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flame">
    <path class="sh" d="M24 3 C29 8 31 11 31 14.6 A7 7 0 0 1 17 14.6 C17 11 19 8 24 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 3 C29 8 31 11 31 14.6 A7 7 0 0 1 17 14.6 C17 11 19 8 24 3 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="ropes">
    <path class="sh" d="M8.22 7.28 A1.8 1.8 0 0 1 11.78 6.72 L14.78 25.72 A1.8 1.8 0 0 1 11.22 26.28 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8.22 7.28 A1.8 1.8 0 0 1 11.78 6.72 L14.78 25.72 A1.8 1.8 0 0 1 11.22 26.28 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36.22 6.72 A1.8 1.8 0 0 1 39.78 7.28 L36.78 26.28 A1.8 1.8 0 0 1 33.22 25.72 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36.22 6.72 A1.8 1.8 0 0 1 39.78 7.28 L36.78 26.28 A1.8 1.8 0 0 1 33.22 25.72 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="basket">
    <path class="sh" d="M8 25 H40 L37 41 A3.6 3.6 0 0 1 33.4 44.4 H14.6 A3.6 3.6 0 0 1 11 41 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8 25 H40 L37 41 A3.6 3.6 0 0 1 33.4 44.4 H14.6 A3.6 3.6 0 0 1 11 41 Z" fill="#C98A3A"/>
    <path d="M10 34.4 L38 34.4 M19 26 L20 43 M29 26 L28 43" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flame">
    <path class="gap" d="M24 3 C29 8 31 11 31 14.6 A7 7 0 0 1 17 14.6 C17 11 19 8 24 3 Z"/>
    <path d="M24 3 C29 8 31 11 31 14.6 A7 7 0 0 1 17 14.6 C17 11 19 8 24 3 Z"/>
    </g>
    <g data-part="ropes">
    <path class="gap" d="M8.22 7.28 A1.8 1.8 0 0 1 11.78 6.72 L14.78 25.72 A1.8 1.8 0 0 1 11.22 26.28 Z"/>
    <path d="M8.22 7.28 A1.8 1.8 0 0 1 11.78 6.72 L14.78 25.72 A1.8 1.8 0 0 1 11.22 26.28 Z"/>
    <path class="gap" d="M36.22 6.72 A1.8 1.8 0 0 1 39.78 7.28 L36.78 26.28 A1.8 1.8 0 0 1 33.22 25.72 Z"/>
    <path d="M36.22 6.72 A1.8 1.8 0 0 1 39.78 7.28 L36.78 26.28 A1.8 1.8 0 0 1 33.22 25.72 Z"/>
    </g>
    <g data-part="basket">
    <path class="gap" d="M8 25 H40 L37 41 A3.6 3.6 0 0 1 33.4 44.4 H14.6 A3.6 3.6 0 0 1 11 41 Z"/>
    <path d="M8 25 H40 L37 41 A3.6 3.6 0 0 1 33.4 44.4 H14.6 A3.6 3.6 0 0 1 11 41 Z"/>
    <path class="ko" d="M10 34.5 Q10 35.8 11.3 35.8 L36.7 35.8 Q38 35.8 38 34.5 L38 34.3 Q38 33 36.7 33 L11.3 33 Q10 33 10 34.3 Z"/>
    <path class="ko" d="M18.9 26.01 Q17.6 26.08 17.67 27.38 L18.52 41.78 Q18.6 43.08 19.9 43.01 L20.1 42.99 Q21.4 42.92 21.33 41.62 L20.48 27.22 Q20.4 25.92 19.1 25.99 Z"/>
    <path class="ko" d="M28.9 25.99 Q27.6 25.92 27.52 27.22 L26.67 41.62 Q26.6 42.92 27.9 42.99 L28.1 43.01 Q29.4 43.08 29.48 41.78 L30.33 27.38 Q30.4 26.08 29.1 26.01 Z"/>
    </g>`,
  line: `
    <g data-part="flame">
    <path class="s ac" d="M24 3 C29 8 31 11 31 14.6 A7 7 0 0 1 17 14.6 C17 11 19 8 24 3 Z"/>
    </g>
    <g data-part="ropes">
    <path class="s ac" d="M8.22 7.28 A1.8 1.8 0 0 1 11.78 6.72 L14.78 25.72 A1.8 1.8 0 0 1 11.22 26.28 Z"/>
    <path class="s ac" d="M36.22 6.72 A1.8 1.8 0 0 1 39.78 7.28 L36.78 26.28 A1.8 1.8 0 0 1 33.22 25.72 Z"/>
    </g>
    <g data-part="basket">
    <path class="s" d="M8 25 H40 L37 41 A3.6 3.6 0 0 1 33.4 44.4 H14.6 A3.6 3.6 0 0 1 11 41 Z"/>
    <path d="M10 34.4 L38 34.4 M19 26 L20 43 M29 26 L28 43"/>
    </g>`,
  pen: { 0: [2.6, 6.2], 1: "M9.95 6.7 L13.05 26.3", 2: "M38.05 6.7 L34.95 26.3" },
  parts: { flame: null, ropes: null, basket: null },
  motion: [
    { verb: "pop", part: "flame", scale: 1.18, sfx: "fire" },
    { verb: "slide", part: "basket", by: [0, -2.4], hold: 50, sfx: "none" },
  ],
};
