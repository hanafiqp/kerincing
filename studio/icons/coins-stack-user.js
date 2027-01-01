// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coins-stack-user", label: "Coins stack user", group: "Money states", story: "Coins stack, face nods", color: "#FFBE2E", accent: "#20C997", accent2: "#FF8A3D",
  body: "metal", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="left">
    <path class="sh" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z" fill="#FF8A3D"/>
    <path class="sh" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z" fill="#FFBE2E"/>
    <path class="sh" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z" fill="#FFBE2E"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="left">
    <path class="gap" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path class="gap" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    <path d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path class="gap" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path class="gap" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path class="gap" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
    <path d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="left">
    <path class="s a2" d="M7 34 H20 A3 3 0 0 1 23 37 V39.6 A3 3 0 0 1 20 42.6 H7 A3 3 0 0 1 4 39.6 V37 A3 3 0 0 1 7 34 Z"/>
    <path class="s a2" d="M7 24.6 H20 A3 3 0 0 1 23 27.6 V30.2 A3 3 0 0 1 20 33.2 H7 A3 3 0 0 1 4 30.2 V27.6 A3 3 0 0 1 7 24.6 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M28 34 H41 A3 3 0 0 1 44 37 V39.6 A3 3 0 0 1 41 42.6 H28 A3 3 0 0 1 25 39.6 V37 A3 3 0 0 1 28 34 Z"/>
    <path class="s" d="M28 24.6 H41 A3 3 0 0 1 44 27.6 V30.2 A3 3 0 0 1 41 33.2 H28 A3 3 0 0 1 25 30.2 V27.6 A3 3 0 0 1 28 24.6 Z"/>
    <path class="s" d="M28 15.2 H41 A3 3 0 0 1 44 18.2 V20.8 A3 3 0 0 1 41 23.8 H28 A3 3 0 0 1 25 20.8 V18.2 A3 3 0 0 1 28 15.2 Z"/>
    <path class="s" d="M28 5.8 H41 A3 3 0 0 1 44 8.8 V11.4 A3 3 0 0 1 41 14.4 H28 A3 3 0 0 1 25 11.4 V8.8 A3 3 0 0 1 28 5.8 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [27.2, 6.2], 1: [5, 6.2] },
  parts: { base: null, left: "base", right: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "coin", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
