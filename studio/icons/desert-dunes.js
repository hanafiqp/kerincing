// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "desert-dunes", label: "Desert dunes", group: "Sights", story: "Sand shifts in the wind", color: "#F2C063", accent: "#FF8A3D",
  body: "stone", size: 6,
  glass: { front: ["front"], back: ["back", "sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sun">
    <path class="sh" d="M28.4 12 A6.6 6.6 0 1 0 41.6 12 A6.6 6.6 0 1 0 28.4 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M28.4 12 A6.6 6.6 0 1 0 41.6 12 A6.6 6.6 0 1 0 28.4 12 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="back">
    <path class="sh" d="M3 30 C10 19 18 18 25 25 C31 19 38 20 45 28 V40 H3 Z" fill="#ac7744" transform="translate(0 1.6)"/>
    <path d="M3 30 C10 19 18 18 25 25 C31 19 38 20 45 28 V40 H3 Z" fill="#E39A4B"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M3 34 C14 26 27 38 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#b79356" transform="translate(0 1.6)"/>
    <path d="M3 34 C14 26 27 38 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z" fill="#F2C063"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sun">
    <path class="gap" d="M28.4 12 A6.6 6.6 0 1 0 41.6 12 A6.6 6.6 0 1 0 28.4 12 Z"/>
    <path d="M28.4 12 A6.6 6.6 0 1 0 41.6 12 A6.6 6.6 0 1 0 28.4 12 Z"/>
    </g>
    <g data-part="back">
    <path class="gap" d="M3 30 C10 19 18 18 25 25 C31 19 38 20 45 28 V40 H3 Z"/>
    <path d="M3 30 C10 19 18 18 25 25 C31 19 38 20 45 28 V40 H3 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M3 34 C14 26 27 38 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    <path d="M3 34 C14 26 27 38 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    </g>`,
  line: `
    <g data-part="sun">
    <path class="s ac" d="M28.4 12 A6.6 6.6 0 1 0 41.6 12 A6.6 6.6 0 1 0 28.4 12 Z"/>
    </g>
    <g data-part="back">
    <path class="s ac" d="M3 30 C10 19 18 18 25 25 C31 19 38 20 45 28 V40 H3 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M3 34 C14 26 27 38 45 31 V41 A3 3 0 0 1 42 44 H6 A3 3 0 0 1 3 41 Z"/>
    </g>`,
  pen: { 1: [17.6, 7.4], 2: "M3.8 39.91 L8.28 38.29 Q9.58 37.82 10.96 37.69 Q12.33 37.56 13.71 37.65 L22.74 38.21 Q28.47 38.57 34.2 38.52 L37.38 38.5 Q39.94 38.48 42.44 37.98 L44.95 37.49" },
  parts: { sun: null, back: null, front: null },
  motion: [
    { verb: "slide", part: "front", by: [-3, 0], hold: 50, sfx: "shaker" },
    { verb: "slide", part: "sun", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
