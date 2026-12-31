// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rosette", label: "Rosette", group: "Plans & scans", story: "First in show", color: "#FF5C93", accent: "#4A90FF",
  body: "cloth", size: 0.2,
  glass: { front: ["bloom"], back: ["tails"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tails">
    <path class="sh" d="M15 27 L9 45 L17 41.4 L22 45.6 L25 29 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M15 27 L9 45 L17 41.4 L22 45.6 L25 29 Z" fill="#4A90FF"/>
    <path class="sh" d="M33 27 L39 45 L31 41.4 L26 45.6 L23 29 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M33 27 L39 45 L31 41.4 L26 45.6 L23 29 Z" fill="#4A90FF"/>
    </g>
    <g data-part="bloom">
    <path class="sh" d="M24 4.14 A4.31 4.31 0 0 1 31.49 6.34 A4.31 4.31 0 0 1 36.61 12.24 A4.31 4.31 0 0 1 37.72 19.97 A4.31 4.31 0 0 1 34.47 27.08 A4.31 4.31 0 0 1 27.9 31.3 A4.31 4.31 0 0 1 20.1 31.3 A4.31 4.31 0 0 1 13.53 27.08 A4.31 4.31 0 0 1 10.28 19.97 A4.31 4.31 0 0 1 11.39 12.24 A4.31 4.31 0 0 1 16.51 6.34 A4.31 4.31 0 0 1 24 4.14 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 4.14 A4.31 4.31 0 0 1 31.49 6.34 A4.31 4.31 0 0 1 36.61 12.24 A4.31 4.31 0 0 1 37.72 19.97 A4.31 4.31 0 0 1 34.47 27.08 A4.31 4.31 0 0 1 27.9 31.3 A4.31 4.31 0 0 1 20.1 31.3 A4.31 4.31 0 0 1 13.53 27.08 A4.31 4.31 0 0 1 10.28 19.97 A4.31 4.31 0 0 1 11.39 12.24 A4.31 4.31 0 0 1 16.51 6.34 A4.31 4.31 0 0 1 24 4.14 Z" fill="#FF5C93"/>
    <path d="M20.6 14 L24.6 11 L24.6 24.6" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tails">
    <path class="gap" d="M15 27 L9 45 L17 41.4 L22 45.6 L25 29 Z"/>
    <path d="M15 27 L9 45 L17 41.4 L22 45.6 L25 29 Z"/>
    <path class="gap" d="M33 27 L39 45 L31 41.4 L26 45.6 L23 29 Z"/>
    <path d="M33 27 L39 45 L31 41.4 L26 45.6 L23 29 Z"/>
    </g>
    <g data-part="bloom">
    <path class="gap" d="M24 4.14 A4.31 4.31 0 0 1 31.49 6.34 A4.31 4.31 0 0 1 36.61 12.24 A4.31 4.31 0 0 1 37.72 19.97 A4.31 4.31 0 0 1 34.47 27.08 A4.31 4.31 0 0 1 27.9 31.3 A4.31 4.31 0 0 1 20.1 31.3 A4.31 4.31 0 0 1 13.53 27.08 A4.31 4.31 0 0 1 10.28 19.97 A4.31 4.31 0 0 1 11.39 12.24 A4.31 4.31 0 0 1 16.51 6.34 A4.31 4.31 0 0 1 24 4.14 Z"/>
    <path d="M24 4.14 A4.31 4.31 0 0 1 31.49 6.34 A4.31 4.31 0 0 1 36.61 12.24 A4.31 4.31 0 0 1 37.72 19.97 A4.31 4.31 0 0 1 34.47 27.08 A4.31 4.31 0 0 1 27.9 31.3 A4.31 4.31 0 0 1 20.1 31.3 A4.31 4.31 0 0 1 13.53 27.08 A4.31 4.31 0 0 1 10.28 19.97 A4.31 4.31 0 0 1 11.39 12.24 A4.31 4.31 0 0 1 16.51 6.34 A4.31 4.31 0 0 1 24 4.14 Z"/>
    <path class="ko" d="M21.82 15.63 Q21.96 15.81 22.15 15.68 L22.15 15.68 Q22.33 15.54 22.33 15.77 L22.33 22.5 Q22.33 24.6 24.43 24.6 L24.77 24.6 Q26.87 24.6 26.87 22.5 L26.87 7.26 Q26.87 6.46 26.23 6.94 L20.92 10.93 Q19.24 12.19 20.5 13.87 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tails">
    <path class="s ac" d="M15 27 L9 45 L17 41.4 L22 45.6 L25 29 Z"/>
    <path class="s ac" d="M33 27 L39 45 L31 41.4 L26 45.6 L23 29 Z"/>
    </g>
    <g data-part="bloom">
    <path class="s" d="M24 4.14 A4.31 4.31 0 0 1 31.49 6.34 A4.31 4.31 0 0 1 36.61 12.24 A4.31 4.31 0 0 1 37.72 19.97 A4.31 4.31 0 0 1 34.47 27.08 A4.31 4.31 0 0 1 27.9 31.3 A4.31 4.31 0 0 1 20.1 31.3 A4.31 4.31 0 0 1 13.53 27.08 A4.31 4.31 0 0 1 10.28 19.97 A4.31 4.31 0 0 1 11.39 12.24 A4.31 4.31 0 0 1 16.51 6.34 A4.31 4.31 0 0 1 24 4.14 Z"/>
    <path d="M20.6 14 L24.6 11 L24.6 24.6"/>
    </g>
    </g>`,
  pen: { 0: [11, 6.2], 1: [11, 6.2] },
  parts: { all: null, tails: "all", bloom: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 6], amp: 8, cycles: 2, tone: "none", sfx: "sparkle" },
  ],
};
