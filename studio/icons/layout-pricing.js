// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-pricing", label: "Layout pricing", group: "Page layouts", story: "The middle plan stands out", color: "#2FC274", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#2FC274"/>
    <path d="M10.4 13.4 H13.6 A2 2 0 0 1 15.6 15.4 V32.4 A2 2 0 0 1 13.6 34.4 H10.4 A2 2 0 0 1 8.4 32.4 V15.4 A2 2 0 0 1 10.4 13.4 Z" fill="#d1f2e0"/>
    <path d="M34.4 13.4 H37.6 A2 2 0 0 1 39.6 15.4 V32.4 A2 2 0 0 1 37.6 34.4 H34.4 A2 2 0 0 1 32.4 32.4 V15.4 A2 2 0 0 1 34.4 13.4 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M20.6 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V36.6 A2 2 0 0 1 27.4 38.6 H20.6 A2 2 0 0 1 18.6 36.6 V11.4 A2 2 0 0 1 20.6 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M20.6 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V36.6 A2 2 0 0 1 27.4 38.6 H20.6 A2 2 0 0 1 18.6 36.6 V11.4 A2 2 0 0 1 20.6 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 13.4 H13.6 A2 2 0 0 1 15.6 15.4 V32.4 A2 2 0 0 1 13.6 34.4 H10.4 A2 2 0 0 1 8.4 32.4 V15.4 A2 2 0 0 1 10.4 13.4 Z"/>
    <path class="ko" d="M34.4 13.4 H37.6 A2 2 0 0 1 39.6 15.4 V32.4 A2 2 0 0 1 37.6 34.4 H34.4 A2 2 0 0 1 32.4 32.4 V15.4 A2 2 0 0 1 34.4 13.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M20.6 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V36.6 A2 2 0 0 1 27.4 38.6 H20.6 A2 2 0 0 1 18.6 36.6 V11.4 A2 2 0 0 1 20.6 9.4 Z"/>
    <path d="M20.6 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V36.6 A2 2 0 0 1 27.4 38.6 H20.6 A2 2 0 0 1 18.6 36.6 V11.4 A2 2 0 0 1 20.6 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 13.4 H13.6 A2 2 0 0 1 15.6 15.4 V32.4 A2 2 0 0 1 13.6 34.4 H10.4 A2 2 0 0 1 8.4 32.4 V15.4 A2 2 0 0 1 10.4 13.4 Z"/>
    <path class="s lt" d="M34.4 13.4 H37.6 A2 2 0 0 1 39.6 15.4 V32.4 A2 2 0 0 1 37.6 34.4 H34.4 A2 2 0 0 1 32.4 32.4 V15.4 A2 2 0 0 1 34.4 13.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M20.6 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V36.6 A2 2 0 0 1 27.4 38.6 H20.6 A2 2 0 0 1 18.6 36.6 V11.4 A2 2 0 0 1 20.6 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M12 14.7 L12 33.1", 2: "M36 14.7 L36 33.1" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, -2], hold: 50, sfx: "count" },
  ],
};
