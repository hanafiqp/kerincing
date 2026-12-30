// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coconut-drink", label: "Coconut drink", group: "Drinks", story: "Straw wobbles", color: "#8A5636", accent: "#FF5C93",
  body: "food", size: 0.8,
  glass: { front: ["shell"], back: ["straw"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="straw">
    <path class="sh" d="M27.19 20.05 Q29.12 20.6 29.66 18.68 L32.22 9.75 Q32.77 7.83 34.71 7.34 L37.59 6.62 Q39.53 6.13 39.05 4.19 L38.95 3.81 Q38.47 1.87 36.53 2.35 L31.17 3.69 Q29.23 4.17 28.68 6.1 L25.43 17.47 Q24.88 19.4 26.81 19.95 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M27.19 20.05 Q29.12 20.6 29.66 18.68 L32.22 9.75 Q32.77 7.83 34.71 7.34 L37.59 6.62 Q39.53 6.13 39.05 4.19 L38.95 3.81 Q38.47 1.87 36.53 2.35 L31.17 3.69 Q29.23 4.17 28.68 6.1 L25.43 17.47 Q24.88 19.4 26.81 19.95 Z" fill="#FF5C93"/>
    </g>
    <g data-part="shell">
    <path class="sh" d="M4 19 H44 C44 34 36 44 24 44 C12 44 4 34 4 19 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M4 19 H44 C44 34 36 44 24 44 C12 44 4 34 4 19 Z" fill="#8A5636"/>
    <path d="M7 19 H41 C40.4 24 34 26.4 24 26.4 C14 26.4 7.6 24 7 19 Z" fill="#e5dad3"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="straw">
    <path class="gap" d="M27.19 20.05 Q29.12 20.6 29.66 18.68 L32.22 9.75 Q32.77 7.83 34.71 7.34 L37.59 6.62 Q39.53 6.13 39.05 4.19 L38.95 3.81 Q38.47 1.87 36.53 2.35 L31.17 3.69 Q29.23 4.17 28.68 6.1 L25.43 17.47 Q24.88 19.4 26.81 19.95 Z"/>
    <path d="M27.19 20.05 Q29.12 20.6 29.66 18.68 L32.22 9.75 Q32.77 7.83 34.71 7.34 L37.59 6.62 Q39.53 6.13 39.05 4.19 L38.95 3.81 Q38.47 1.87 36.53 2.35 L31.17 3.69 Q29.23 4.17 28.68 6.1 L25.43 17.47 Q24.88 19.4 26.81 19.95 Z"/>
    </g>
    <g data-part="shell">
    <path class="gap" d="M4 19 H44 C44 34 36 44 24 44 C12 44 4 34 4 19 Z"/>
    <path d="M4 19 H44 C44 34 36 44 24 44 C12 44 4 34 4 19 Z"/>
    <path class="ko" d="M7 19 H41 C40.4 24 34 26.4 24 26.4 C14 26.4 7.6 24 7 19 Z"/>
    </g>`,
  line: `
    <g data-part="straw">
    <path class="s ac" d="M27.19 20.05 Q29.12 20.6 29.66 18.68 L32.22 9.75 Q32.77 7.83 34.71 7.34 L37.59 6.62 Q39.53 6.13 39.05 4.19 L38.95 3.81 Q38.47 1.87 36.53 2.35 L31.17 3.69 Q29.23 4.17 28.68 6.1 L25.43 17.47 Q24.88 19.4 26.81 19.95 Z"/>
    </g>
    <g data-part="shell">
    <path class="s" d="M4 19 H44 C44 34 36 44 24 44 C12 44 4 34 4 19 Z"/>
    <path class="s lt" d="M7 19 H41 C40.4 24 34 26.4 24 26.4 C14 26.4 7.6 24 7 19 Z"/>
    </g>`,
  pen: { 0: "M27 20 L30.18 8.88 Q31 6 33.91 5.27 L39 4", 1: [41.6, 7.4], 2: "M39.87 21.66 L31.94 22.18 Q24 22.7 16.06 22.18 L8.13 21.66" },
  parts: { straw: null, shell: null },
  motion: [
    { verb: "ring", part: "straw", pivot: [27, 20], amp: 10, cycles: 2, tone: "none", sfx: "slurp" },
  ],
};
