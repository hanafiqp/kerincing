// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-drizzle", label: "Cloud drizzle", group: "Weather", story: "A light drizzle falls", color: "#4AA8FF", accent: "#2F7BFF",
  body: "water", size: 1,
  glass: { front: ["cloud"], back: ["drops"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#3b82c9" transform="translate(0 1.6)"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#4AA8FF"/>
    </g>
    <g data-part="drops">
    <path class="sh" d="M14.49 33.18 A1.9 1.9 0 0 1 17.91 34.82 L15.51 39.82 A1.9 1.9 0 0 1 12.09 38.18 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M14.49 33.18 A1.9 1.9 0 0 1 17.91 34.82 L15.51 39.82 A1.9 1.9 0 0 1 12.09 38.18 Z" fill="#2F7BFF"/>
    <path class="sh" d="M24.09 36.18 A1.9 1.9 0 0 1 27.51 37.82 L25.11 42.82 A1.9 1.9 0 0 1 21.69 41.18 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M24.09 36.18 A1.9 1.9 0 0 1 27.51 37.82 L25.11 42.82 A1.9 1.9 0 0 1 21.69 41.18 Z" fill="#2F7BFF"/>
    <path class="sh" d="M33.49 33.18 A1.9 1.9 0 0 1 36.91 34.82 L34.51 39.82 A1.9 1.9 0 0 1 31.09 38.18 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M33.49 33.18 A1.9 1.9 0 0 1 36.91 34.82 L34.51 39.82 A1.9 1.9 0 0 1 31.09 38.18 Z" fill="#2F7BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path class="gap" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="drops">
    <path class="gap" d="M14.49 33.18 A1.9 1.9 0 0 1 17.91 34.82 L15.51 39.82 A1.9 1.9 0 0 1 12.09 38.18 Z"/>
    <path d="M14.49 33.18 A1.9 1.9 0 0 1 17.91 34.82 L15.51 39.82 A1.9 1.9 0 0 1 12.09 38.18 Z"/>
    <path class="gap" d="M24.09 36.18 A1.9 1.9 0 0 1 27.51 37.82 L25.11 42.82 A1.9 1.9 0 0 1 21.69 41.18 Z"/>
    <path d="M24.09 36.18 A1.9 1.9 0 0 1 27.51 37.82 L25.11 42.82 A1.9 1.9 0 0 1 21.69 41.18 Z"/>
    <path class="gap" d="M33.49 33.18 A1.9 1.9 0 0 1 36.91 34.82 L34.51 39.82 A1.9 1.9 0 0 1 31.09 38.18 Z"/>
    <path d="M33.49 33.18 A1.9 1.9 0 0 1 36.91 34.82 L34.51 39.82 A1.9 1.9 0 0 1 31.09 38.18 Z"/>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="drops">
    <path class="s ac" d="M14.49 33.18 A1.9 1.9 0 0 1 17.91 34.82 L15.51 39.82 A1.9 1.9 0 0 1 12.09 38.18 Z"/>
    <path class="s ac" d="M24.09 36.18 A1.9 1.9 0 0 1 27.51 37.82 L25.11 42.82 A1.9 1.9 0 0 1 21.69 41.18 Z"/>
    <path class="s ac" d="M33.49 33.18 A1.9 1.9 0 0 1 36.91 34.82 L34.51 39.82 A1.9 1.9 0 0 1 31.09 38.18 Z"/>
    </g>`,
  pen: { 0: [70.4, 7.4], 1: "M16.37 33.64 L13.63 39.36", 2: "M25.97 36.64 L23.23 42.36", 3: "M35.37 33.64 L32.63 39.36" },
  parts: { cloud: null, drops: null },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 180, sfx: "wind" },
    { verb: "slide", part: "drops", by: [-0.8, 3.4], hold: 60, sfx: "rain" },
  ],
};
