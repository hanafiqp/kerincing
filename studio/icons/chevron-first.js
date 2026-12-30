// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevron-first", label: "Chevron first", group: "Basic arrows", story: "Jumps to the very start", color: "#FFC21F",
  body: "ui", size: 0.8,
  glass: { front: ["chevron"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M7 10 Q7 7 10 7 L12 7 Q15 7 15 10 L15 38 Q15 41 12 41 L10 41 Q7 41 7 38 Z" fill="#14958f" transform="translate(0 1.6)"/>
    <path d="M7 10 Q7 7 10 7 L12 7 Q15 7 15 10 L15 38 Q15 41 12 41 L10 41 Q7 41 7 38 Z" fill="#16C2B0"/>
    </g>
    <g data-part="chevron">
    <path class="sh" d="M35.85 7.63 Q33.71 5.83 31.91 7.97 L19.66 22.47 Q18.37 24 19.66 25.53 L31.91 40.03 Q33.71 42.17 35.85 40.37 L38.15 38.43 Q40.29 36.63 38.48 34.49 L30.92 25.53 Q29.63 24 30.92 22.47 L38.48 13.51 Q40.29 11.37 38.15 9.57 Z" fill="#c19523" transform="translate(0 1.6)"/>
    <path d="M35.85 7.63 Q33.71 5.83 31.91 7.97 L19.66 22.47 Q18.37 24 19.66 25.53 L31.91 40.03 Q33.71 42.17 35.85 40.37 L38.15 38.43 Q40.29 36.63 38.48 34.49 L30.92 25.53 Q29.63 24 30.92 22.47 L38.48 13.51 Q40.29 11.37 38.15 9.57 Z" fill="#FFC21F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M7 10 Q7 7 10 7 L12 7 Q15 7 15 10 L15 38 Q15 41 12 41 L10 41 Q7 41 7 38 Z"/>
    <path d="M7 10 Q7 7 10 7 L12 7 Q15 7 15 10 L15 38 Q15 41 12 41 L10 41 Q7 41 7 38 Z"/>
    </g>
    <g data-part="chevron">
    <path class="gap" d="M35.85 7.63 Q33.71 5.83 31.91 7.97 L19.66 22.47 Q18.37 24 19.66 25.53 L31.91 40.03 Q33.71 42.17 35.85 40.37 L38.15 38.43 Q40.29 36.63 38.48 34.49 L30.92 25.53 Q29.63 24 30.92 22.47 L38.48 13.51 Q40.29 11.37 38.15 9.57 Z"/>
    <path d="M35.85 7.63 Q33.71 5.83 31.91 7.97 L19.66 22.47 Q18.37 24 19.66 25.53 L31.91 40.03 Q33.71 42.17 35.85 40.37 L38.15 38.43 Q40.29 36.63 38.48 34.49 L30.92 25.53 Q29.63 24 30.92 22.47 L38.48 13.51 Q40.29 11.37 38.15 9.57 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M7 10 Q7 7 10 7 L12 7 Q15 7 15 10 L15 38 Q15 41 12 41 L10 41 Q7 41 7 38 Z"/>
    </g>
    <g data-part="chevron">
    <path class="s" d="M35.85 7.63 Q33.71 5.83 31.91 7.97 L19.66 22.47 Q18.37 24 19.66 25.53 L31.91 40.03 Q33.71 42.17 35.85 40.37 L38.15 38.43 Q40.29 36.63 38.48 34.49 L30.92 25.53 Q29.63 24 30.92 22.47 L38.48 13.51 Q40.29 11.37 38.15 9.57 Z"/>
    </g>`,
  pen: { 0: "M11 8.5 V39.5", 1: "M37 8.6 L25.94 21.71 Q24 24 25.94 26.29 L37 39.4" },
  parts: { bar: null, chevron: null },
  motion: [
    { verb: "slide", part: "chevron", by: [-3.4, 0], hold: 60, material: "switch", sfx: "arrive" },
    { verb: "slide", part: "bar", by: [-1.8, 0], hold: 40, sfx: "none", delay: 150 },
  ],
};
