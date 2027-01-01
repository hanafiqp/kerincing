// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bar-clamp", label: "Bar clamp", group: "Outdoors & workshop", story: "Hold this until the glue dries", color: "#FF8A3D", accent: "#A3B1CC",
  body: "metal", size: 1,
  glass: { front: ["jaws", "wood", "screw"], back: ["bar"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M5 11.5 A2.5 2.5 0 0 1 5 6.5 L43 6.5 A2.5 2.5 0 0 1 43 11.5 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M5 11.5 A2.5 2.5 0 0 1 5 6.5 L43 6.5 A2.5 2.5 0 0 1 43 11.5 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="jaws">
    <path class="sh" d="M8 5 H11 A3 3 0 0 1 14 8 V27 A3 3 0 0 1 11 30 H8 A3 3 0 0 1 5 27 V8 A3 3 0 0 1 8 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 5 H11 A3 3 0 0 1 14 8 V27 A3 3 0 0 1 11 30 H8 A3 3 0 0 1 5 27 V8 A3 3 0 0 1 8 5 Z" fill="#FF8A3D"/>
    <path class="sh" d="M30 5 H33 A3 3 0 0 1 36 8 V27 A3 3 0 0 1 33 30 H30 A3 3 0 0 1 27 27 V8 A3 3 0 0 1 30 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M30 5 H33 A3 3 0 0 1 36 8 V27 A3 3 0 0 1 33 30 H30 A3 3 0 0 1 27 27 V8 A3 3 0 0 1 30 5 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="wood">
    <path class="sh" d="M16.6 19 H24.6 A2 2 0 0 1 26.6 21 V37 A2 2 0 0 1 24.6 39 H16.6 A2 2 0 0 1 14.6 37 V21 A2 2 0 0 1 16.6 19 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M16.6 19 H24.6 A2 2 0 0 1 26.6 21 V37 A2 2 0 0 1 24.6 39 H16.6 A2 2 0 0 1 14.6 37 V21 A2 2 0 0 1 16.6 19 Z" fill="#C98A3A"/>
    </g>
    <g data-part="screw">
    <path class="sh" d="M36 26 A2 2 0 0 1 36 22 L43 22 A2 2 0 0 1 43 26 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M36 26 A2 2 0 0 1 36 22 L43 22 A2 2 0 0 1 43 26 Z" fill="#A3B1CC"/>
    <path class="sh" d="M41.4 19 A2 2 0 0 1 45.4 19 L45.4 29 A2 2 0 0 1 41.4 29 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M41.4 19 A2 2 0 0 1 45.4 19 L45.4 29 A2 2 0 0 1 41.4 29 Z" fill="#A3B1CC"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M5 11.5 A2.5 2.5 0 0 1 5 6.5 L43 6.5 A2.5 2.5 0 0 1 43 11.5 Z"/>
    <path d="M5 11.5 A2.5 2.5 0 0 1 5 6.5 L43 6.5 A2.5 2.5 0 0 1 43 11.5 Z"/>
    </g>
    <g data-part="jaws">
    <path class="gap" d="M8 5 H11 A3 3 0 0 1 14 8 V27 A3 3 0 0 1 11 30 H8 A3 3 0 0 1 5 27 V8 A3 3 0 0 1 8 5 Z"/>
    <path d="M8 5 H11 A3 3 0 0 1 14 8 V27 A3 3 0 0 1 11 30 H8 A3 3 0 0 1 5 27 V8 A3 3 0 0 1 8 5 Z"/>
    <path class="gap" d="M30 5 H33 A3 3 0 0 1 36 8 V27 A3 3 0 0 1 33 30 H30 A3 3 0 0 1 27 27 V8 A3 3 0 0 1 30 5 Z"/>
    <path d="M30 5 H33 A3 3 0 0 1 36 8 V27 A3 3 0 0 1 33 30 H30 A3 3 0 0 1 27 27 V8 A3 3 0 0 1 30 5 Z"/>
    </g>
    <g data-part="wood">
    <path class="gap" d="M16.6 19 H24.6 A2 2 0 0 1 26.6 21 V37 A2 2 0 0 1 24.6 39 H16.6 A2 2 0 0 1 14.6 37 V21 A2 2 0 0 1 16.6 19 Z"/>
    <path d="M16.6 19 H24.6 A2 2 0 0 1 26.6 21 V37 A2 2 0 0 1 24.6 39 H16.6 A2 2 0 0 1 14.6 37 V21 A2 2 0 0 1 16.6 19 Z"/>
    </g>
    <g data-part="screw">
    <path class="gap" d="M36 26 A2 2 0 0 1 36 22 L43 22 A2 2 0 0 1 43 26 Z"/>
    <path d="M36 26 A2 2 0 0 1 36 22 L43 22 A2 2 0 0 1 43 26 Z"/>
    <path class="gap" d="M41.4 19 A2 2 0 0 1 45.4 19 L45.4 29 A2 2 0 0 1 41.4 29 Z"/>
    <path d="M41.4 19 A2 2 0 0 1 45.4 19 L45.4 29 A2 2 0 0 1 41.4 29 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s ac" d="M5 11.5 A2.5 2.5 0 0 1 5 6.5 L43 6.5 A2.5 2.5 0 0 1 43 11.5 Z"/>
    </g>
    <g data-part="jaws">
    <path class="s" d="M8 5 H11 A3 3 0 0 1 14 8 V27 A3 3 0 0 1 11 30 H8 A3 3 0 0 1 5 27 V8 A3 3 0 0 1 8 5 Z"/>
    <path class="s" d="M30 5 H33 A3 3 0 0 1 36 8 V27 A3 3 0 0 1 33 30 H30 A3 3 0 0 1 27 27 V8 A3 3 0 0 1 30 5 Z"/>
    </g>
    <g data-part="wood">
    <path class="s ac" d="M16.6 19 H24.6 A2 2 0 0 1 26.6 21 V37 A2 2 0 0 1 24.6 39 H16.6 A2 2 0 0 1 14.6 37 V21 A2 2 0 0 1 16.6 19 Z"/>
    </g>
    <g data-part="screw">
    <path class="s ac" d="M36 26 A2 2 0 0 1 36 22 L43 22 A2 2 0 0 1 43 26 Z"/>
    <path class="s ac" d="M41.4 19 A2 2 0 0 1 45.4 19 L45.4 29 A2 2 0 0 1 41.4 29 Z"/>
    </g>`,
  pen: { 0: "M4 9 L44 9", 1: [43.4, 6.2], 3: [30.8, 6.2], 4: "M35.5 24 L43.5 24", 5: "M43.4 18.5 L43.4 29.5" },
  parts: { bar: null, jaws: null, wood: null, screw: null },
  motion: [
    { verb: "slide", part: "screw", by: [-2, 0], hold: 50, sfx: "rasp" },
  ],
};
