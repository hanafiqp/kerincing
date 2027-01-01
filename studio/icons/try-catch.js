// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "try-catch", label: "Try catch", group: "Program flow", story: "Falls, and is caught", color: "#4A90FF", accent: "#FF5263",
  body: "ui", size: 0.5,
  glass: { front: ["net"], back: ["ball"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ball">
    <path class="sh" d="M14 13.6 A10 10 0 1 0 34 13.6 A10 10 0 1 0 14 13.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14 13.6 A10 10 0 1 0 34 13.6 A10 10 0 1 0 14 13.6 Z" fill="#FF5263"/>
    <path d="M24 9 L24 14" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="19" r="1.9" fill="#fff"/>
    </g>
    <g data-part="net">
    <path class="sh" d="M4.7 22 Q2.3 22 2.3 24.4 L2.3 38.3 Q2.3 45.3 9.3 45.3 L38.7 45.3 Q45.7 45.3 45.7 38.3 L45.7 24.4 Q45.7 22 43.3 22 L42.7 22 Q40.3 22 40.3 24.4 L40.3 32.9 Q40.3 39.9 33.3 39.9 L14.7 39.9 Q7.7 39.9 7.7 32.9 L7.7 24.4 Q7.7 22 5.3 22 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4.7 22 Q2.3 22 2.3 24.4 L2.3 38.3 Q2.3 45.3 9.3 45.3 L38.7 45.3 Q45.7 45.3 45.7 38.3 L45.7 24.4 Q45.7 22 43.3 22 L42.7 22 Q40.3 22 40.3 24.4 L40.3 32.9 Q40.3 39.9 33.3 39.9 L14.7 39.9 Q7.7 39.9 7.7 32.9 L7.7 24.4 Q7.7 22 5.3 22 Z" fill="#4A90FF"/>
    <path class="sh" d="M14 35 A2 2 0 0 1 14 31 L34 31 A2 2 0 0 1 34 35 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M14 35 A2 2 0 0 1 14 31 L34 31 A2 2 0 0 1 34 35 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ball">
    <path class="gap" d="M14 13.6 A10 10 0 1 0 34 13.6 A10 10 0 1 0 14 13.6 Z"/>
    <path d="M14 13.6 A10 10 0 1 0 34 13.6 A10 10 0 1 0 14 13.6 Z"/>
    <path class="ko" d="M23.86 9 Q22.06 9 22.06 10.8 L22.06 12.2 Q22.06 14 23.86 14 L24.14 14 Q25.94 14 25.94 12.2 L25.94 10.8 Q25.94 9 24.14 9 Z"/>
    <circle class="ko" cx="24" cy="19" r="1.9"/>
    </g>
    <g data-part="net">
    <path class="gap" d="M4.7 22 Q2.3 22 2.3 24.4 L2.3 38.3 Q2.3 45.3 9.3 45.3 L38.7 45.3 Q45.7 45.3 45.7 38.3 L45.7 24.4 Q45.7 22 43.3 22 L42.7 22 Q40.3 22 40.3 24.4 L40.3 32.9 Q40.3 39.9 33.3 39.9 L14.7 39.9 Q7.7 39.9 7.7 32.9 L7.7 24.4 Q7.7 22 5.3 22 Z"/>
    <path d="M4.7 22 Q2.3 22 2.3 24.4 L2.3 38.3 Q2.3 45.3 9.3 45.3 L38.7 45.3 Q45.7 45.3 45.7 38.3 L45.7 24.4 Q45.7 22 43.3 22 L42.7 22 Q40.3 22 40.3 24.4 L40.3 32.9 Q40.3 39.9 33.3 39.9 L14.7 39.9 Q7.7 39.9 7.7 32.9 L7.7 24.4 Q7.7 22 5.3 22 Z"/>
    <path class="gap" d="M14 35 A2 2 0 0 1 14 31 L34 31 A2 2 0 0 1 34 35 Z"/>
    <path d="M14 35 A2 2 0 0 1 14 31 L34 31 A2 2 0 0 1 34 35 Z"/>
    </g>`,
  line: `
    <g data-part="ball">
    <path class="s ac" d="M14 13.6 A10 10 0 1 0 34 13.6 A10 10 0 1 0 14 13.6 Z"/>
    <path d="M24 9 L24 14"/>
    <circle class="dot" cx="24" cy="19" r="1.61"/>
    </g>
    <g data-part="net">
    <path class="s" d="M4.7 22 Q2.3 22 2.3 24.4 L2.3 38.3 Q2.3 45.3 9.3 45.3 L38.7 45.3 Q45.7 45.3 45.7 38.3 L45.7 24.4 Q45.7 22 43.3 22 L42.7 22 Q40.3 22 40.3 24.4 L40.3 32.9 Q40.3 39.9 33.3 39.9 L14.7 39.9 Q7.7 39.9 7.7 32.9 L7.7 24.4 Q7.7 22 5.3 22 Z"/>
    <path class="s" d="M14 35 A2 2 0 0 1 14 31 L34 31 A2 2 0 0 1 34 35 Z"/>
    </g>`,
  pen: { 0: [34.4, 6.2], 3: "M5 22 L5 34.6 Q5 42.6 13 42.6 L35 42.6 Q43 42.6 43 34.6 L43 22", 4: "M13.5 33 L34.5 33" },
  parts: { ball: null, net: null },
  motion: [
    { verb: "slide", part: "ball", by: [0, 7], hold: 120, sfx: "drop" },
  ],
};
