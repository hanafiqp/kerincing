// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pentagon", label: "Pentagon", group: "Basic shapes", story: "Turns once", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M19.95 6.74 Q24 3.8 28.05 6.74 L40.5 15.79 Q44.54 18.73 43 23.48 L38.24 38.12 Q36.7 42.87 31.7 42.87 L16.3 42.87 Q11.3 42.87 9.76 38.12 L5 23.48 Q3.46 18.73 7.5 15.79 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M19.95 6.74 Q24 3.8 28.05 6.74 L40.5 15.79 Q44.54 18.73 43 23.48 L38.24 38.12 Q36.7 42.87 31.7 42.87 L16.3 42.87 Q11.3 42.87 9.76 38.12 L5 23.48 Q3.46 18.73 7.5 15.79 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M19.95 6.74 Q24 3.8 28.05 6.74 L40.5 15.79 Q44.54 18.73 43 23.48 L38.24 38.12 Q36.7 42.87 31.7 42.87 L16.3 42.87 Q11.3 42.87 9.76 38.12 L5 23.48 Q3.46 18.73 7.5 15.79 Z"/>
    <path d="M19.95 6.74 Q24 3.8 28.05 6.74 L40.5 15.79 Q44.54 18.73 43 23.48 L38.24 38.12 Q36.7 42.87 31.7 42.87 L16.3 42.87 Q11.3 42.87 9.76 38.12 L5 23.48 Q3.46 18.73 7.5 15.79 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M19.95 6.74 Q24 3.8 28.05 6.74 L40.5 15.79 Q44.54 18.73 43 23.48 L38.24 38.12 Q36.7 42.87 31.7 42.87 L16.3 42.87 Q11.3 42.87 9.76 38.12 L5 23.48 Q3.46 18.73 7.5 15.79 Z"/>
    </g>`,
  pen: { 0: [15.8, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "spin", part: "shape", pivot: [24, 24], turns: 1, duration: 760, sfx: "corners" },
  ],
};
