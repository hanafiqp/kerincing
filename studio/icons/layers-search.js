// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layers-search", label: "Layers search", group: "Lists & layers", story: "Sheets lift, lens looks round", color: "#10B981", accent: "#46C8FF", accent2: "#7FE0B8",
  body: "paper", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z" fill="#D9D2BF" transform="translate(0 1.6)"/>
    <path d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z" fill="#FFF8E8"/>
    <g data-part="middle">
    <path class="sh" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z" fill="#4FBF92" transform="translate(0 1.6)"/>
    <path d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z" fill="#7FE0B8"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z" fill="#0A8A60" transform="translate(0 1.6)"/>
    <path d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z" fill="#10B981"/>
    <path class="hl" d="M14 13 L22 9" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    </g>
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
    <path d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z"/>
    <g data-part="middle">
    <path class="gap" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    <path d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    <path d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    </g>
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
    <path class="s lt" d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z"/>
    <g data-part="middle">
    <path class="s a2" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [46.4, 6.2], 2: [12.2, 6.2], 3: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, middle: "base", top: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "swoosh", part: "top" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
