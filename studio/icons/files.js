// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "files", label: "Files", group: "File actions", story: "Back page slides out and in", color: "#4D8BF5", accent: "#FFC83D",
  body: "paper", size: 1.1,
  glass: { front: ["front"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M21.4 4 H33.4 L41.4 12 V32.6 A3.2 3.2 0 0 1 38.2 35.8 H21.4 A3.2 3.2 0 0 1 18.2 32.6 V7.2 A3.2 3.2 0 0 1 21.4 4 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M21.4 4 H33.4 L41.4 12 V32.6 A3.2 3.2 0 0 1 38.2 35.8 H21.4 A3.2 3.2 0 0 1 18.2 32.6 V7.2 A3.2 3.2 0 0 1 21.4 4 Z" fill="#FFC83D"/>
    </g>
    <g data-part="front">
    <path class="sh" d="M9 12.2 H21 L29 20.2 V40.8 A3.2 3.2 0 0 1 25.8 44 H9 A3.2 3.2 0 0 1 5.8 40.8 V15.4 A3.2 3.2 0 0 1 9 12.2 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M9 12.2 H21 L29 20.2 V40.8 A3.2 3.2 0 0 1 25.8 44 H9 A3.2 3.2 0 0 1 5.8 40.8 V15.4 A3.2 3.2 0 0 1 9 12.2 Z" fill="#4D8BF5"/>
    <path d="M21 12.2 V17.6 A2.6 2.6 0 0 0 23.6 20.2 H29 Z" fill="#d8e5fd"/>
    <path d="M12 28 H22 M12 34.6 H18.6" fill="none" stroke="#d8e5fd" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M21.4 4 H33.4 L41.4 12 V32.6 A3.2 3.2 0 0 1 38.2 35.8 H21.4 A3.2 3.2 0 0 1 18.2 32.6 V7.2 A3.2 3.2 0 0 1 21.4 4 Z"/>
    <path d="M21.4 4 H33.4 L41.4 12 V32.6 A3.2 3.2 0 0 1 38.2 35.8 H21.4 A3.2 3.2 0 0 1 18.2 32.6 V7.2 A3.2 3.2 0 0 1 21.4 4 Z"/>
    </g>
    <g data-part="front">
    <path class="gap" d="M9 12.2 H21 L29 20.2 V40.8 A3.2 3.2 0 0 1 25.8 44 H9 A3.2 3.2 0 0 1 5.8 40.8 V15.4 A3.2 3.2 0 0 1 9 12.2 Z"/>
    <path d="M9 12.2 H21 L29 20.2 V40.8 A3.2 3.2 0 0 1 25.8 44 H9 A3.2 3.2 0 0 1 5.8 40.8 V15.4 A3.2 3.2 0 0 1 9 12.2 Z"/>
    <path class="ko" d="M21 12.2 V17.6 A2.6 2.6 0 0 0 23.6 20.2 H29 Z"/>
    <path class="ko" d="M12 29.5 A1.5 1.5 0 0 1 12 26.5 L22 26.5 A1.5 1.5 0 0 1 22 29.5 Z"/>
    <path class="ko" d="M12 36.1 A1.5 1.5 0 0 1 12 33.1 L18.6 33.1 A1.5 1.5 0 0 1 18.6 36.1 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M21.4 4 H33.4 L41.4 12 V32.6 A3.2 3.2 0 0 1 38.2 35.8 H21.4 A3.2 3.2 0 0 1 18.2 32.6 V7.2 A3.2 3.2 0 0 1 21.4 4 Z"/>
    </g>
    <g data-part="front">
    <path class="s" d="M9 12.2 H21 L29 20.2 V40.8 A3.2 3.2 0 0 1 25.8 44 H9 A3.2 3.2 0 0 1 5.8 40.8 V15.4 A3.2 3.2 0 0 1 9 12.2 Z"/>
    <path class="s lt" d="M21 12.2 V17.6 A2.6 2.6 0 0 0 23.6 20.2 H29 Z"/>
    <path d="M12 28 H22 M12 34.6 H18.6"/>
    </g>`,
  pen: { 0: [14, 7.1], 1: [50.6, 7.1] },
  parts: { back: null, front: null },
  motion: [
    { verb: "slide", part: "back", by: [3.4, -1.4], hold: 160, material: "paper" },
    { verb: "slide", part: "front", by: [-1.6, 1], hold: 120, delay: 60, sfx: "none" },
  ],
};
