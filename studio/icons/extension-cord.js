// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "extension-cord", label: "Extension cord", group: "Home things", story: "Room for three more", color: "#7C8DB5", accent: "#FF8A3D",
  body: "plastic", size: 0.6,
  glass: { front: ["strip"], back: ["cable"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cable">
    <path class="sh" d="M38 27.2 Q38 29 39.8 29 L42.07 29 Q46.14 29 45.87 24.94 L45.2 14.99 Q44.87 10 39.87 10 L32.5 10 Q30 10 30 7.5 L30 6.8 Q30 5 28.2 5 L27.8 5 Q26 5 26 6.8 L26 9.5 Q26 14 30.5 14 L36.13 14 Q41.13 14 41.46 18.99 L41.73 23.07 Q41.86 25 39.93 25 L39.8 25 Q38 25 38 26.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M38 27.2 Q38 29 39.8 29 L42.07 29 Q46.14 29 45.87 24.94 L45.2 14.99 Q44.87 10 39.87 10 L32.5 10 Q30 10 30 7.5 L30 6.8 Q30 5 28.2 5 L27.8 5 Q26 5 26 6.8 L26 9.5 Q26 14 30.5 14 L36.13 14 Q41.13 14 41.46 18.99 L41.73 23.07 Q41.86 25 39.93 25 L39.8 25 Q38 25 38 26.8 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="strip">
    <path class="sh" d="M8 20 H34 A5 5 0 0 1 39 25 V30 A5 5 0 0 1 34 35 H8 A5 5 0 0 1 3 30 V25 A5 5 0 0 1 8 20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8 20 H34 A5 5 0 0 1 39 25 V30 A5 5 0 0 1 34 35 H8 A5 5 0 0 1 3 30 V25 A5 5 0 0 1 8 20 Z" fill="#7C8DB5"/>
    <path d="M7.4 27.4 A3.6 3.6 0 1 0 14.6 27.4 A3.6 3.6 0 1 0 7.4 27.4 Z" fill="#e2e6ef"/>
    <path d="M17.4 27.4 A3.6 3.6 0 1 0 24.6 27.4 A3.6 3.6 0 1 0 17.4 27.4 Z" fill="#e2e6ef"/>
    <path d="M27.4 27.4 A3.6 3.6 0 1 0 34.6 27.4 A3.6 3.6 0 1 0 27.4 27.4 Z" fill="#e2e6ef"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cable">
    <path class="gap" d="M38 27.2 Q38 29 39.8 29 L42.07 29 Q46.14 29 45.87 24.94 L45.2 14.99 Q44.87 10 39.87 10 L32.5 10 Q30 10 30 7.5 L30 6.8 Q30 5 28.2 5 L27.8 5 Q26 5 26 6.8 L26 9.5 Q26 14 30.5 14 L36.13 14 Q41.13 14 41.46 18.99 L41.73 23.07 Q41.86 25 39.93 25 L39.8 25 Q38 25 38 26.8 Z"/>
    <path d="M38 27.2 Q38 29 39.8 29 L42.07 29 Q46.14 29 45.87 24.94 L45.2 14.99 Q44.87 10 39.87 10 L32.5 10 Q30 10 30 7.5 L30 6.8 Q30 5 28.2 5 L27.8 5 Q26 5 26 6.8 L26 9.5 Q26 14 30.5 14 L36.13 14 Q41.13 14 41.46 18.99 L41.73 23.07 Q41.86 25 39.93 25 L39.8 25 Q38 25 38 26.8 Z"/>
    </g>
    <g data-part="strip">
    <path class="gap" d="M8 20 H34 A5 5 0 0 1 39 25 V30 A5 5 0 0 1 34 35 H8 A5 5 0 0 1 3 30 V25 A5 5 0 0 1 8 20 Z"/>
    <path d="M8 20 H34 A5 5 0 0 1 39 25 V30 A5 5 0 0 1 34 35 H8 A5 5 0 0 1 3 30 V25 A5 5 0 0 1 8 20 Z"/>
    <path class="ko" d="M7.4 27.4 A3.6 3.6 0 1 0 14.6 27.4 A3.6 3.6 0 1 0 7.4 27.4 Z"/>
    <path class="ko" d="M17.4 27.4 A3.6 3.6 0 1 0 24.6 27.4 A3.6 3.6 0 1 0 17.4 27.4 Z"/>
    <path class="ko" d="M27.4 27.4 A3.6 3.6 0 1 0 34.6 27.4 A3.6 3.6 0 1 0 27.4 27.4 Z"/>
    </g>`,
  line: `
    <g data-part="cable">
    <path class="s ac" d="M38 27.2 Q38 29 39.8 29 L42.07 29 Q46.14 29 45.87 24.94 L45.2 14.99 Q44.87 10 39.87 10 L32.5 10 Q30 10 30 7.5 L30 6.8 Q30 5 28.2 5 L27.8 5 Q26 5 26 6.8 L26 9.5 Q26 14 30.5 14 L36.13 14 Q41.13 14 41.46 18.99 L41.73 23.07 Q41.86 25 39.93 25 L39.8 25 Q38 25 38 26.8 Z"/>
    </g>
    <g data-part="strip">
    <path class="s" d="M8 20 H34 A5 5 0 0 1 39 25 V30 A5 5 0 0 1 34 35 H8 A5 5 0 0 1 3 30 V25 A5 5 0 0 1 8 20 Z"/>
    <path class="s lt" d="M7.4 27.4 A3.6 3.6 0 1 0 14.6 27.4 A3.6 3.6 0 1 0 7.4 27.4 Z"/>
    <path class="s lt" d="M17.4 27.4 A3.6 3.6 0 1 0 24.6 27.4 A3.6 3.6 0 1 0 17.4 27.4 Z"/>
    <path class="s lt" d="M27.4 27.4 A3.6 3.6 0 1 0 34.6 27.4 A3.6 3.6 0 1 0 27.4 27.4 Z"/>
    </g>`,
  pen: { 0: "M38 27 L41 27 Q44 27 43.8 24.01 L43.4 17.99 Q43 12 37 12 L31.5 12 Q28 12 28 8.5 L28 5", 1: [17.6, 6.7] },
  parts: { cable: null, strip: null },
  motion: [
    { verb: "press", part: "strip", depth: 2, sfx: "click" },
    { verb: "slide", part: "cable", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
