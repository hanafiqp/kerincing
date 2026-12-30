// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "canteen", label: "Canteen", group: "Camping", story: "Sloshes on the trail", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 0.8,
  glass: { front: ["flask"], back: ["cap", "strap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cap">
    <path class="sh" d="M21 3 H27 A2.4 2.4 0 0 1 29.4 5.4 V9 A2.4 2.4 0 0 1 27 11.4 H21 A2.4 2.4 0 0 1 18.6 9 V5.4 A2.4 2.4 0 0 1 21 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M21 3 H27 A2.4 2.4 0 0 1 29.4 5.4 V9 A2.4 2.4 0 0 1 27 11.4 H21 A2.4 2.4 0 0 1 18.6 9 V5.4 A2.4 2.4 0 0 1 21 3 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="flask">
    <path class="sh" d="M7.2 27.6 A16.8 16.8 0 1 0 40.8 27.6 A16.8 16.8 0 1 0 7.2 27.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M7.2 27.6 A16.8 16.8 0 1 0 40.8 27.6 A16.8 16.8 0 1 0 7.2 27.6 Z" fill="#16B8C4"/>
    <path d="M24 20 L26.47 25 L31.99 25.8 L27.99 29.7 L28.94 35.2 L24 32.6 L19.06 35.2 L20.01 29.7 L16.01 25.8 L21.53 25 Z" fill="#cceff2"/>
    </g>
    <g data-part="strap">
    <path class="sh" d="M6.4 18 A2 2 0 0 1 10.4 18 L10.4 24 A2 2 0 0 1 6.4 24 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6.4 18 A2 2 0 0 1 10.4 18 L10.4 24 A2 2 0 0 1 6.4 24 Z" fill="#FF8A3D"/>
    <path class="sh" d="M37.6 18 A2 2 0 0 1 41.6 18 L41.6 24 A2 2 0 0 1 37.6 24 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M37.6 18 A2 2 0 0 1 41.6 18 L41.6 24 A2 2 0 0 1 37.6 24 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cap">
    <path class="gap" d="M21 3 H27 A2.4 2.4 0 0 1 29.4 5.4 V9 A2.4 2.4 0 0 1 27 11.4 H21 A2.4 2.4 0 0 1 18.6 9 V5.4 A2.4 2.4 0 0 1 21 3 Z"/>
    <path d="M21 3 H27 A2.4 2.4 0 0 1 29.4 5.4 V9 A2.4 2.4 0 0 1 27 11.4 H21 A2.4 2.4 0 0 1 18.6 9 V5.4 A2.4 2.4 0 0 1 21 3 Z"/>
    </g>
    <g data-part="flask">
    <path class="gap" d="M7.2 27.6 A16.8 16.8 0 1 0 40.8 27.6 A16.8 16.8 0 1 0 7.2 27.6 Z"/>
    <path d="M7.2 27.6 A16.8 16.8 0 1 0 40.8 27.6 A16.8 16.8 0 1 0 7.2 27.6 Z"/>
    <path class="ko" d="M24 20 L26.47 25 L31.99 25.8 L27.99 29.7 L28.94 35.2 L24 32.6 L19.06 35.2 L20.01 29.7 L16.01 25.8 L21.53 25 Z"/>
    </g>
    <g data-part="strap">
    <path class="gap" d="M6.4 18 A2 2 0 0 1 10.4 18 L10.4 24 A2 2 0 0 1 6.4 24 Z"/>
    <path d="M6.4 18 A2 2 0 0 1 10.4 18 L10.4 24 A2 2 0 0 1 6.4 24 Z"/>
    <path class="gap" d="M37.6 18 A2 2 0 0 1 41.6 18 L41.6 24 A2 2 0 0 1 37.6 24 Z"/>
    <path d="M37.6 18 A2 2 0 0 1 41.6 18 L41.6 24 A2 2 0 0 1 37.6 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cap">
    <path class="s ac" d="M21 3 H27 A2.4 2.4 0 0 1 29.4 5.4 V9 A2.4 2.4 0 0 1 27 11.4 H21 A2.4 2.4 0 0 1 18.6 9 V5.4 A2.4 2.4 0 0 1 21 3 Z"/>
    </g>
    <g data-part="flask">
    <path class="s" d="M7.2 27.6 A16.8 16.8 0 1 0 40.8 27.6 A16.8 16.8 0 1 0 7.2 27.6 Z"/>
    <path class="s lt" d="M24 20 L26.47 25 L31.99 25.8 L27.99 29.7 L28.94 35.2 L24 32.6 L19.06 35.2 L20.01 29.7 L16.01 25.8 L21.53 25 Z"/>
    </g>
    <g data-part="strap">
    <path class="s ac" d="M6.4 18 A2 2 0 0 1 10.4 18 L10.4 24 A2 2 0 0 1 6.4 24 Z"/>
    <path class="s ac" d="M37.6 18 A2 2 0 0 1 41.6 18 L41.6 24 A2 2 0 0 1 37.6 24 Z"/>
    </g>
    </g>`,
  pen: { 1: [41.6, 7.3], 3: "M8.4 17.5 L8.4 24.5", 4: "M39.6 17.5 L39.6 24.5" },
  parts: { all: null, cap: "all", flask: "all", strap: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 6], amp: 9, cycles: 2, tone: "none", sfx: "water" },
  ],
};
