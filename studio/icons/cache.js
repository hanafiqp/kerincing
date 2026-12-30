// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cache", label: "Cache", group: "Developer", story: "Served from memory", color: "#FFBE2E", accent: "#FF8A3D",
  body: "metal", size: 0.6,
  glass: { front: ["disks"], back: ["bolt"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bolt">
    <path class="sh" d="M29 3 L16 24 H23.4 L20 40 L36 17.4 H27.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29 3 L16 24 H23.4 L20 40 L36 17.4 H27.4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="disks">
    <path class="sh" d="M4 30 C4 27 13 25 24 25 C35 25 44 27 44 30 V38 C44 42 35 44.4 24 44.4 C13 44.4 4 42 4 38 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M4 30 C4 27 13 25 24 25 C35 25 44 27 44 30 V38 C44 42 35 44.4 24 44.4 C13 44.4 4 42 4 38 Z" fill="#FFBE2E"/>
    <path d="M35.66 36.66 L32.95 38.1 L30.06 39.15 L27.06 39.79 L24 40 L20.94 39.79 L17.94 39.15 L15.05 38.1 L12.34 36.66" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bolt">
    <path class="gap" d="M29 3 L16 24 H23.4 L20 40 L36 17.4 H27.4 Z"/>
    <path d="M29 3 L16 24 H23.4 L20 40 L36 17.4 H27.4 Z"/>
    </g>
    <g data-part="disks">
    <path class="gap" d="M4 30 C4 27 13 25 24 25 C35 25 44 27 44 30 V38 C44 42 35 44.4 24 44.4 C13 44.4 4 42 4 38 Z"/>
    <path d="M4 30 C4 27 13 25 24 25 C35 25 44 27 44 30 V38 C44 42 35 44.4 24 44.4 C13 44.4 4 42 4 38 Z"/>
    <path class="ko" d="M35.59 36.53 Q34.9 35.23 33.59 35.92 L32.99 36.24 Q32.29 36.61 31.54 36.89 L30.37 37.31 Q29.62 37.59 28.83 37.75 L27.62 38.01 Q26.84 38.18 26.04 38.23 L24.8 38.32 Q24 38.38 23.2 38.32 L21.96 38.23 Q21.16 38.18 20.38 38.01 L19.17 37.75 Q18.38 37.59 17.63 37.31 L16.46 36.89 Q15.71 36.61 15.01 36.24 L14.41 35.92 Q13.1 35.23 12.41 36.53 L12.29 36.76 Q11.58 38.09 12.91 38.79 L13.68 39.21 Q14.39 39.58 15.14 39.86 L16.74 40.44 Q17.49 40.71 18.27 40.88 L19.93 41.23 Q20.71 41.39 21.51 41.45 L23.2 41.57 Q24 41.62 24.8 41.57 L26.49 41.45 Q27.29 41.39 28.07 41.23 L29.73 40.88 Q30.51 40.71 31.26 40.44 L32.86 39.86 Q33.61 39.58 34.32 39.21 L35.09 38.79 Q36.42 38.09 35.71 36.76 Z"/>
    </g>`,
  line: `
    <g data-part="bolt">
    <path class="s ac" d="M29 3 L16 24 H23.4 L20 40 L36 17.4 H27.4 Z"/>
    </g>
    <g data-part="disks">
    <path class="s" d="M4 30 C4 27 13 25 24 25 C35 25 44 27 44 30 V38 C44 42 35 44.4 24 44.4 C13 44.4 4 42 4 38 Z"/>
    <path d="M35.66 36.66 L32.95 38.1 L30.06 39.15 L27.06 39.79 L24 40 L20.94 39.79 L17.94 39.15 L15.05 38.1 L12.34 36.66"/>
    </g>`,
  pen: { 0: [90.2, 7], 1: [36.8, 7.2] },
  parts: { bolt: null, disks: null },
  motion: [
    { verb: "pop", part: "bolt", scale: 1.16, sfx: "snip" },
  ],
};
