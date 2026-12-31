// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "photo-frames", label: "Photo frames", group: "Home things", story: "Three good days", color: "#16B8C4", accent: "#FF8A3D",
  body: "wood", size: 0.8,
  glass: { front: ["a", "c"], back: ["b", "d"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="a">
    <path class="sh" d="M6.6 5 H19.4 A2.6 2.6 0 0 1 22 7.6 V25.4 A2.6 2.6 0 0 1 19.4 28 H6.6 A2.6 2.6 0 0 1 4 25.4 V7.6 A2.6 2.6 0 0 1 6.6 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6.6 5 H19.4 A2.6 2.6 0 0 1 22 7.6 V25.4 A2.6 2.6 0 0 1 19.4 28 H6.6 A2.6 2.6 0 0 1 4 25.4 V7.6 A2.6 2.6 0 0 1 6.6 5 Z" fill="#16B8C4"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M28.6 5 H41.4 A2.6 2.6 0 0 1 44 7.6 V16.4 A2.6 2.6 0 0 1 41.4 19 H28.6 A2.6 2.6 0 0 1 26 16.4 V7.6 A2.6 2.6 0 0 1 28.6 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M28.6 5 H41.4 A2.6 2.6 0 0 1 44 7.6 V16.4 A2.6 2.6 0 0 1 41.4 19 H28.6 A2.6 2.6 0 0 1 26 16.4 V7.6 A2.6 2.6 0 0 1 28.6 5 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M28.6 23 H41.4 A2.6 2.6 0 0 1 44 25.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V25.6 A2.6 2.6 0 0 1 28.6 23 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28.6 23 H41.4 A2.6 2.6 0 0 1 44 25.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V25.6 A2.6 2.6 0 0 1 28.6 23 Z" fill="#16B8C4"/>
    </g>
    <g data-part="d">
    <path class="sh" d="M6.6 32 H19.4 A2.6 2.6 0 0 1 22 34.6 V41.4 A2.6 2.6 0 0 1 19.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V34.6 A2.6 2.6 0 0 1 6.6 32 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6.6 32 H19.4 A2.6 2.6 0 0 1 22 34.6 V41.4 A2.6 2.6 0 0 1 19.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V34.6 A2.6 2.6 0 0 1 6.6 32 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="a">
    <path class="gap" d="M6.6 5 H19.4 A2.6 2.6 0 0 1 22 7.6 V25.4 A2.6 2.6 0 0 1 19.4 28 H6.6 A2.6 2.6 0 0 1 4 25.4 V7.6 A2.6 2.6 0 0 1 6.6 5 Z"/>
    <path d="M6.6 5 H19.4 A2.6 2.6 0 0 1 22 7.6 V25.4 A2.6 2.6 0 0 1 19.4 28 H6.6 A2.6 2.6 0 0 1 4 25.4 V7.6 A2.6 2.6 0 0 1 6.6 5 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M28.6 5 H41.4 A2.6 2.6 0 0 1 44 7.6 V16.4 A2.6 2.6 0 0 1 41.4 19 H28.6 A2.6 2.6 0 0 1 26 16.4 V7.6 A2.6 2.6 0 0 1 28.6 5 Z"/>
    <path d="M28.6 5 H41.4 A2.6 2.6 0 0 1 44 7.6 V16.4 A2.6 2.6 0 0 1 41.4 19 H28.6 A2.6 2.6 0 0 1 26 16.4 V7.6 A2.6 2.6 0 0 1 28.6 5 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M28.6 23 H41.4 A2.6 2.6 0 0 1 44 25.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V25.6 A2.6 2.6 0 0 1 28.6 23 Z"/>
    <path d="M28.6 23 H41.4 A2.6 2.6 0 0 1 44 25.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V25.6 A2.6 2.6 0 0 1 28.6 23 Z"/>
    </g>
    <g data-part="d">
    <path class="gap" d="M6.6 32 H19.4 A2.6 2.6 0 0 1 22 34.6 V41.4 A2.6 2.6 0 0 1 19.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V34.6 A2.6 2.6 0 0 1 6.6 32 Z"/>
    <path d="M6.6 32 H19.4 A2.6 2.6 0 0 1 22 34.6 V41.4 A2.6 2.6 0 0 1 19.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V34.6 A2.6 2.6 0 0 1 6.6 32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="a">
    <path class="s" d="M6.6 5 H19.4 A2.6 2.6 0 0 1 22 7.6 V25.4 A2.6 2.6 0 0 1 19.4 28 H6.6 A2.6 2.6 0 0 1 4 25.4 V7.6 A2.6 2.6 0 0 1 6.6 5 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M28.6 5 H41.4 A2.6 2.6 0 0 1 44 7.6 V16.4 A2.6 2.6 0 0 1 41.4 19 H28.6 A2.6 2.6 0 0 1 26 16.4 V7.6 A2.6 2.6 0 0 1 28.6 5 Z"/>
    </g>
    <g data-part="c">
    <path class="s" d="M28.6 23 H41.4 A2.6 2.6 0 0 1 44 25.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H28.6 A2.6 2.6 0 0 1 26 41.4 V25.6 A2.6 2.6 0 0 1 28.6 23 Z"/>
    </g>
    <g data-part="d">
    <path class="s ac" d="M6.6 32 H19.4 A2.6 2.6 0 0 1 22 34.6 V41.4 A2.6 2.6 0 0 1 19.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V34.6 A2.6 2.6 0 0 1 6.6 32 Z"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 6.2], 2: [18.2, 6.2] },
  parts: { all: null, a: "all", b: "all", c: "all", d: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 4], amp: 4, cycles: 2, tone: "none", sfx: "click" },
  ],
};
