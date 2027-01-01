// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coal-cart", label: "Coal cart", group: "Energy", story: "Mind your head down there", color: "#6674C8", accent: "#FF8A3D",
  body: "metal", size: 3,
  glass: { front: ["cart", "wheels"], back: ["coal"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="coal">
    <path class="sh" d="M8 15 A6 6 0 1 0 20 15 A6 6 0 1 0 8 15 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8 15 A6 6 0 1 0 20 15 A6 6 0 1 0 8 15 Z" fill="#7C8DB5"/>
    <path class="sh" d="M17 11.6 A7 7 0 1 0 31 11.6 A7 7 0 1 0 17 11.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M17 11.6 A7 7 0 1 0 31 11.6 A7 7 0 1 0 17 11.6 Z" fill="#7C8DB5"/>
    <path class="sh" d="M28 15 A6 6 0 1 0 40 15 A6 6 0 1 0 28 15 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M28 15 A6 6 0 1 0 40 15 A6 6 0 1 0 28 15 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="cart">
    <path class="sh" d="M3 17 H45 L40 34 A3 3 0 0 1 37 36.4 H11 A3 3 0 0 1 8 34 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M3 17 H45 L40 34 A3 3 0 0 1 37 36.4 H11 A3 3 0 0 1 8 34 Z" fill="#6674C8"/>
    <path d="M13 25.6 L35 25.6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M10 40 A5 5 0 1 0 20 40 A5 5 0 1 0 10 40 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10 40 A5 5 0 1 0 20 40 A5 5 0 1 0 10 40 Z" fill="#FF8A3D"/>
    <path class="sh" d="M28 40 A5 5 0 1 0 38 40 A5 5 0 1 0 28 40 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M28 40 A5 5 0 1 0 38 40 A5 5 0 1 0 28 40 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="coal">
    <path class="gap" d="M8 15 A6 6 0 1 0 20 15 A6 6 0 1 0 8 15 Z"/>
    <path d="M8 15 A6 6 0 1 0 20 15 A6 6 0 1 0 8 15 Z"/>
    <path class="gap" d="M17 11.6 A7 7 0 1 0 31 11.6 A7 7 0 1 0 17 11.6 Z"/>
    <path d="M17 11.6 A7 7 0 1 0 31 11.6 A7 7 0 1 0 17 11.6 Z"/>
    <path class="gap" d="M28 15 A6 6 0 1 0 40 15 A6 6 0 1 0 28 15 Z"/>
    <path d="M28 15 A6 6 0 1 0 40 15 A6 6 0 1 0 28 15 Z"/>
    </g>
    <g data-part="cart">
    <path class="gap" d="M3 17 H45 L40 34 A3 3 0 0 1 37 36.4 H11 A3 3 0 0 1 8 34 Z"/>
    <path d="M3 17 H45 L40 34 A3 3 0 0 1 37 36.4 H11 A3 3 0 0 1 8 34 Z"/>
    <path class="ko" d="M13 25.73 Q13 27.33 14.6 27.33 L33.4 27.33 Q35 27.33 35 25.73 L35 25.47 Q35 23.87 33.4 23.87 L14.6 23.87 Q13 23.87 13 25.47 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M10 40 A5 5 0 1 0 20 40 A5 5 0 1 0 10 40 Z"/>
    <path d="M10 40 A5 5 0 1 0 20 40 A5 5 0 1 0 10 40 Z"/>
    <path class="gap" d="M28 40 A5 5 0 1 0 38 40 A5 5 0 1 0 28 40 Z"/>
    <path d="M28 40 A5 5 0 1 0 38 40 A5 5 0 1 0 28 40 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="coal">
    <path class="s ac" d="M8 15 A6 6 0 1 0 20 15 A6 6 0 1 0 8 15 Z"/>
    <path class="s ac" d="M17 11.6 A7 7 0 1 0 31 11.6 A7 7 0 1 0 17 11.6 Z"/>
    <path class="s ac" d="M28 15 A6 6 0 1 0 40 15 A6 6 0 1 0 28 15 Z"/>
    </g>
    <g data-part="cart">
    <path class="s" d="M3 17 H45 L40 34 A3 3 0 0 1 37 36.4 H11 A3 3 0 0 1 8 34 Z"/>
    <path d="M13 25.6 L35 25.6"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M10 40 A5 5 0 1 0 20 40 A5 5 0 1 0 10 40 Z"/>
    <path class="s ac" d="M28 40 A5 5 0 1 0 38 40 A5 5 0 1 0 28 40 Z"/>
    </g>
    </g>`,
  pen: { 3: [44, 7.4] },
  parts: { all: null, coal: "all", cart: "all", wheels: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "train" },
  ],
};
