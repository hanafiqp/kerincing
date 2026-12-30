// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-sunburst", label: "Chart sunburst", group: "Charts", story: "Rings turn like a sun", color: "#FF8A3D", accent: "#FF5263",
  body: "ui", size: 0.6,
  glass: { front: ["ring"], back: ["core"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ring">
    <path class="sh" d="M26.16 3.41 A20.7 20.7 0 0 1 42.61 33.07 L35.95 29.83 A13.3 13.3 0 0 0 25.39 10.77 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26.16 3.41 A20.7 20.7 0 0 1 42.61 33.07 L35.95 29.83 A13.3 13.3 0 0 0 25.39 10.77 Z" fill="#FF8A3D"/>
    <path class="sh" d="M40.31 36.74 A20.7 20.7 0 0 1 11.26 40.31 L15.81 34.48 A13.3 13.3 0 0 0 34.48 32.19 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M40.31 36.74 A20.7 20.7 0 0 1 11.26 40.31 L15.81 34.48 A13.3 13.3 0 0 0 34.48 32.19 Z" fill="#FF8A3D"/>
    <path class="sh" d="M8.14 37.31 A20.7 20.7 0 0 1 21.84 3.41 L22.61 10.77 A13.3 13.3 0 0 0 13.81 32.55 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8.14 37.31 A20.7 20.7 0 0 1 21.84 3.41 L22.61 10.77 A13.3 13.3 0 0 0 13.81 32.55 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="core">
    <path class="sh" d="M15.4 24 A8.6 8.6 0 1 0 32.6 24 A8.6 8.6 0 1 0 15.4 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15.4 24 A8.6 8.6 0 1 0 32.6 24 A8.6 8.6 0 1 0 15.4 24 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ring">
    <path class="gap" d="M26.16 3.41 A20.7 20.7 0 0 1 42.61 33.07 L35.95 29.83 A13.3 13.3 0 0 0 25.39 10.77 Z"/>
    <path d="M26.16 3.41 A20.7 20.7 0 0 1 42.61 33.07 L35.95 29.83 A13.3 13.3 0 0 0 25.39 10.77 Z"/>
    <path class="gap" d="M40.31 36.74 A20.7 20.7 0 0 1 11.26 40.31 L15.81 34.48 A13.3 13.3 0 0 0 34.48 32.19 Z"/>
    <path d="M40.31 36.74 A20.7 20.7 0 0 1 11.26 40.31 L15.81 34.48 A13.3 13.3 0 0 0 34.48 32.19 Z"/>
    <path class="gap" d="M8.14 37.31 A20.7 20.7 0 0 1 21.84 3.41 L22.61 10.77 A13.3 13.3 0 0 0 13.81 32.55 Z"/>
    <path d="M8.14 37.31 A20.7 20.7 0 0 1 21.84 3.41 L22.61 10.77 A13.3 13.3 0 0 0 13.81 32.55 Z"/>
    </g>
    <g data-part="core">
    <path class="gap" d="M15.4 24 A8.6 8.6 0 1 0 32.6 24 A8.6 8.6 0 1 0 15.4 24 Z"/>
    <path d="M15.4 24 A8.6 8.6 0 1 0 32.6 24 A8.6 8.6 0 1 0 15.4 24 Z"/>
    </g>`,
  line: `
    <g data-part="ring">
    <path class="s" d="M26.16 3.41 A20.7 20.7 0 0 1 42.61 33.07 L35.95 29.83 A13.3 13.3 0 0 0 25.39 10.77 Z"/>
    <path class="s" d="M40.31 36.74 A20.7 20.7 0 0 1 11.26 40.31 L15.81 34.48 A13.3 13.3 0 0 0 34.48 32.19 Z"/>
    <path class="s" d="M8.14 37.31 A20.7 20.7 0 0 1 21.84 3.41 L22.61 10.77 A13.3 13.3 0 0 0 13.81 32.55 Z"/>
    </g>
    <g data-part="core">
    <path class="s ac" d="M15.4 24 A8.6 8.6 0 1 0 32.6 24 A8.6 8.6 0 1 0 15.4 24 Z"/>
    </g>`,
  pen: { 0: "M25.78 7.09 A17 17 0 0 1 39.28 31.45", 1: "M37.4 34.47 A17 17 0 0 1 13.53 37.4", 2: "M10.98 34.93 A17 17 0 0 1 22.22 7.09", 3: [29, 6.2] },
  parts: { ring: null, core: null },
  motion: [
    { verb: "spin", part: "ring", pivot: [24, 24], turns: 0.5, duration: 800, sfx: "loop" },
  ],
};
