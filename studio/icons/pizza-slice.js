// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pizza-slice", label: "Pizza slice", group: "Food", story: "Cheese stretches", color: "#FFBE2E", accent: "#FF8A3D",
  body: "food", size: 0.6,
  glass: { front: ["slice"], back: ["crust"], top: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="slice">
    <path class="sh" d="M8.4 13 H39.6 L26 43 A2.4 2.4 0 0 1 22 43 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8.4 13 H39.6 L26 43 A2.4 2.4 0 0 1 22 43 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="crust">
    <path class="sh" d="M8 5 C18 2.6 30 2.6 40 5 A5 5 0 0 1 39.4 14.8 C30 13 18 13 8.6 14.8 A5 5 0 0 1 8 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 5 C18 2.6 30 2.6 40 5 A5 5 0 0 1 39.4 14.8 C30 13 18 13 8.6 14.8 A5 5 0 0 1 8 5 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M14.8 21 A3.6 3.6 0 1 0 22 21 A3.6 3.6 0 1 0 14.8 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14.8 21 A3.6 3.6 0 1 0 22 21 A3.6 3.6 0 1 0 14.8 21 Z" fill="#FF5263"/>
    <path class="sh" d="M24.8 23.4 A3.6 3.6 0 1 0 32 23.4 A3.6 3.6 0 1 0 24.8 23.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24.8 23.4 A3.6 3.6 0 1 0 32 23.4 A3.6 3.6 0 1 0 24.8 23.4 Z" fill="#FF5263"/>
    <path class="sh" d="M20.4 32 A3 3 0 1 0 26.4 32 A3 3 0 1 0 20.4 32 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.4 32 A3 3 0 1 0 26.4 32 A3 3 0 1 0 20.4 32 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="slice">
    <path class="gap" d="M8.4 13 H39.6 L26 43 A2.4 2.4 0 0 1 22 43 Z"/>
    <path d="M8.4 13 H39.6 L26 43 A2.4 2.4 0 0 1 22 43 Z"/>
    </g>
    <g data-part="crust">
    <path class="gap" d="M8 5 C18 2.6 30 2.6 40 5 A5 5 0 0 1 39.4 14.8 C30 13 18 13 8.6 14.8 A5 5 0 0 1 8 5 Z"/>
    <path d="M8 5 C18 2.6 30 2.6 40 5 A5 5 0 0 1 39.4 14.8 C30 13 18 13 8.6 14.8 A5 5 0 0 1 8 5 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M14.8 21 A3.6 3.6 0 1 0 22 21 A3.6 3.6 0 1 0 14.8 21 Z"/>
    <path d="M14.8 21 A3.6 3.6 0 1 0 22 21 A3.6 3.6 0 1 0 14.8 21 Z"/>
    <path class="gap" d="M24.8 23.4 A3.6 3.6 0 1 0 32 23.4 A3.6 3.6 0 1 0 24.8 23.4 Z"/>
    <path d="M24.8 23.4 A3.6 3.6 0 1 0 32 23.4 A3.6 3.6 0 1 0 24.8 23.4 Z"/>
    <path class="gap" d="M20.4 32 A3 3 0 1 0 26.4 32 A3 3 0 1 0 20.4 32 Z"/>
    <path d="M20.4 32 A3 3 0 1 0 26.4 32 A3 3 0 1 0 20.4 32 Z"/>
    </g>`,
  line: `
    <g data-part="slice">
    <path class="s" d="M8.4 13 H39.6 L26 43 A2.4 2.4 0 0 1 22 43 Z"/>
    </g>
    <g data-part="crust">
    <path class="s ac" d="M8 5 C18 2.6 30 2.6 40 5 A5 5 0 0 1 39.4 14.8 C30 13 18 13 8.6 14.8 A5 5 0 0 1 8 5 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M14.8 21 A3.6 3.6 0 1 0 22 21 A3.6 3.6 0 1 0 14.8 21 Z"/>
    <path class="s ac" d="M24.8 23.4 A3.6 3.6 0 1 0 32 23.4 A3.6 3.6 0 1 0 24.8 23.4 Z"/>
    <path class="s ac" d="M20.4 32 A3 3 0 1 0 26.4 32 A3 3 0 1 0 20.4 32 Z"/>
    </g>`,
  pen: { 0: [20.6, 7.1], 1: "M5.57 10.28 L12.57 9.24 Q16.31 8.69 20.08 8.51 Q23.86 8.33 27.64 8.49 Q31.42 8.66 35.16 9.21 L42.43 10.27" },
  parts: { slice: null, crust: null, top: null },
  motion: [
    { verb: "slide", part: "slice", by: [0, 3], hold: 50, sfx: "sizzle" },
    { verb: "slide", part: "top", by: [0, 3], hold: 50, sfx: "none" },
  ],
};
