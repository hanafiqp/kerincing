// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-video", label: "Layout video", group: "Page layouts", story: "Film on top, words below", color: "#FF6B5E", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF6B5E"/>
    <path d="M10 30.4 H38 A1.6 1.6 0 0 1 39.6 32 V32.2 A1.6 1.6 0 0 1 38 33.8 H10 A1.6 1.6 0 0 1 8.4 32.2 V32 A1.6 1.6 0 0 1 10 30.4 Z" fill="#ffdedc"/>
    <path d="M9.8 36 H27 A1.4 1.4 0 0 1 28.4 37.4 V37.6 A1.4 1.4 0 0 1 27 39 H9.8 A1.4 1.4 0 0 1 8.4 37.6 V37.4 A1.4 1.4 0 0 1 9.8 36 Z" fill="#ffdedc"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M19 13.4 Q19 11.4 20.75 12.36 L29.25 17.04 Q31 18 29.25 18.96 L20.75 23.64 Q19 24.6 19 22.6 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M19 13.4 Q19 11.4 20.75 12.36 L29.25 17.04 Q31 18 29.25 18.96 L20.75 23.64 Q19 24.6 19 22.6 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10 30.4 H38 A1.6 1.6 0 0 1 39.6 32 V32.2 A1.6 1.6 0 0 1 38 33.8 H10 A1.6 1.6 0 0 1 8.4 32.2 V32 A1.6 1.6 0 0 1 10 30.4 Z"/>
    <path class="ko" d="M9.8 36 H27 A1.4 1.4 0 0 1 28.4 37.4 V37.6 A1.4 1.4 0 0 1 27 39 H9.8 A1.4 1.4 0 0 1 8.4 37.6 V37.4 A1.4 1.4 0 0 1 9.8 36 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M19 13.4 Q19 11.4 20.75 12.36 L29.25 17.04 Q31 18 29.25 18.96 L20.75 23.64 Q19 24.6 19 22.6 Z"/>
    <path d="M19 13.4 Q19 11.4 20.75 12.36 L29.25 17.04 Q31 18 29.25 18.96 L20.75 23.64 Q19 24.6 19 22.6 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10 30.4 H38 A1.6 1.6 0 0 1 39.6 32 V32.2 A1.6 1.6 0 0 1 38 33.8 H10 A1.6 1.6 0 0 1 8.4 32.2 V32 A1.6 1.6 0 0 1 10 30.4 Z"/>
    <path class="s lt" d="M9.8 36 H27 A1.4 1.4 0 0 1 28.4 37.4 V37.6 A1.4 1.4 0 0 1 27 39 H9.8 A1.4 1.4 0 0 1 8.4 37.6 V37.4 A1.4 1.4 0 0 1 9.8 36 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M19 13.4 Q19 11.4 20.75 12.36 L29.25 17.04 Q31 18 29.25 18.96 L20.75 23.64 Q19 24.6 19 22.6 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M9.7 32.1 L38.3 32.1", 2: "M9.7 37.5 L27.1 37.5" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.18, sfx: "play" },
  ],
};
