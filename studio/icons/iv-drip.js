// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "iv-drip", label: "Iv drip", group: "Medicine", story: "One drop at a time", color: "#4A90FF", accent: "#7C8DB5",
  body: "plastic", size: 0.6,
  glass: { front: ["bag"], back: ["pole", "tube"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M35.8 6 A2.2 2.2 0 0 1 40.2 6 L40.2 43.6 A2.2 2.2 0 0 1 35.8 43.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M35.8 6 A2.2 2.2 0 0 1 40.2 6 L40.2 43.6 A2.2 2.2 0 0 1 35.8 43.6 Z" fill="#7C8DB5"/>
    <path class="sh" d="M20 7.2 A2.2 2.2 0 0 1 20 2.8 L38 2.8 A2.2 2.2 0 0 1 38 7.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M20 7.2 A2.2 2.2 0 0 1 20 2.8 L38 2.8 A2.2 2.2 0 0 1 38 7.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="bag">
    <path class="sh" d="M10 9 H28 A2.4 2.4 0 0 1 30.4 11.4 V24 L23 32 H15 L7.6 24 V11.4 A2.4 2.4 0 0 1 10 9 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10 9 H28 A2.4 2.4 0 0 1 30.4 11.4 V24 L23 32 H15 L7.6 24 V11.4 A2.4 2.4 0 0 1 10 9 Z" fill="#4A90FF"/>
    <path d="M7.6 18 H30.4 V24 L23 32 H15 L7.6 24 Z" fill="#d7e7ff"/>
    </g>
    <g data-part="tube">
    <path class="sh" d="M18.9 32 Q17.1 32 17.1 33.8 L17.1 38.52 Q17.1 41.52 20.03 42.17 L25.83 43.46 Q27.59 43.85 27.98 42.1 L28.02 41.9 Q28.41 40.15 26.66 39.75 L23.83 39.13 Q20.9 38.48 20.9 35.48 L20.9 33.8 Q20.9 32 19.1 32 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M18.9 32 Q17.1 32 17.1 33.8 L17.1 38.52 Q17.1 41.52 20.03 42.17 L25.83 43.46 Q27.59 43.85 27.98 42.1 L28.02 41.9 Q28.41 40.15 26.66 39.75 L23.83 39.13 Q20.9 38.48 20.9 35.48 L20.9 33.8 Q20.9 32 19.1 32 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M35.8 6 A2.2 2.2 0 0 1 40.2 6 L40.2 43.6 A2.2 2.2 0 0 1 35.8 43.6 Z"/>
    <path d="M35.8 6 A2.2 2.2 0 0 1 40.2 6 L40.2 43.6 A2.2 2.2 0 0 1 35.8 43.6 Z"/>
    <path class="gap" d="M20 7.2 A2.2 2.2 0 0 1 20 2.8 L38 2.8 A2.2 2.2 0 0 1 38 7.2 Z"/>
    <path d="M20 7.2 A2.2 2.2 0 0 1 20 2.8 L38 2.8 A2.2 2.2 0 0 1 38 7.2 Z"/>
    </g>
    <g data-part="bag">
    <path class="gap" d="M10 9 H28 A2.4 2.4 0 0 1 30.4 11.4 V24 L23 32 H15 L7.6 24 V11.4 A2.4 2.4 0 0 1 10 9 Z"/>
    <path d="M10 9 H28 A2.4 2.4 0 0 1 30.4 11.4 V24 L23 32 H15 L7.6 24 V11.4 A2.4 2.4 0 0 1 10 9 Z"/>
    <path class="ko" d="M7.6 18 H30.4 V24 L23 32 H15 L7.6 24 Z"/>
    </g>
    <g data-part="tube">
    <path class="gap" d="M18.9 32 Q17.1 32 17.1 33.8 L17.1 38.52 Q17.1 41.52 20.03 42.17 L25.83 43.46 Q27.59 43.85 27.98 42.1 L28.02 41.9 Q28.41 40.15 26.66 39.75 L23.83 39.13 Q20.9 38.48 20.9 35.48 L20.9 33.8 Q20.9 32 19.1 32 Z"/>
    <path d="M18.9 32 Q17.1 32 17.1 33.8 L17.1 38.52 Q17.1 41.52 20.03 42.17 L25.83 43.46 Q27.59 43.85 27.98 42.1 L28.02 41.9 Q28.41 40.15 26.66 39.75 L23.83 39.13 Q20.9 38.48 20.9 35.48 L20.9 33.8 Q20.9 32 19.1 32 Z"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M35.8 6 A2.2 2.2 0 0 1 40.2 6 L40.2 43.6 A2.2 2.2 0 0 1 35.8 43.6 Z"/>
    <path class="s ac" d="M20 7.2 A2.2 2.2 0 0 1 20 2.8 L38 2.8 A2.2 2.2 0 0 1 38 7.2 Z"/>
    </g>
    <g data-part="bag">
    <path class="s" d="M10 9 H28 A2.4 2.4 0 0 1 30.4 11.4 V24 L23 32 H15 L7.6 24 V11.4 A2.4 2.4 0 0 1 10 9 Z"/>
    <path class="s lt" d="M7.6 18 H30.4 V24 L23 32 H15 L7.6 24 Z"/>
    </g>
    <g data-part="tube">
    <path class="s ac" d="M18.9 32 Q17.1 32 17.1 33.8 L17.1 38.52 Q17.1 41.52 20.03 42.17 L25.83 43.46 Q27.59 43.85 27.98 42.1 L28.02 41.9 Q28.41 40.15 26.66 39.75 L23.83 39.13 Q20.9 38.48 20.9 35.48 L20.9 33.8 Q20.9 32 19.1 32 Z"/>
    </g>`,
  pen: { 0: "M38 5.3 L38 44.3", 1: "M19.3 5 L38.7 5", 2: [9.8, 6.2], 4: "M19 32 L19 36 Q19 40 22.9 40.87 L28 42" },
  parts: { pole: null, bag: null, tube: null },
  motion: [
    { verb: "slide", part: "bag", by: [0, 2.4], hold: 50, sfx: "drop" },
  ],
};
