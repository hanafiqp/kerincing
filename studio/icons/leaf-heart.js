// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "leaf-heart", label: "Leaf heart", group: "Plant & pet actions", story: "Leaf turns, heart beats", color: "#6CC24A", accent: "#FF5C93",
  body: "plant", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="leaf">
    <path d="M13 35 L6.5 41.5" fill="none" stroke="#4C9A2E" stroke-width="2.6" stroke-linecap="round"/>
    <path class="sh" d="M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z" fill="#4C9A2E" transform="translate(0 1.5)"/>
    <path d="M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z" fill="#6CC24A"/>
    <path d="M14.5 33.5 L33 15" fill="none" stroke="#4C9A2E" stroke-width="2" stroke-linecap="round"/>
    <path class="dt" d="M19.5 28.5 L17.5 22.5 M19.5 28.5 L25.5 30.5 M25.5 22.5 L24.5 16 M25.5 22.5 L32 23.5" fill="none" stroke="#4C9A2E" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="M14 30 C13 22 21 12 30 9.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="leaf">
    <path d="M12.01 34.01 L5.51 40.51 A1.4 1.4 0 0 0 7.49 42.49 L13.99 35.99 A1.4 1.4 0 0 0 12.01 34.01 Z"/>
    <path d="M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z"/>
    <path class="ko" d="M15.21 34.21 L33.71 15.71 A1 1 0 0 0 32.29 14.29 L13.79 32.79 A1 1 0 0 0 15.21 34.21 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="leaf">
    <path d="M12.5 35.5 L6.5 41.5"/>
    <path class="s" d="M12 36 C7 24 22 7 42 6 C41 26 24 41 12 36 Z"/>
    <path d="M14.5 33.5 L33 15"/>
    <path class="dt" d="M19.5 28.5 L17.5 22.5 M19.5 28.5 L25.5 30.5 M25.5 22.5 L24.5 16 M25.5 22.5 L32 23.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 1: [50.6, 6.8] },
  parts: { base: null, leaf: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
