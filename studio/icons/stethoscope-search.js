// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stethoscope-search", label: "Stethoscope search", group: "Care actions", story: "Heart is heard, lens looks round", color: "#8B5CF6", accent: "#46C8FF",
  body: "metal", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="chest">
    <path class="sh" d="M15 22 V32 A9 9 0 0 0 24 41 H28 V35 H24 A3 3 0 0 1 21 32 V22 Z" fill="#6A3FD4" transform="translate(0 1)"/>
    <path d="M15 22 V32 A9 9 0 0 0 24 41 H28 V35 H24 A3 3 0 0 1 21 32 V22 Z" fill="#8B5CF6"/>
    <path class="sh" d="M25 36 A8 8 0 1 0 41 36 A8 8 0 1 0 25 36 Z" fill="#9AA6BD" transform="translate(0 1.4)"/>
    <path d="M25 36 A8 8 0 1 0 41 36 A8 8 0 1 0 25 36 Z" fill="#C9D2E3"/>
    <path d="M29 36 A4 4 0 1 0 37 36 A4 4 0 1 0 29 36 Z" fill="#EDE5FF"/>
    <circle class="dt" cx="31.3" cy="34.3" r="1" fill="#fff"/>
    </g>
    <path class="sh" d="M7 7 V15 A11 11 0 0 0 29 15 V7 A3 3 0 0 0 23 7 V15 A5 5 0 0 1 13 15 V7 A3 3 0 0 0 7 7 Z" fill="#6A3FD4" transform="translate(0 1.2)"/>
    <path d="M7 7 V15 A11 11 0 0 0 29 15 V7 A3 3 0 0 0 23 7 V15 A5 5 0 0 1 13 15 V7 A3 3 0 0 0 7 7 Z" fill="#8B5CF6"/>
    <rect class="hl" x="8.5" y="10" width="3" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="M7.6 5.5 A2.4 2.4 0 1 0 12.4 5.5 A2.4 2.4 0 1 0 7.6 5.5 Z" fill="#C9D2E3"/>
    <path d="M23.6 5.5 A2.4 2.4 0 1 0 28.4 5.5 A2.4 2.4 0 1 0 23.6 5.5 Z" fill="#C9D2E3"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="chest">
    <path d="M15 22 V32 A9 9 0 0 0 24 41 H28 V35 H24 A3 3 0 0 1 21 32 V22 Z"/>
    <path class="gap" d="M25 36 A8 8 0 1 0 41 36 A8 8 0 1 0 25 36 Z"/>
    <path d="M25 36 A8 8 0 1 0 41 36 A8 8 0 1 0 25 36 Z"/>
    <path class="ko" d="M29 36 A4 4 0 1 0 37 36 A4 4 0 1 0 29 36 Z"/>
    </g>
    <path class="gap" d="M7 7 V15 A11 11 0 0 0 29 15 V7 A3 3 0 0 0 23 7 V15 A5 5 0 0 1 13 15 V7 A3 3 0 0 0 7 7 Z"/>
    <path d="M7 7 V15 A11 11 0 0 0 29 15 V7 A3 3 0 0 0 23 7 V15 A5 5 0 0 1 13 15 V7 A3 3 0 0 0 7 7 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="chest">
    <path class="s" d="M15 22 V32 A9 9 0 0 0 24 41 H28 V35 H24 A3 3 0 0 1 21 32 V22 Z"/>
    <path class="s" d="M25 36 A8 8 0 1 0 41 36 A8 8 0 1 0 25 36 Z"/>
    <path class="s lt" d="M29 36 A4 4 0 1 0 37 36 A4 4 0 1 0 29 36 Z"/>
    </g>
    <path class="s" d="M7 7 V15 A11 11 0 0 0 29 15 V7 A3 3 0 0 0 23 7 V15 A5 5 0 0 1 13 15 V7 A3 3 0 0 0 7 7 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M18 23.29 L18.01 31.03 Q18.01 32.39 18.41 33.7 L18.52 34.06 Q18.81 35 19.43 35.75 Q20.04 36.51 20.87 37.03 L20.96 37.08 Q21.7 37.54 22.56 37.76 Q23.41 37.97 24.29 37.98 L26.73 38", 1: [10.4, 6.2], 3: "M9.99 5.3 L10.02 14.14 Q10.03 15.65 10.43 17.1 L10.54 17.51 Q10.83 18.55 11.44 19.45 Q12.05 20.34 12.87 21.04 Q13.69 21.74 14.68 22.18 L14.87 22.27 Q15.86 22.71 16.93 22.85 Q18 23 19.07 22.85 Q20.14 22.71 21.13 22.27 L21.32 22.18 Q22.31 21.74 23.13 21.04 Q23.95 20.34 24.56 19.45 Q25.17 18.55 25.46 17.51 L25.57 17.1 Q25.97 15.65 25.98 14.14 L26.01 5.3", 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, chest: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "heartbeat", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
