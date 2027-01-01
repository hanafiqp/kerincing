// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "propeller", label: "Propeller", group: "Aircraft", story: "Clear the prop!", color: "#A9683A", accent: "#FFBE2E",
  body: "wood", size: 5,
  glass: { front: ["blades"], back: [], top: ["hub"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="blades">
    <path class="sh" d="M24 24 C16 20 15 8 20 3.4 C26 3 30 14 24 24 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M24 24 C16 20 15 8 20 3.4 C26 3 30 14 24 24 Z" fill="#A9683A"/>
    <path class="sh" d="M24 24 C31.46 19.07 42.36 24.21 43.84 30.84 C41.19 36.23 29.66 34.2 24 24 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M24 24 C31.46 19.07 42.36 24.21 43.84 30.84 C41.19 36.23 29.66 34.2 24 24 Z" fill="#A9683A"/>
    <path class="sh" d="M24 24 C24.54 32.93 14.64 39.79 8.16 37.76 C4.81 32.77 12.34 23.8 24 24 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M24 24 C24.54 32.93 14.64 39.79 8.16 37.76 C4.81 32.77 12.34 23.8 24 24 Z" fill="#A9683A"/>
    </g>
    <g data-part="hub">
    <path class="sh" d="M18.4 24 A5.6 5.6 0 1 0 29.6 24 A5.6 5.6 0 1 0 18.4 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M18.4 24 A5.6 5.6 0 1 0 29.6 24 A5.6 5.6 0 1 0 18.4 24 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="blades">
    <path class="gap" d="M24 24 C16 20 15 8 20 3.4 C26 3 30 14 24 24 Z"/>
    <path d="M24 24 C16 20 15 8 20 3.4 C26 3 30 14 24 24 Z"/>
    <path class="gap" d="M24 24 C31.46 19.07 42.36 24.21 43.84 30.84 C41.19 36.23 29.66 34.2 24 24 Z"/>
    <path d="M24 24 C31.46 19.07 42.36 24.21 43.84 30.84 C41.19 36.23 29.66 34.2 24 24 Z"/>
    <path class="gap" d="M24 24 C24.54 32.93 14.64 39.79 8.16 37.76 C4.81 32.77 12.34 23.8 24 24 Z"/>
    <path d="M24 24 C24.54 32.93 14.64 39.79 8.16 37.76 C4.81 32.77 12.34 23.8 24 24 Z"/>
    </g>
    <g data-part="hub">
    <path class="gap" d="M18.4 24 A5.6 5.6 0 1 0 29.6 24 A5.6 5.6 0 1 0 18.4 24 Z"/>
    <path d="M18.4 24 A5.6 5.6 0 1 0 29.6 24 A5.6 5.6 0 1 0 18.4 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="blades">
    <path class="s" d="M24 24 C16 20 15 8 20 3.4 C26 3 30 14 24 24 Z"/>
    <path class="s" d="M24 24 C31.46 19.07 42.36 24.21 43.84 30.84 C41.19 36.23 29.66 34.2 24 24 Z"/>
    <path class="s" d="M24 24 C24.54 32.93 14.64 39.79 8.16 37.76 C4.81 32.77 12.34 23.8 24 24 Z"/>
    </g>
    <g data-part="hub">
    <path class="s ac" d="M18.4 24 A5.6 5.6 0 1 0 29.6 24 A5.6 5.6 0 1 0 18.4 24 Z"/>
    </g>
    </g>`,
  pen: { 1: [14, 6.2], 2: [32.6, 6.2] },
  parts: { all: null, blades: "all", hub: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 800, sfx: "rotor" },
  ],
};
