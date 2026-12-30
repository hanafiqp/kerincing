// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "data-stream", label: "Data stream", group: "AI & data", story: "Flows without stopping", color: "#4A90FF", accent: "#FF8A3D",
  body: "water", size: 0.4,
  glass: { front: ["a", "c"], back: ["b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M4 14.7 A2.7 2.7 0 0 1 4 9.3 L20 9.3 A2.7 2.7 0 0 1 20 14.7 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 14.7 A2.7 2.7 0 0 1 4 9.3 L20 9.3 A2.7 2.7 0 0 1 20 14.7 Z" fill="#4A90FF"/>
    <path class="sh" d="M29 14.7 A2.7 2.7 0 0 1 29 9.3 L34 9.3 A2.7 2.7 0 0 1 34 14.7 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M29 14.7 A2.7 2.7 0 0 1 29 9.3 L34 9.3 A2.7 2.7 0 0 1 34 14.7 Z" fill="#4A90FF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M13 26.7 A2.7 2.7 0 0 1 13 21.3 L18 21.3 A2.7 2.7 0 0 1 18 26.7 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 26.7 A2.7 2.7 0 0 1 13 21.3 L18 21.3 A2.7 2.7 0 0 1 18 26.7 Z" fill="#FF8A3D"/>
    <path class="sh" d="M27 26.7 A2.7 2.7 0 0 1 27 21.3 L44 21.3 A2.7 2.7 0 0 1 44 26.7 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M27 26.7 A2.7 2.7 0 0 1 27 21.3 L44 21.3 A2.7 2.7 0 0 1 44 26.7 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M4 38.7 A2.7 2.7 0 0 1 4 33.3 L26 33.3 A2.7 2.7 0 0 1 26 38.7 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 38.7 A2.7 2.7 0 0 1 4 33.3 L26 33.3 A2.7 2.7 0 0 1 26 38.7 Z" fill="#4A90FF"/>
    <path class="sh" d="M35 38.7 A2.7 2.7 0 0 1 35 33.3 L40 33.3 A2.7 2.7 0 0 1 40 38.7 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M35 38.7 A2.7 2.7 0 0 1 35 33.3 L40 33.3 A2.7 2.7 0 0 1 40 38.7 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M4 14.7 A2.7 2.7 0 0 1 4 9.3 L20 9.3 A2.7 2.7 0 0 1 20 14.7 Z"/>
    <path d="M4 14.7 A2.7 2.7 0 0 1 4 9.3 L20 9.3 A2.7 2.7 0 0 1 20 14.7 Z"/>
    <path class="gap" d="M29 14.7 A2.7 2.7 0 0 1 29 9.3 L34 9.3 A2.7 2.7 0 0 1 34 14.7 Z"/>
    <path d="M29 14.7 A2.7 2.7 0 0 1 29 9.3 L34 9.3 A2.7 2.7 0 0 1 34 14.7 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M13 26.7 A2.7 2.7 0 0 1 13 21.3 L18 21.3 A2.7 2.7 0 0 1 18 26.7 Z"/>
    <path d="M13 26.7 A2.7 2.7 0 0 1 13 21.3 L18 21.3 A2.7 2.7 0 0 1 18 26.7 Z"/>
    <path class="gap" d="M27 26.7 A2.7 2.7 0 0 1 27 21.3 L44 21.3 A2.7 2.7 0 0 1 44 26.7 Z"/>
    <path d="M27 26.7 A2.7 2.7 0 0 1 27 21.3 L44 21.3 A2.7 2.7 0 0 1 44 26.7 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M4 38.7 A2.7 2.7 0 0 1 4 33.3 L26 33.3 A2.7 2.7 0 0 1 26 38.7 Z"/>
    <path d="M4 38.7 A2.7 2.7 0 0 1 4 33.3 L26 33.3 A2.7 2.7 0 0 1 26 38.7 Z"/>
    <path class="gap" d="M35 38.7 A2.7 2.7 0 0 1 35 33.3 L40 33.3 A2.7 2.7 0 0 1 40 38.7 Z"/>
    <path d="M35 38.7 A2.7 2.7 0 0 1 35 33.3 L40 33.3 A2.7 2.7 0 0 1 40 38.7 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M4 14.7 A2.7 2.7 0 0 1 4 9.3 L20 9.3 A2.7 2.7 0 0 1 20 14.7 Z"/>
    <path class="s" d="M29 14.7 A2.7 2.7 0 0 1 29 9.3 L34 9.3 A2.7 2.7 0 0 1 34 14.7 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M13 26.7 A2.7 2.7 0 0 1 13 21.3 L18 21.3 A2.7 2.7 0 0 1 18 26.7 Z"/>
    <path class="s ac" d="M27 26.7 A2.7 2.7 0 0 1 27 21.3 L44 21.3 A2.7 2.7 0 0 1 44 26.7 Z"/>
    </g>
    <g data-part="c">
    <path class="s" d="M4 38.7 A2.7 2.7 0 0 1 4 33.3 L26 33.3 A2.7 2.7 0 0 1 26 38.7 Z"/>
    <path class="s" d="M35 38.7 A2.7 2.7 0 0 1 35 33.3 L40 33.3 A2.7 2.7 0 0 1 40 38.7 Z"/>
    </g>`,
  pen: { 0: "M2.8 12 L21.2 12", 1: "M27.8 12 L35.2 12", 2: "M11.8 24 L19.2 24", 3: "M25.8 24 L45.2 24", 4: "M2.8 36 L27.2 36", 5: "M33.8 36 L41.2 36" },
  parts: { a: null, b: null, c: null },
  motion: [
    { verb: "slide", part: "a", by: [5, 0], hold: 50, sfx: "water" },
    { verb: "slide", part: "b", by: [-5, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "c", by: [5, 0], hold: 50, sfx: "none", delay: 90 },
  ],
};
