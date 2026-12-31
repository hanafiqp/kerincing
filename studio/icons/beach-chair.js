// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beach-chair", label: "Beach chair", group: "Sights", story: "Feet up", color: "#FFBE2E", accent: "#FF5263",
  body: "cloth", size: 1.4,
  glass: { front: ["bed"], back: ["legs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="legs">
    <path class="sh" d="M13.87 30.47 A2.2 2.2 0 0 1 18.13 31.53 L15.13 43.53 A2.2 2.2 0 0 1 10.87 42.47 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13.87 30.47 A2.2 2.2 0 0 1 18.13 31.53 L15.13 43.53 A2.2 2.2 0 0 1 10.87 42.47 Z" fill="#FF5263"/>
    <path class="sh" d="M31.87 31.53 A2.2 2.2 0 0 1 36.13 30.47 L39.13 42.47 A2.2 2.2 0 0 1 34.87 43.53 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M31.87 31.53 A2.2 2.2 0 0 1 36.13 30.47 L39.13 42.47 A2.2 2.2 0 0 1 34.87 43.53 Z" fill="#FF5263"/>
    </g>
    <g data-part="bed">
    <path class="sh" d="M5.04 8.53 Q2.06 10.17 3.7 13.15 L12.89 29.87 Q14.34 32.5 17.34 32.5 L39.6 32.5 Q43 32.5 43 29.1 L43 26.9 Q43 23.5 39.6 23.5 L22.66 23.5 Q19.66 23.5 18.21 20.87 L11.58 8.81 Q9.94 5.83 6.96 7.47 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5.04 8.53 Q2.06 10.17 3.7 13.15 L12.89 29.87 Q14.34 32.5 17.34 32.5 L39.6 32.5 Q43 32.5 43 29.1 L43 26.9 Q43 23.5 39.6 23.5 L22.66 23.5 Q19.66 23.5 18.21 20.87 L11.58 8.81 Q9.94 5.83 6.96 7.47 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="legs">
    <path class="gap" d="M13.87 30.47 A2.2 2.2 0 0 1 18.13 31.53 L15.13 43.53 A2.2 2.2 0 0 1 10.87 42.47 Z"/>
    <path d="M13.87 30.47 A2.2 2.2 0 0 1 18.13 31.53 L15.13 43.53 A2.2 2.2 0 0 1 10.87 42.47 Z"/>
    <path class="gap" d="M31.87 31.53 A2.2 2.2 0 0 1 36.13 30.47 L39.13 42.47 A2.2 2.2 0 0 1 34.87 43.53 Z"/>
    <path d="M31.87 31.53 A2.2 2.2 0 0 1 36.13 30.47 L39.13 42.47 A2.2 2.2 0 0 1 34.87 43.53 Z"/>
    </g>
    <g data-part="bed">
    <path class="gap" d="M5.04 8.53 Q2.06 10.17 3.7 13.15 L12.89 29.87 Q14.34 32.5 17.34 32.5 L39.6 32.5 Q43 32.5 43 29.1 L43 26.9 Q43 23.5 39.6 23.5 L22.66 23.5 Q19.66 23.5 18.21 20.87 L11.58 8.81 Q9.94 5.83 6.96 7.47 Z"/>
    <path d="M5.04 8.53 Q2.06 10.17 3.7 13.15 L12.89 29.87 Q14.34 32.5 17.34 32.5 L39.6 32.5 Q43 32.5 43 29.1 L43 26.9 Q43 23.5 39.6 23.5 L22.66 23.5 Q19.66 23.5 18.21 20.87 L11.58 8.81 Q9.94 5.83 6.96 7.47 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="legs">
    <path class="s ac" d="M13.87 30.47 A2.2 2.2 0 0 1 18.13 31.53 L15.13 43.53 A2.2 2.2 0 0 1 10.87 42.47 Z"/>
    <path class="s ac" d="M31.87 31.53 A2.2 2.2 0 0 1 36.13 30.47 L39.13 42.47 A2.2 2.2 0 0 1 34.87 43.53 Z"/>
    </g>
    <g data-part="bed">
    <path class="s" d="M5.04 8.53 Q2.06 10.17 3.7 13.15 L12.89 29.87 Q14.34 32.5 17.34 32.5 L39.6 32.5 Q43 32.5 43 29.1 L43 26.9 Q43 23.5 39.6 23.5 L22.66 23.5 Q19.66 23.5 18.21 20.87 L11.58 8.81 Q9.94 5.83 6.96 7.47 Z"/>
    </g>
    </g>`,
  pen: { 0: "M16.17 30.32 L12.83 43.68", 1: "M33.83 30.32 L37.17 43.68", 2: "M6 8 L15.07 24.5 Q17 28 21 28 L43 28" },
  parts: { all: null, legs: "all", bed: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 5, cycles: 2, tone: "none", sfx: "squeak" },
  ],
};
