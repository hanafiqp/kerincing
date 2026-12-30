// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-heart", label: "Map pin heart", group: "Basic places & time", story: "Pin hops, heart beats", color: "#F04A50", accent: "#FFC83D", accent2: "#FFB547",
  body: "plastic", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z" fill="#FFB547"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#C02E36" transform="translate(0 1.4)"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#F04A50"/>
    <circle cx="24" cy="18" r="5" fill="#FFE3E3"/>
    <path class="hl" d="M16.5 17 A7.5 7.5 0 0 1 21 10.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M36 41.2 C31.58 38.08 26.9 34.44 26.9 30.28 C26.9 24.82 33.66 23.78 36 28.72 C38.34 23.78 45.1 24.82 45.1 30.28 C45.1 34.44 40.42 38.08 36 41.2 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M36 41.2 C31.58 38.08 26.9 34.44 26.9 30.28 C26.9 24.82 33.66 23.78 36 28.72 C38.34 23.78 45.1 24.82 45.1 30.28 C45.1 34.44 40.42 38.08 36 41.2 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="ko" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M36 41.2 C31.58 38.08 26.9 34.44 26.9 30.28 C26.9 24.82 33.66 23.78 36 28.72 C38.34 23.78 45.1 24.82 45.1 30.28 C45.1 34.44 40.42 38.08 36 41.2 Z"/>
    <path d="M36 41.2 C31.58 38.08 26.9 34.44 26.9 30.28 C26.9 24.82 33.66 23.78 36 28.72 C38.34 23.78 45.1 24.82 45.1 30.28 C45.1 34.44 40.42 38.08 36 41.2 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="spot">
    <path class="s a2" d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="s" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="s lt" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M36 41.2 C31.58 38.08 26.9 34.44 26.9 30.28 C26.9 24.82 33.66 23.78 36 28.72 C38.34 23.78 45.1 24.82 45.1 30.28 C45.1 34.44 40.42 38.08 36 41.2 Z"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "touch", part: "pin" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
