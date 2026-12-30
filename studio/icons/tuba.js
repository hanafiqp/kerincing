// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tuba", label: "Tuba", group: "Music", story: "Oom-pah", color: "#F0A52E", accent: "#FF8A3D",
  body: "metal", size: 4,
  glass: { front: ["bell"], back: ["valves"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bell">
    <path class="sh" d="M8 4 H36 C33 9 31 13 31 19 V34 A10 10 0 0 1 11 34 V26 H17 V33 A4.4 4.4 0 0 0 25.6 33 V19 H19 C17 13 11 9 8 4 Z" fill="#b67f2f" transform="translate(0 1.6)"/>
    <path d="M8 4 H36 C33 9 31 13 31 19 V34 A10 10 0 0 1 11 34 V26 H17 V33 A4.4 4.4 0 0 0 25.6 33 V19 H19 C17 13 11 9 8 4 Z" fill="#F0A52E"/>
    </g>
    <g data-part="valves">
    <path class="sh" d="M34.8 17 H36.2 A1.8 1.8 0 0 1 38 18.8 V28.2 A1.8 1.8 0 0 1 36.2 30 H34.8 A1.8 1.8 0 0 1 33 28.2 V18.8 A1.8 1.8 0 0 1 34.8 17 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M34.8 17 H36.2 A1.8 1.8 0 0 1 38 18.8 V28.2 A1.8 1.8 0 0 1 36.2 30 H34.8 A1.8 1.8 0 0 1 33 28.2 V18.8 A1.8 1.8 0 0 1 34.8 17 Z" fill="#FF8A3D"/>
    <path class="sh" d="M41.4 17 H42.8 A1.8 1.8 0 0 1 44.6 18.8 V28.2 A1.8 1.8 0 0 1 42.8 30 H41.4 A1.8 1.8 0 0 1 39.6 28.2 V18.8 A1.8 1.8 0 0 1 41.4 17 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M41.4 17 H42.8 A1.8 1.8 0 0 1 44.6 18.8 V28.2 A1.8 1.8 0 0 1 42.8 30 H41.4 A1.8 1.8 0 0 1 39.6 28.2 V18.8 A1.8 1.8 0 0 1 41.4 17 Z" fill="#FF8A3D"/>
    <path class="sh" d="M32 28 H43 A2 2 0 0 1 45 30 V32 A2 2 0 0 1 43 34 H32 A2 2 0 0 1 30 32 V30 A2 2 0 0 1 32 28 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M32 28 H43 A2 2 0 0 1 45 30 V32 A2 2 0 0 1 43 34 H32 A2 2 0 0 1 30 32 V30 A2 2 0 0 1 32 28 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bell">
    <path class="gap" d="M8 4 H36 C33 9 31 13 31 19 V34 A10 10 0 0 1 11 34 V26 H17 V33 A4.4 4.4 0 0 0 25.6 33 V19 H19 C17 13 11 9 8 4 Z"/>
    <path d="M8 4 H36 C33 9 31 13 31 19 V34 A10 10 0 0 1 11 34 V26 H17 V33 A4.4 4.4 0 0 0 25.6 33 V19 H19 C17 13 11 9 8 4 Z"/>
    </g>
    <g data-part="valves">
    <path class="gap" d="M34.8 17 H36.2 A1.8 1.8 0 0 1 38 18.8 V28.2 A1.8 1.8 0 0 1 36.2 30 H34.8 A1.8 1.8 0 0 1 33 28.2 V18.8 A1.8 1.8 0 0 1 34.8 17 Z"/>
    <path d="M34.8 17 H36.2 A1.8 1.8 0 0 1 38 18.8 V28.2 A1.8 1.8 0 0 1 36.2 30 H34.8 A1.8 1.8 0 0 1 33 28.2 V18.8 A1.8 1.8 0 0 1 34.8 17 Z"/>
    <path class="gap" d="M41.4 17 H42.8 A1.8 1.8 0 0 1 44.6 18.8 V28.2 A1.8 1.8 0 0 1 42.8 30 H41.4 A1.8 1.8 0 0 1 39.6 28.2 V18.8 A1.8 1.8 0 0 1 41.4 17 Z"/>
    <path d="M41.4 17 H42.8 A1.8 1.8 0 0 1 44.6 18.8 V28.2 A1.8 1.8 0 0 1 42.8 30 H41.4 A1.8 1.8 0 0 1 39.6 28.2 V18.8 A1.8 1.8 0 0 1 41.4 17 Z"/>
    <path class="gap" d="M32 28 H43 A2 2 0 0 1 45 30 V32 A2 2 0 0 1 43 34 H32 A2 2 0 0 1 30 32 V30 A2 2 0 0 1 32 28 Z"/>
    <path d="M32 28 H43 A2 2 0 0 1 45 30 V32 A2 2 0 0 1 43 34 H32 A2 2 0 0 1 30 32 V30 A2 2 0 0 1 32 28 Z"/>
    </g>`,
  line: `
    <g data-part="bell">
    <path class="s" d="M8 4 H36 C33 9 31 13 31 19 V34 A10 10 0 0 1 11 34 V26 H17 V33 A4.4 4.4 0 0 0 25.6 33 V19 H19 C17 13 11 9 8 4 Z"/>
    </g>
    <g data-part="valves">
    <path class="s ac" d="M34.8 17 H36.2 A1.8 1.8 0 0 1 38 18.8 V28.2 A1.8 1.8 0 0 1 36.2 30 H34.8 A1.8 1.8 0 0 1 33 28.2 V18.8 A1.8 1.8 0 0 1 34.8 17 Z"/>
    <path class="s ac" d="M41.4 17 H42.8 A1.8 1.8 0 0 1 44.6 18.8 V28.2 A1.8 1.8 0 0 1 42.8 30 H41.4 A1.8 1.8 0 0 1 39.6 28.2 V18.8 A1.8 1.8 0 0 1 41.4 17 Z"/>
    <path class="s ac" d="M32 28 H43 A2 2 0 0 1 45 30 V32 A2 2 0 0 1 43 34 H32 A2 2 0 0 1 30 32 V30 A2 2 0 0 1 32 28 Z"/>
    </g>`,
  pen: { 0: [29.6, 7.4], 1: "M35.5 18.3 L35.5 28.7", 2: "M42.1 18.3 L42.1 28.7", 3: "M31.3 31 L43.7 31" },
  parts: { bell: null, valves: null },
  motion: [
    { verb: "press", part: "valves", depth: 2.4, sfx: "brass" },
    { verb: "slide", part: "bell", by: [0, -1.6], hold: 50, sfx: "none" },
  ],
};
