// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gas-station", label: "Gas station", group: "Buildings", story: "Fills the tank", color: "#FF5263", accent: "#FFBE2E",
  body: "stone", size: 4,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M10.5 16 A2.5 2.5 0 0 1 15.5 16 L15.5 41 A2.5 2.5 0 0 1 10.5 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M10.5 16 A2.5 2.5 0 0 1 15.5 16 L15.5 41 A2.5 2.5 0 0 1 10.5 41 Z" fill="#FF5263"/>
    <path class="sh" d="M32.5 16 A2.5 2.5 0 0 1 37.5 16 L37.5 41 A2.5 2.5 0 0 1 32.5 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M32.5 16 A2.5 2.5 0 0 1 37.5 16 L37.5 41 A2.5 2.5 0 0 1 32.5 41 Z" fill="#FF5263"/>
    <path class="sh" d="M20.2 23 H27.8 A2.6 2.6 0 0 1 30.4 25.6 V41.4 A2.6 2.6 0 0 1 27.8 44 H20.2 A2.6 2.6 0 0 1 17.6 41.4 V25.6 A2.6 2.6 0 0 1 20.2 23 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.2 23 H27.8 A2.6 2.6 0 0 1 30.4 25.6 V41.4 A2.6 2.6 0 0 1 27.8 44 H20.2 A2.6 2.6 0 0 1 17.6 41.4 V25.6 A2.6 2.6 0 0 1 20.2 23 Z" fill="#FF5263"/>
    <path d="M21.4 26 H26.6 A1 1 0 0 1 27.6 27 V31 A1 1 0 0 1 26.6 32 H21.4 A1 1 0 0 1 20.4 31 V27 A1 1 0 0 1 21.4 26 Z" fill="#ffd9dd"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M6.4 4 H41.6 A3 3 0 0 1 44.6 7 V13 A3 3 0 0 1 41.6 16 H6.4 A3 3 0 0 1 3.4 13 V7 A3 3 0 0 1 6.4 4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6.4 4 H41.6 A3 3 0 0 1 44.6 7 V13 A3 3 0 0 1 41.6 16 H6.4 A3 3 0 0 1 3.4 13 V7 A3 3 0 0 1 6.4 4 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M10.5 16 A2.5 2.5 0 0 1 15.5 16 L15.5 41 A2.5 2.5 0 0 1 10.5 41 Z"/>
    <path d="M10.5 16 A2.5 2.5 0 0 1 15.5 16 L15.5 41 A2.5 2.5 0 0 1 10.5 41 Z"/>
    <path class="gap" d="M32.5 16 A2.5 2.5 0 0 1 37.5 16 L37.5 41 A2.5 2.5 0 0 1 32.5 41 Z"/>
    <path d="M32.5 16 A2.5 2.5 0 0 1 37.5 16 L37.5 41 A2.5 2.5 0 0 1 32.5 41 Z"/>
    <path class="gap" d="M20.2 23 H27.8 A2.6 2.6 0 0 1 30.4 25.6 V41.4 A2.6 2.6 0 0 1 27.8 44 H20.2 A2.6 2.6 0 0 1 17.6 41.4 V25.6 A2.6 2.6 0 0 1 20.2 23 Z"/>
    <path d="M20.2 23 H27.8 A2.6 2.6 0 0 1 30.4 25.6 V41.4 A2.6 2.6 0 0 1 27.8 44 H20.2 A2.6 2.6 0 0 1 17.6 41.4 V25.6 A2.6 2.6 0 0 1 20.2 23 Z"/>
    <path class="ko" d="M21.4 26 H26.6 A1 1 0 0 1 27.6 27 V31 A1 1 0 0 1 26.6 32 H21.4 A1 1 0 0 1 20.4 31 V27 A1 1 0 0 1 21.4 26 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M6.4 4 H41.6 A3 3 0 0 1 44.6 7 V13 A3 3 0 0 1 41.6 16 H6.4 A3 3 0 0 1 3.4 13 V7 A3 3 0 0 1 6.4 4 Z"/>
    <path d="M6.4 4 H41.6 A3 3 0 0 1 44.6 7 V13 A3 3 0 0 1 41.6 16 H6.4 A3 3 0 0 1 3.4 13 V7 A3 3 0 0 1 6.4 4 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M10.5 16 A2.5 2.5 0 0 1 15.5 16 L15.5 41 A2.5 2.5 0 0 1 10.5 41 Z"/>
    <path class="s" d="M32.5 16 A2.5 2.5 0 0 1 37.5 16 L37.5 41 A2.5 2.5 0 0 1 32.5 41 Z"/>
    <path class="s" d="M20.2 23 H27.8 A2.6 2.6 0 0 1 30.4 25.6 V41.4 A2.6 2.6 0 0 1 27.8 44 H20.2 A2.6 2.6 0 0 1 17.6 41.4 V25.6 A2.6 2.6 0 0 1 20.2 23 Z"/>
    <path class="s lt" d="M21.4 26 H26.6 A1 1 0 0 1 27.6 27 V31 A1 1 0 0 1 26.6 32 H21.4 A1 1 0 0 1 20.4 31 V27 A1 1 0 0 1 21.4 26 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M6.4 4 H41.6 A3 3 0 0 1 44.6 7 V13 A3 3 0 0 1 41.6 16 H6.4 A3 3 0 0 1 3.4 13 V7 A3 3 0 0 1 6.4 4 Z"/>
    </g>`,
  pen: { 0: "M13 15 L13 42", 1: "M35 15 L35 42", 2: [21.2, 5.6], 4: [26, 7.1] },
  parts: { body: null, top: null },
  motion: [
    { verb: "press", part: "body", depth: 1.4, sfx: "engine" },
    { verb: "slide", part: "top", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
