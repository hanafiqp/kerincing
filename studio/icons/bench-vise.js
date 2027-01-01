// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bench-vise", label: "Bench vise", group: "Outdoors & workshop", story: "Tighter than a handshake", color: "#4A90FF", accent: "#A3B1CC",
  body: "metal", size: 3,
  glass: { front: ["jaws", "screw", "base"], back: [], top: ["part"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="jaws">
    <path class="sh" d="M5 10 H21 V24 H27 V34 H9 V20 H5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M5 10 H21 V24 H27 V34 H9 V20 H5 Z" fill="#4A90FF"/>
    <path class="sh" d="M27 10 H43 V20 H39 V24 H27 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M27 10 H43 V20 H39 V24 H27 Z" fill="#4A90FF"/>
    </g>
    <g data-part="screw">
    <path class="sh" d="M36 30.6 A2 2 0 0 1 36 26.6 L44 26.6 A2 2 0 0 1 44 30.6 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M36 30.6 A2 2 0 0 1 36 26.6 L44 26.6 A2 2 0 0 1 44 30.6 Z" fill="#A3B1CC"/>
    <path class="sh" d="M42.1 22 A1.9 1.9 0 0 1 45.9 22 L45.9 35 A1.9 1.9 0 0 1 42.1 35 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M42.1 22 A1.9 1.9 0 0 1 45.9 22 L45.9 35 A1.9 1.9 0 0 1 42.1 35 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="base">
    <path class="sh" d="M8 35.6 H34 A3 3 0 0 1 37 38.6 V41.6 A3 3 0 0 1 34 44.6 H8 A3 3 0 0 1 5 41.6 V38.6 A3 3 0 0 1 8 35.6 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M8 35.6 H34 A3 3 0 0 1 37 38.6 V41.6 A3 3 0 0 1 34 44.6 H8 A3 3 0 0 1 5 41.6 V38.6 A3 3 0 0 1 8 35.6 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="part">
    <path class="sh" d="M22.4 4 H25.6 A1.4 1.4 0 0 1 27 5.4 V18.6 A1.4 1.4 0 0 1 25.6 20 H22.4 A1.4 1.4 0 0 1 21 18.6 V5.4 A1.4 1.4 0 0 1 22.4 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.4 4 H25.6 A1.4 1.4 0 0 1 27 5.4 V18.6 A1.4 1.4 0 0 1 25.6 20 H22.4 A1.4 1.4 0 0 1 21 18.6 V5.4 A1.4 1.4 0 0 1 22.4 4 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="jaws">
    <path class="gap" d="M5 10 H21 V24 H27 V34 H9 V20 H5 Z"/>
    <path d="M5 10 H21 V24 H27 V34 H9 V20 H5 Z"/>
    <path class="gap" d="M27 10 H43 V20 H39 V24 H27 Z"/>
    <path d="M27 10 H43 V20 H39 V24 H27 Z"/>
    </g>
    <g data-part="screw">
    <path class="gap" d="M36 30.6 A2 2 0 0 1 36 26.6 L44 26.6 A2 2 0 0 1 44 30.6 Z"/>
    <path d="M36 30.6 A2 2 0 0 1 36 26.6 L44 26.6 A2 2 0 0 1 44 30.6 Z"/>
    <path class="gap" d="M42.1 22 A1.9 1.9 0 0 1 45.9 22 L45.9 35 A1.9 1.9 0 0 1 42.1 35 Z"/>
    <path d="M42.1 22 A1.9 1.9 0 0 1 45.9 22 L45.9 35 A1.9 1.9 0 0 1 42.1 35 Z"/>
    </g>
    <g data-part="base">
    <path class="gap" d="M8 35.6 H34 A3 3 0 0 1 37 38.6 V41.6 A3 3 0 0 1 34 44.6 H8 A3 3 0 0 1 5 41.6 V38.6 A3 3 0 0 1 8 35.6 Z"/>
    <path d="M8 35.6 H34 A3 3 0 0 1 37 38.6 V41.6 A3 3 0 0 1 34 44.6 H8 A3 3 0 0 1 5 41.6 V38.6 A3 3 0 0 1 8 35.6 Z"/>
    </g>
    <g data-part="part">
    <path class="gap" d="M22.4 4 H25.6 A1.4 1.4 0 0 1 27 5.4 V18.6 A1.4 1.4 0 0 1 25.6 20 H22.4 A1.4 1.4 0 0 1 21 18.6 V5.4 A1.4 1.4 0 0 1 22.4 4 Z"/>
    <path d="M22.4 4 H25.6 A1.4 1.4 0 0 1 27 5.4 V18.6 A1.4 1.4 0 0 1 25.6 20 H22.4 A1.4 1.4 0 0 1 21 18.6 V5.4 A1.4 1.4 0 0 1 22.4 4 Z"/>
    </g>`,
  line: `
    <g data-part="jaws">
    <path class="s" d="M5 10 H21 V24 H27 V34 H9 V20 H5 Z"/>
    <path class="s" d="M27 10 H43 V20 H39 V24 H27 Z"/>
    </g>
    <g data-part="screw">
    <path class="s ac" d="M36 30.6 A2 2 0 0 1 36 26.6 L44 26.6 A2 2 0 0 1 44 30.6 Z"/>
    <path class="s ac" d="M42.1 22 A1.9 1.9 0 0 1 45.9 22 L45.9 35 A1.9 1.9 0 0 1 42.1 35 Z"/>
    </g>
    <g data-part="base">
    <path class="s ac" d="M8 35.6 H34 A3 3 0 0 1 37 38.6 V41.6 A3 3 0 0 1 34 44.6 H8 A3 3 0 0 1 5 41.6 V38.6 A3 3 0 0 1 8 35.6 Z"/>
    </g>
    <g data-part="part">
    <path class="s ac" d="M22.4 4 H25.6 A1.4 1.4 0 0 1 27 5.4 V18.6 A1.4 1.4 0 0 1 25.6 20 H22.4 A1.4 1.4 0 0 1 21 18.6 V5.4 A1.4 1.4 0 0 1 22.4 4 Z"/>
    </g>`,
  pen: { 0: [4.4, 6.6], 2: "M35.5 28.6 L44.5 28.6", 3: "M44 21.6 L44 35.4", 4: [39.8, 6.2], 5: "M24 5.3 L24 18.7" },
  parts: { jaws: null, screw: null, base: null, part: null },
  motion: [
    { verb: "press", part: "jaws", depth: 1.8, sfx: "rasp" },
  ],
};
