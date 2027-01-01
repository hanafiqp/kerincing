// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stack-push", label: "Stack push", group: "Data structures", story: "One more on top", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["plates"], back: ["top", "arrow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plates">
    <path class="sh" d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z" fill="#16B8C4"/>
    <path class="sh" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z" fill="#16B8C4"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M8 15.2 H40 A3 3 0 0 1 43 18.2 V20.2 A3 3 0 0 1 40 23.2 H8 A3 3 0 0 1 5 20.2 V18.2 A3 3 0 0 1 8 15.2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 15.2 H40 A3 3 0 0 1 43 18.2 V20.2 A3 3 0 0 1 40 23.2 H8 A3 3 0 0 1 5 20.2 V18.2 A3 3 0 0 1 8 15.2 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M23.8 2.6 Q22 2.6 22 4.4 L22 9.2 Q22 11 23.8 11 L24.2 11 Q26 11 26 9.2 L26 4.4 Q26 2.6 24.2 2.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M23.8 2.6 Q22 2.6 22 4.4 L22 9.2 Q22 11 23.8 11 L24.2 11 Q26 11 26 9.2 L26 4.4 Q26 2.6 24.2 2.6 Z" fill="#7C8DB5"/>
    <path class="sh" d="M27.26 7.18 Q26.19 6.08 25.1 7.15 L24.72 7.52 Q24 8.21 23.28 7.52 L22.9 7.15 Q21.81 6.08 20.74 7.18 L20.27 7.66 Q19.02 8.95 20.31 10.21 L23.28 13.09 Q24 13.79 24.72 13.09 L27.69 10.21 Q28.98 8.95 27.73 7.66 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M27.26 7.18 Q26.19 6.08 25.1 7.15 L24.72 7.52 Q24 8.21 23.28 7.52 L22.9 7.15 Q21.81 6.08 20.74 7.18 L20.27 7.66 Q19.02 8.95 20.31 10.21 L23.28 13.09 Q24 13.79 24.72 13.09 L27.69 10.21 Q28.98 8.95 27.73 7.66 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plates">
    <path class="gap" d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z"/>
    <path d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z"/>
    <path class="gap" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    <path d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M8 15.2 H40 A3 3 0 0 1 43 18.2 V20.2 A3 3 0 0 1 40 23.2 H8 A3 3 0 0 1 5 20.2 V18.2 A3 3 0 0 1 8 15.2 Z"/>
    <path d="M8 15.2 H40 A3 3 0 0 1 43 18.2 V20.2 A3 3 0 0 1 40 23.2 H8 A3 3 0 0 1 5 20.2 V18.2 A3 3 0 0 1 8 15.2 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M23.8 2.6 Q22 2.6 22 4.4 L22 9.2 Q22 11 23.8 11 L24.2 11 Q26 11 26 9.2 L26 4.4 Q26 2.6 24.2 2.6 Z"/>
    <path d="M23.8 2.6 Q22 2.6 22 4.4 L22 9.2 Q22 11 23.8 11 L24.2 11 Q26 11 26 9.2 L26 4.4 Q26 2.6 24.2 2.6 Z"/>
    <path class="gap" d="M27.26 7.18 Q26.19 6.08 25.1 7.15 L24.72 7.52 Q24 8.21 23.28 7.52 L22.9 7.15 Q21.81 6.08 20.74 7.18 L20.27 7.66 Q19.02 8.95 20.31 10.21 L23.28 13.09 Q24 13.79 24.72 13.09 L27.69 10.21 Q28.98 8.95 27.73 7.66 Z"/>
    <path d="M27.26 7.18 Q26.19 6.08 25.1 7.15 L24.72 7.52 Q24 8.21 23.28 7.52 L22.9 7.15 Q21.81 6.08 20.74 7.18 L20.27 7.66 Q19.02 8.95 20.31 10.21 L23.28 13.09 Q24 13.79 24.72 13.09 L27.69 10.21 Q28.98 8.95 27.73 7.66 Z"/>
    </g>`,
  line: `
    <g data-part="plates">
    <path class="s" d="M8 36 H40 A3 3 0 0 1 43 39 V41 A3 3 0 0 1 40 44 H8 A3 3 0 0 1 5 41 V39 A3 3 0 0 1 8 36 Z"/>
    <path class="s" d="M8 25.6 H40 A3 3 0 0 1 43 28.6 V30.6 A3 3 0 0 1 40 33.6 H8 A3 3 0 0 1 5 30.6 V28.6 A3 3 0 0 1 8 25.6 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M8 15.2 H40 A3 3 0 0 1 43 18.2 V20.2 A3 3 0 0 1 40 23.2 H8 A3 3 0 0 1 5 20.2 V18.2 A3 3 0 0 1 8 15.2 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s ac" d="M23.8 2.6 Q22 2.6 22 4.4 L22 9.2 Q22 11 23.8 11 L24.2 11 Q26 11 26 9.2 L26 4.4 Q26 2.6 24.2 2.6 Z"/>
    <path class="s ac" d="M27.26 7.18 Q26.19 6.08 25.1 7.15 L24.72 7.52 Q24 8.21 23.28 7.52 L22.9 7.15 Q21.81 6.08 20.74 7.18 L20.27 7.66 Q19.02 8.95 20.31 10.21 L23.28 13.09 Q24 13.79 24.72 13.09 L27.69 10.21 Q28.98 8.95 27.73 7.66 Z"/>
    </g>`,
  pen: { 0: [45.2, 6.3], 2: [23.6, 6.3], 3: "M24 2.6 L24 11", 4: "M27.59 7.52 L24 11 L20.41 7.52" },
  parts: { plates: null, top: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, 3], hold: 50, sfx: "drop" },
    { verb: "press", part: "top", depth: 1.6, sfx: "none", delay: 120 },
  ],
};
