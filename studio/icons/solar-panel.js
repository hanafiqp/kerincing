// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "solar-panel", label: "Solar panel", group: "Energy", story: "Soaks up the sun", color: "#4A90FF", accent: "#FFBE2E",
  body: "glass", size: 1.6,
  glass: { front: ["panel"], back: ["sun", "leg"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sun">
    <path class="sh" d="M31 9.4 A6 6 0 1 0 43 9.4 A6 6 0 1 0 31 9.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M31 9.4 A6 6 0 1 0 43 9.4 A6 6 0 1 0 31 9.4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="leg">
    <path class="sh" d="M21.5 34 A2.5 2.5 0 0 1 26.5 34 L26.5 43 A2.5 2.5 0 0 1 21.5 43 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.5 34 A2.5 2.5 0 0 1 26.5 34 L26.5 43 A2.5 2.5 0 0 1 21.5 43 Z" fill="#7C8DB5"/>
    <path class="sh" d="M15 45.3 A2.3 2.3 0 0 1 15 40.7 L33 40.7 A2.3 2.3 0 0 1 33 45.3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M15 45.3 A2.3 2.3 0 0 1 15 40.7 L33 40.7 A2.3 2.3 0 0 1 33 45.3 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="panel">
    <path class="sh" d="M11 14 H33 A3 3 0 0 1 36 16 L42 32 A2.4 2.4 0 0 1 39.8 35.4 H4.4 A2.4 2.4 0 0 1 2.4 32 L8.4 16 A3 3 0 0 1 11 14 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M11 14 H33 A3 3 0 0 1 36 16 L42 32 A2.4 2.4 0 0 1 39.8 35.4 H4.4 A2.4 2.4 0 0 1 2.4 32 L8.4 16 A3 3 0 0 1 11 14 Z" fill="#4A90FF"/>
    <path d="M7 24.6 L38 24.6 M18 15.4 L15.4 34 M27 15.4 L29.4 34" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sun">
    <path class="gap" d="M31 9.4 A6 6 0 1 0 43 9.4 A6 6 0 1 0 31 9.4 Z"/>
    <path d="M31 9.4 A6 6 0 1 0 43 9.4 A6 6 0 1 0 31 9.4 Z"/>
    </g>
    <g data-part="leg">
    <path class="gap" d="M21.5 34 A2.5 2.5 0 0 1 26.5 34 L26.5 43 A2.5 2.5 0 0 1 21.5 43 Z"/>
    <path d="M21.5 34 A2.5 2.5 0 0 1 26.5 34 L26.5 43 A2.5 2.5 0 0 1 21.5 43 Z"/>
    <path class="gap" d="M15 45.3 A2.3 2.3 0 0 1 15 40.7 L33 40.7 A2.3 2.3 0 0 1 33 45.3 Z"/>
    <path d="M15 45.3 A2.3 2.3 0 0 1 15 40.7 L33 40.7 A2.3 2.3 0 0 1 33 45.3 Z"/>
    </g>
    <g data-part="panel">
    <path class="gap" d="M11 14 H33 A3 3 0 0 1 36 16 L42 32 A2.4 2.4 0 0 1 39.8 35.4 H4.4 A2.4 2.4 0 0 1 2.4 32 L8.4 16 A3 3 0 0 1 11 14 Z"/>
    <path d="M11 14 H33 A3 3 0 0 1 36 16 L42 32 A2.4 2.4 0 0 1 39.8 35.4 H4.4 A2.4 2.4 0 0 1 2.4 32 L8.4 16 A3 3 0 0 1 11 14 Z"/>
    <path class="ko" d="M7 24.7 Q7 26 8.3 26 L36.7 26 Q38 26 38 24.7 L38 24.5 Q38 23.2 36.7 23.2 L8.3 23.2 Q7 23.2 7 24.5 Z"/>
    <path class="ko" d="M17.9 15.39 Q16.61 15.21 16.43 16.49 L14.19 32.52 Q14.01 33.81 15.3 33.99 L15.5 34.01 Q16.79 34.19 16.97 32.91 L19.21 16.88 Q19.39 15.59 18.1 15.41 Z"/>
    <path class="ko" d="M26.9 15.41 Q25.61 15.58 25.77 16.87 L27.84 32.89 Q28.01 34.18 29.3 34.01 L29.5 33.99 Q30.79 33.82 30.63 32.53 L28.56 16.51 Q28.39 15.22 27.1 15.39 Z"/>
    </g>`,
  line: `
    <g data-part="sun">
    <path class="s ac" d="M31 9.4 A6 6 0 1 0 43 9.4 A6 6 0 1 0 31 9.4 Z"/>
    </g>
    <g data-part="leg">
    <path class="s ac" d="M21.5 34 A2.5 2.5 0 0 1 26.5 34 L26.5 43 A2.5 2.5 0 0 1 21.5 43 Z"/>
    <path class="s ac" d="M15 45.3 A2.3 2.3 0 0 1 15 40.7 L33 40.7 A2.3 2.3 0 0 1 33 45.3 Z"/>
    </g>
    <g data-part="panel">
    <path class="s" d="M11 14 H33 A3 3 0 0 1 36 16 L42 32 A2.4 2.4 0 0 1 39.8 35.4 H4.4 A2.4 2.4 0 0 1 2.4 32 L8.4 16 A3 3 0 0 1 11 14 Z"/>
    <path d="M7 24.6 L38 24.6 M18 15.4 L15.4 34 M27 15.4 L29.4 34"/>
    </g>`,
  pen: { 1: "M24 33 L24 44", 2: "M14.2 43 L33.8 43", 3: [46.4, 7.4] },
  parts: { sun: null, leg: null, panel: null },
  motion: [
    { verb: "pop", part: "sun", scale: 1.2, sfx: "sparkle" },
    { verb: "press", part: "panel", depth: 1.2, sfx: "none", delay: 100 },
  ],
};
