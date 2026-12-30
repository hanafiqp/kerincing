// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-gantt", label: "Chart gantt", group: "Charts", story: "Tasks slide into place", color: "#8B5CF6", accent: "#FFBE2E",
  body: "ui", size: 0.7,
  glass: { front: ["a"], back: ["b", "c"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M7.4 5 H23.6 A3.4 3.4 0 0 1 27 8.4 V10 A3.4 3.4 0 0 1 23.6 13.4 H7.4 A3.4 3.4 0 0 1 4 10 V8.4 A3.4 3.4 0 0 1 7.4 5 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M7.4 5 H23.6 A3.4 3.4 0 0 1 27 8.4 V10 A3.4 3.4 0 0 1 23.6 13.4 H7.4 A3.4 3.4 0 0 1 4 10 V8.4 A3.4 3.4 0 0 1 7.4 5 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M17.4 19.8 H31.6 A3.4 3.4 0 0 1 35 23.2 V24.8 A3.4 3.4 0 0 1 31.6 28.2 H17.4 A3.4 3.4 0 0 1 14 24.8 V23.2 A3.4 3.4 0 0 1 17.4 19.8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17.4 19.8 H31.6 A3.4 3.4 0 0 1 35 23.2 V24.8 A3.4 3.4 0 0 1 31.6 28.2 H17.4 A3.4 3.4 0 0 1 14 24.8 V23.2 A3.4 3.4 0 0 1 17.4 19.8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M27.4 34.6 H40.6 A3.4 3.4 0 0 1 44 38 V39.6 A3.4 3.4 0 0 1 40.6 43 H27.4 A3.4 3.4 0 0 1 24 39.6 V38 A3.4 3.4 0 0 1 27.4 34.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M27.4 34.6 H40.6 A3.4 3.4 0 0 1 44 38 V39.6 A3.4 3.4 0 0 1 40.6 43 H27.4 A3.4 3.4 0 0 1 24 39.6 V38 A3.4 3.4 0 0 1 27.4 34.6 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M7.4 5 H23.6 A3.4 3.4 0 0 1 27 8.4 V10 A3.4 3.4 0 0 1 23.6 13.4 H7.4 A3.4 3.4 0 0 1 4 10 V8.4 A3.4 3.4 0 0 1 7.4 5 Z"/>
    <path d="M7.4 5 H23.6 A3.4 3.4 0 0 1 27 8.4 V10 A3.4 3.4 0 0 1 23.6 13.4 H7.4 A3.4 3.4 0 0 1 4 10 V8.4 A3.4 3.4 0 0 1 7.4 5 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M17.4 19.8 H31.6 A3.4 3.4 0 0 1 35 23.2 V24.8 A3.4 3.4 0 0 1 31.6 28.2 H17.4 A3.4 3.4 0 0 1 14 24.8 V23.2 A3.4 3.4 0 0 1 17.4 19.8 Z"/>
    <path d="M17.4 19.8 H31.6 A3.4 3.4 0 0 1 35 23.2 V24.8 A3.4 3.4 0 0 1 31.6 28.2 H17.4 A3.4 3.4 0 0 1 14 24.8 V23.2 A3.4 3.4 0 0 1 17.4 19.8 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M27.4 34.6 H40.6 A3.4 3.4 0 0 1 44 38 V39.6 A3.4 3.4 0 0 1 40.6 43 H27.4 A3.4 3.4 0 0 1 24 39.6 V38 A3.4 3.4 0 0 1 27.4 34.6 Z"/>
    <path d="M27.4 34.6 H40.6 A3.4 3.4 0 0 1 44 38 V39.6 A3.4 3.4 0 0 1 40.6 43 H27.4 A3.4 3.4 0 0 1 24 39.6 V38 A3.4 3.4 0 0 1 27.4 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M7.4 5 H23.6 A3.4 3.4 0 0 1 27 8.4 V10 A3.4 3.4 0 0 1 23.6 13.4 H7.4 A3.4 3.4 0 0 1 4 10 V8.4 A3.4 3.4 0 0 1 7.4 5 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M17.4 19.8 H31.6 A3.4 3.4 0 0 1 35 23.2 V24.8 A3.4 3.4 0 0 1 31.6 28.2 H17.4 A3.4 3.4 0 0 1 14 24.8 V23.2 A3.4 3.4 0 0 1 17.4 19.8 Z"/>
    </g>
    <g data-part="c">
    <path class="s ac" d="M27.4 34.6 H40.6 A3.4 3.4 0 0 1 44 38 V39.6 A3.4 3.4 0 0 1 40.6 43 H27.4 A3.4 3.4 0 0 1 24 39.6 V38 A3.4 3.4 0 0 1 27.4 34.6 Z"/>
    </g>`,
  pen: { 0: [9.2, 5.6], 1: [6.8, 5.6] },
  parts: { a: null, b: null, c: null },
  motion: [
    { verb: "slide", part: "a", by: [4, 0], hold: 50, material: "drawer", sfx: "rows" },
    { verb: "slide", part: "b", by: [4, 0], hold: 50, sfx: "none", delay: 90 },
    { verb: "slide", part: "c", by: [-4, 0], hold: 50, sfx: "none", delay: 180 },
  ],
};
