// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "vise", label: "Vise", group: "More tools", story: "Squeezes tight", color: "#4A90FF", accent: "#A3B1CC",
  body: "metal", size: 3,
  glass: { front: ["left", "right", "foot"], back: ["screw"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screw">
    <path class="sh" d="M6 24.3 A2.3 2.3 0 0 1 6 19.7 L42 19.7 A2.3 2.3 0 0 1 42 24.3 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M6 24.3 A2.3 2.3 0 0 1 6 19.7 L42 19.7 A2.3 2.3 0 0 1 42 24.3 Z" fill="#A3B1CC"/>
    <path class="sh" d="M39.8 14 A2.2 2.2 0 0 1 44.2 14 L44.2 30 A2.2 2.2 0 0 1 39.8 30 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M39.8 14 A2.2 2.2 0 0 1 44.2 14 L44.2 30 A2.2 2.2 0 0 1 39.8 30 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="left">
    <path class="sh" d="M6 10 H20 V17 H18 V27 H22 V34 H6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 10 H20 V17 H18 V27 H22 V34 H6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M27 10 H36 V34 H27 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M27 10 H36 V34 H27 Z" fill="#4A90FF"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M8.4 34 H33.6 A2.4 2.4 0 0 1 36 36.4 V41 A2.4 2.4 0 0 1 33.6 43.4 H8.4 A2.4 2.4 0 0 1 6 41 V36.4 A2.4 2.4 0 0 1 8.4 34 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8.4 34 H33.6 A2.4 2.4 0 0 1 36 36.4 V41 A2.4 2.4 0 0 1 33.6 43.4 H8.4 A2.4 2.4 0 0 1 6 41 V36.4 A2.4 2.4 0 0 1 8.4 34 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screw">
    <path class="gap" d="M6 24.3 A2.3 2.3 0 0 1 6 19.7 L42 19.7 A2.3 2.3 0 0 1 42 24.3 Z"/>
    <path d="M6 24.3 A2.3 2.3 0 0 1 6 19.7 L42 19.7 A2.3 2.3 0 0 1 42 24.3 Z"/>
    <path class="gap" d="M39.8 14 A2.2 2.2 0 0 1 44.2 14 L44.2 30 A2.2 2.2 0 0 1 39.8 30 Z"/>
    <path d="M39.8 14 A2.2 2.2 0 0 1 44.2 14 L44.2 30 A2.2 2.2 0 0 1 39.8 30 Z"/>
    </g>
    <g data-part="left">
    <path class="gap" d="M6 10 H20 V17 H18 V27 H22 V34 H6 Z"/>
    <path d="M6 10 H20 V17 H18 V27 H22 V34 H6 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M27 10 H36 V34 H27 Z"/>
    <path d="M27 10 H36 V34 H27 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M8.4 34 H33.6 A2.4 2.4 0 0 1 36 36.4 V41 A2.4 2.4 0 0 1 33.6 43.4 H8.4 A2.4 2.4 0 0 1 6 41 V36.4 A2.4 2.4 0 0 1 8.4 34 Z"/>
    <path d="M8.4 34 H33.6 A2.4 2.4 0 0 1 36 36.4 V41 A2.4 2.4 0 0 1 33.6 43.4 H8.4 A2.4 2.4 0 0 1 6 41 V36.4 A2.4 2.4 0 0 1 8.4 34 Z"/>
    </g>`,
  line: `
    <g data-part="screw">
    <path class="s ac" d="M6 24.3 A2.3 2.3 0 0 1 6 19.7 L42 19.7 A2.3 2.3 0 0 1 42 24.3 Z"/>
    <path class="s ac" d="M39.8 14 A2.2 2.2 0 0 1 44.2 14 L44.2 30 A2.2 2.2 0 0 1 39.8 30 Z"/>
    </g>
    <g data-part="left">
    <path class="s" d="M6 10 H20 V17 H18 V27 H22 V34 H6 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M27 10 H36 V34 H27 Z"/>
    </g>
    <g data-part="foot">
    <path class="s" d="M8.4 34 H33.6 A2.4 2.4 0 0 1 36 36.4 V41 A2.4 2.4 0 0 1 33.6 43.4 H8.4 A2.4 2.4 0 0 1 6 41 V36.4 A2.4 2.4 0 0 1 8.4 34 Z"/>
    </g>`,
  parts: { screw: null, left: null, right: null, foot: null },
  motion: [
    { verb: "slide", part: "right", by: [-3, 0], hold: 160, sfx: "squeak" },
    { verb: "ring", part: "screw", pivot: [42, 22], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "none" },
  ],
};
