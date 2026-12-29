// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pipe", label: "Pipe", group: "More tools", story: "Water rushes through", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 2,
  glass: { front: ["pipe"], back: ["flange"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="flange">
    <path class="sh" d="M5.4 5 H8.4 A2 2 0 0 1 10.4 7 V20 A2 2 0 0 1 8.4 22 H5.4 A2 2 0 0 1 3.4 20 V7 A2 2 0 0 1 5.4 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M5.4 5 H8.4 A2 2 0 0 1 10.4 7 V20 A2 2 0 0 1 8.4 22 H5.4 A2 2 0 0 1 3.4 20 V7 A2 2 0 0 1 5.4 5 Z" fill="#FF8A3D"/>
    <path class="sh" d="M28 38 H41 A2 2 0 0 1 43 40 V42.6 A2 2 0 0 1 41 44.6 H28 A2 2 0 0 1 26 42.6 V40 A2 2 0 0 1 28 38 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M28 38 H41 A2 2 0 0 1 43 40 V42.6 A2 2 0 0 1 41 44.6 H28 A2 2 0 0 1 26 42.6 V40 A2 2 0 0 1 28 38 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="pipe">
    <path class="sh" d="M9 7.4 H27 A14 14 0 0 1 41 21.4 V38 H28 V22 A2 2 0 0 0 26 20 H9 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9 7.4 H27 A14 14 0 0 1 41 21.4 V38 H28 V22 A2 2 0 0 0 26 20 H9 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="flange">
    <path class="gap" d="M5.4 5 H8.4 A2 2 0 0 1 10.4 7 V20 A2 2 0 0 1 8.4 22 H5.4 A2 2 0 0 1 3.4 20 V7 A2 2 0 0 1 5.4 5 Z"/>
    <path d="M5.4 5 H8.4 A2 2 0 0 1 10.4 7 V20 A2 2 0 0 1 8.4 22 H5.4 A2 2 0 0 1 3.4 20 V7 A2 2 0 0 1 5.4 5 Z"/>
    <path class="gap" d="M28 38 H41 A2 2 0 0 1 43 40 V42.6 A2 2 0 0 1 41 44.6 H28 A2 2 0 0 1 26 42.6 V40 A2 2 0 0 1 28 38 Z"/>
    <path d="M28 38 H41 A2 2 0 0 1 43 40 V42.6 A2 2 0 0 1 41 44.6 H28 A2 2 0 0 1 26 42.6 V40 A2 2 0 0 1 28 38 Z"/>
    </g>
    <g data-part="pipe">
    <path class="gap" d="M9 7.4 H27 A14 14 0 0 1 41 21.4 V38 H28 V22 A2 2 0 0 0 26 20 H9 Z"/>
    <path d="M9 7.4 H27 A14 14 0 0 1 41 21.4 V38 H28 V22 A2 2 0 0 0 26 20 H9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="flange">
    <path class="s ac" d="M5.4 5 H8.4 A2 2 0 0 1 10.4 7 V20 A2 2 0 0 1 8.4 22 H5.4 A2 2 0 0 1 3.4 20 V7 A2 2 0 0 1 5.4 5 Z"/>
    <path class="s ac" d="M28 38 H41 A2 2 0 0 1 43 40 V42.6 A2 2 0 0 1 41 44.6 H28 A2 2 0 0 1 26 42.6 V40 A2 2 0 0 1 28 38 Z"/>
    </g>
    <g data-part="pipe">
    <path class="s" d="M9 7.4 H27 A14 14 0 0 1 41 21.4 V38 H28 V22 A2 2 0 0 0 26 20 H9 Z"/>
    </g>
    </g>`,
  parts: { all: null, flange: "all", pipe: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 3, cycles: 4, tone: "none", sfx: "water" },
  ],
};
