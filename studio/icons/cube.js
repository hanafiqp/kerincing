// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cube", label: "Cube", group: "Basic shapes", story: "Lid tips up", color: "#FF8F4A",
  body: "wood", size: 1.2,
  glass: { front: ["left"], back: ["right", "top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M5 17 Q5 14.6 7.11 15.75 L21.89 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 21.89 43.85 L7.11 35.75 Q5 34.6 5 32.2 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M5 17 Q5 14.6 7.11 15.75 L21.89 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 21.89 43.85 L7.11 35.75 Q5 34.6 5 32.2 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M43 17 Q43 14.6 40.89 15.75 L26.11 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 26.11 43.85 L40.89 35.75 Q43 34.6 43 32.2 Z" fill="#9d5d40" transform="translate(0 1.6)"/>
    <path d="M43 17 Q43 14.6 40.89 15.75 L26.11 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 26.11 43.85 L40.89 35.75 Q43 34.6 43 32.2 Z" fill="#cf7645"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M21.89 4.55 Q24 3.4 26.11 4.55 L40.89 12.65 Q43 13.8 40.89 14.95 L26.11 23.05 Q24 24.2 21.89 23.05 L7.11 14.95 Q5 13.8 7.11 12.65 Z" fill="#c1927b" transform="translate(0 1.6)"/>
    <path d="M21.89 4.55 Q24 3.4 26.11 4.55 L40.89 12.65 Q43 13.8 40.89 14.95 L26.11 23.05 Q24 24.2 21.89 23.05 L7.11 14.95 Q5 13.8 7.11 12.65 Z" fill="#ffbe96"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M5 17 Q5 14.6 7.11 15.75 L21.89 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 21.89 43.85 L7.11 35.75 Q5 34.6 5 32.2 Z"/>
    <path d="M5 17 Q5 14.6 7.11 15.75 L21.89 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 21.89 43.85 L7.11 35.75 Q5 34.6 5 32.2 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M43 17 Q43 14.6 40.89 15.75 L26.11 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 26.11 43.85 L40.89 35.75 Q43 34.6 43 32.2 Z"/>
    <path d="M43 17 Q43 14.6 40.89 15.75 L26.11 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 26.11 43.85 L40.89 35.75 Q43 34.6 43 32.2 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M21.89 4.55 Q24 3.4 26.11 4.55 L40.89 12.65 Q43 13.8 40.89 14.95 L26.11 23.05 Q24 24.2 21.89 23.05 L7.11 14.95 Q5 13.8 7.11 12.65 Z"/>
    <path d="M21.89 4.55 Q24 3.4 26.11 4.55 L40.89 12.65 Q43 13.8 40.89 14.95 L26.11 23.05 Q24 24.2 21.89 23.05 L7.11 14.95 Q5 13.8 7.11 12.65 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M5 17 Q5 14.6 7.11 15.75 L21.89 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 21.89 43.85 L7.11 35.75 Q5 34.6 5 32.2 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M43 17 Q43 14.6 40.89 15.75 L26.11 23.85 Q24 25 24 27.4 L24 42.6 Q24 45 26.11 43.85 L40.89 35.75 Q43 34.6 43 32.2 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M21.89 4.55 Q24 3.4 26.11 4.55 L40.89 12.65 Q43 13.8 40.89 14.95 L26.11 23.05 Q24 24.2 21.89 23.05 L7.11 14.95 Q5 13.8 7.11 12.65 Z"/>
    </g>`,
  pen: { 0: [68, 6.2], 2: [10.4, 6.2] },
  parts: { left: null, right: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "hard", sfx: "corners" },
  ],
};
