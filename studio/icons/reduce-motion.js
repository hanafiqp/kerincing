// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "reduce-motion", label: "Reduce motion", group: "UI parts", story: "Hold still, please", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["ball", "speed"], back: [], top: ["stop"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ball">
    <path class="sh" d="M21 24 A11 11 0 1 0 43 24 A11 11 0 1 0 21 24 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M21 24 A11 11 0 1 0 43 24 A11 11 0 1 0 21 24 Z" fill="#16B8C4"/>
    </g>
    <g data-part="speed">
    <path class="sh" d="M5 17.1 A2.1 2.1 0 0 1 5 12.9 L15 12.9 A2.1 2.1 0 0 1 15 17.1 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 17.1 A2.1 2.1 0 0 1 5 12.9 L15 12.9 A2.1 2.1 0 0 1 15 17.1 Z" fill="#7C8DB5"/>
    <path class="sh" d="M3 26.1 A2.1 2.1 0 0 1 3 21.9 L13 21.9 A2.1 2.1 0 0 1 13 26.1 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3 26.1 A2.1 2.1 0 0 1 3 21.9 L13 21.9 A2.1 2.1 0 0 1 13 26.1 Z" fill="#7C8DB5"/>
    <path class="sh" d="M5 35.1 A2.1 2.1 0 0 1 5 30.9 L15 30.9 A2.1 2.1 0 0 1 15 35.1 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 35.1 A2.1 2.1 0 0 1 5 30.9 L15 30.9 A2.1 2.1 0 0 1 15 35.1 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="stop">
    <path d="M28.6 19.6 L28.6 28.4 M35.4 19.6 L35.4 28.4" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ball">
    <path class="gap" d="M21 24 A11 11 0 1 0 43 24 A11 11 0 1 0 21 24 Z"/>
    <path d="M21 24 A11 11 0 1 0 43 24 A11 11 0 1 0 21 24 Z"/>
    </g>
    <g data-part="speed">
    <path class="gap" d="M5 17.1 A2.1 2.1 0 0 1 5 12.9 L15 12.9 A2.1 2.1 0 0 1 15 17.1 Z"/>
    <path d="M5 17.1 A2.1 2.1 0 0 1 5 12.9 L15 12.9 A2.1 2.1 0 0 1 15 17.1 Z"/>
    <path class="gap" d="M3 26.1 A2.1 2.1 0 0 1 3 21.9 L13 21.9 A2.1 2.1 0 0 1 13 26.1 Z"/>
    <path d="M3 26.1 A2.1 2.1 0 0 1 3 21.9 L13 21.9 A2.1 2.1 0 0 1 13 26.1 Z"/>
    <path class="gap" d="M5 35.1 A2.1 2.1 0 0 1 5 30.9 L15 30.9 A2.1 2.1 0 0 1 15 35.1 Z"/>
    <path d="M5 35.1 A2.1 2.1 0 0 1 5 30.9 L15 30.9 A2.1 2.1 0 0 1 15 35.1 Z"/>
    </g>
    <g data-part="stop">
    <path class="ko" d="M28.45 19.6 Q26.55 19.6 26.55 21.5 L26.55 26.5 Q26.55 28.4 28.45 28.4 L28.75 28.4 Q30.65 28.4 30.65 26.5 L30.65 21.5 Q30.65 19.6 28.75 19.6 Z"/>
    <path class="ko" d="M35.25 19.6 Q33.35 19.6 33.35 21.5 L33.35 26.5 Q33.35 28.4 35.25 28.4 L35.55 28.4 Q37.45 28.4 37.45 26.5 L37.45 21.5 Q37.45 19.6 35.55 19.6 Z"/>
    </g>`,
  line: `
    <g data-part="ball">
    <path class="s" d="M21 24 A11 11 0 1 0 43 24 A11 11 0 1 0 21 24 Z"/>
    </g>
    <g data-part="speed">
    <path class="s ac" d="M5 17.1 A2.1 2.1 0 0 1 5 12.9 L15 12.9 A2.1 2.1 0 0 1 15 17.1 Z"/>
    <path class="s ac" d="M3 26.1 A2.1 2.1 0 0 1 3 21.9 L13 21.9 A2.1 2.1 0 0 1 13 26.1 Z"/>
    <path class="s ac" d="M5 35.1 A2.1 2.1 0 0 1 5 30.9 L15 30.9 A2.1 2.1 0 0 1 15 35.1 Z"/>
    </g>
    <g data-part="stop">
    <path d="M28.6 19.6 L28.6 28.4 M35.4 19.6 L35.4 28.4"/>
    </g>`,
  pen: { 0: [38, 6.2], 1: "M4.4 15 L15.6 15", 2: "M2.4 24 L13.6 24", 3: "M4.4 33 L15.6 33" },
  parts: { ball: null, speed: null, stop: null },
  motion: [
    { verb: "slide", part: "ball", by: [-2, 0], hold: 50, sfx: "pause" },
    { verb: "slide", part: "stop", by: [-2, 0], hold: 50, sfx: "none" },
  ],
};
