// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "molecule", label: "Molecule", group: "Science", story: "Atoms jiggle on their bonds", color: "#2FC274", accent: "#8FA0BF",
  body: "rubber", size: 0.4,
  glass: { front: ["atoms"], back: ["bonds"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bonds">
    <path class="sh" d="M25.39 22.57 A2 2 0 0 1 22.61 25.43 L8.21 11.43 A2 2 0 0 1 10.99 8.57 Z" fill="#6e7c9a" transform="translate(0 1.6)"/>
    <path d="M25.39 22.57 A2 2 0 0 1 22.61 25.43 L8.21 11.43 A2 2 0 0 1 10.99 8.57 Z" fill="#8FA0BF"/>
    <path class="sh" d="M25.06 25.7 A2 2 0 0 1 22.94 22.3 L38.94 12.3 A2 2 0 0 1 41.06 15.7 Z" fill="#6e7c9a" transform="translate(0 1.6)"/>
    <path d="M25.06 25.7 A2 2 0 0 1 22.94 22.3 L38.94 12.3 A2 2 0 0 1 41.06 15.7 Z" fill="#8FA0BF"/>
    <path class="sh" d="M22.03 23.65 A2 2 0 0 1 25.97 24.35 L22.97 41.35 A2 2 0 0 1 19.03 40.65 Z" fill="#6e7c9a" transform="translate(0 1.6)"/>
    <path d="M22.03 23.65 A2 2 0 0 1 25.97 24.35 L22.97 41.35 A2 2 0 0 1 19.03 40.65 Z" fill="#8FA0BF"/>
    </g>
    <g data-part="atoms">
    <path class="sh" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z" fill="#2FC274"/>
    <path class="sh" d="M3.8 10 A5.8 5.8 0 1 0 15.4 10 A5.8 5.8 0 1 0 3.8 10 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M3.8 10 A5.8 5.8 0 1 0 15.4 10 A5.8 5.8 0 1 0 3.8 10 Z" fill="#2FC274"/>
    <path class="sh" d="M33 13.6 A6.6 6.6 0 1 0 46.2 13.6 A6.6 6.6 0 1 0 33 13.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M33 13.6 A6.6 6.6 0 1 0 46.2 13.6 A6.6 6.6 0 1 0 33 13.6 Z" fill="#2FC274"/>
    <path class="sh" d="M15.6 39.8 A5.4 5.4 0 1 0 26.4 39.8 A5.4 5.4 0 1 0 15.6 39.8 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15.6 39.8 A5.4 5.4 0 1 0 26.4 39.8 A5.4 5.4 0 1 0 15.6 39.8 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bonds">
    <path class="gap" d="M25.39 22.57 A2 2 0 0 1 22.61 25.43 L8.21 11.43 A2 2 0 0 1 10.99 8.57 Z"/>
    <path d="M25.39 22.57 A2 2 0 0 1 22.61 25.43 L8.21 11.43 A2 2 0 0 1 10.99 8.57 Z"/>
    <path class="gap" d="M25.06 25.7 A2 2 0 0 1 22.94 22.3 L38.94 12.3 A2 2 0 0 1 41.06 15.7 Z"/>
    <path d="M25.06 25.7 A2 2 0 0 1 22.94 22.3 L38.94 12.3 A2 2 0 0 1 41.06 15.7 Z"/>
    <path class="gap" d="M22.03 23.65 A2 2 0 0 1 25.97 24.35 L22.97 41.35 A2 2 0 0 1 19.03 40.65 Z"/>
    <path d="M22.03 23.65 A2 2 0 0 1 25.97 24.35 L22.97 41.35 A2 2 0 0 1 19.03 40.65 Z"/>
    </g>
    <g data-part="atoms">
    <path class="gap" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    <path d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    <path class="gap" d="M3.8 10 A5.8 5.8 0 1 0 15.4 10 A5.8 5.8 0 1 0 3.8 10 Z"/>
    <path d="M3.8 10 A5.8 5.8 0 1 0 15.4 10 A5.8 5.8 0 1 0 3.8 10 Z"/>
    <path class="gap" d="M33 13.6 A6.6 6.6 0 1 0 46.2 13.6 A6.6 6.6 0 1 0 33 13.6 Z"/>
    <path d="M33 13.6 A6.6 6.6 0 1 0 46.2 13.6 A6.6 6.6 0 1 0 33 13.6 Z"/>
    <path class="gap" d="M15.6 39.8 A5.4 5.4 0 1 0 26.4 39.8 A5.4 5.4 0 1 0 15.6 39.8 Z"/>
    <path d="M15.6 39.8 A5.4 5.4 0 1 0 26.4 39.8 A5.4 5.4 0 1 0 15.6 39.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bonds">
    <path class="s ac" d="M25.39 22.57 A2 2 0 0 1 22.61 25.43 L8.21 11.43 A2 2 0 0 1 10.99 8.57 Z"/>
    <path class="s ac" d="M25.06 25.7 A2 2 0 0 1 22.94 22.3 L38.94 12.3 A2 2 0 0 1 41.06 15.7 Z"/>
    <path class="s ac" d="M22.03 23.65 A2 2 0 0 1 25.97 24.35 L22.97 41.35 A2 2 0 0 1 19.03 40.65 Z"/>
    </g>
    <g data-part="atoms">
    <path class="s" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    <path class="s" d="M3.8 10 A5.8 5.8 0 1 0 15.4 10 A5.8 5.8 0 1 0 3.8 10 Z"/>
    <path class="s" d="M33 13.6 A6.6 6.6 0 1 0 46.2 13.6 A6.6 6.6 0 1 0 33 13.6 Z"/>
    <path class="s" d="M15.6 39.8 A5.4 5.4 0 1 0 26.4 39.8 A5.4 5.4 0 1 0 15.6 39.8 Z"/>
    </g>
    </g>`,
  pen: { 0: "M24.36 24.35 L9.24 9.65", 1: "M23.58 24.26 L40.42 13.74", 2: "M24.09 23.51 L20.91 41.49", 3: [20.6, 5.6], 5: [21.8, 5.6] },
  parts: { all: null, bonds: "all", atoms: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "bubble" },
  ],
};
