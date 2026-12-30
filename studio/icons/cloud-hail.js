// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-hail", label: "Cloud hail", group: "Weather", story: "Hail bounces", color: "#8FA6C6", accent: "#2F7BFF",
  body: "water", size: 1.2,
  glass: { front: ["cloud"], back: ["drops"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#6e809f" transform="translate(0 1.6)"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#8FA6C6"/>
    </g>
    <g data-part="drops">
    <path class="sh" d="M11 36 A3 3 0 1 0 17 36 A3 3 0 1 0 11 36 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M11 36 A3 3 0 1 0 17 36 A3 3 0 1 0 11 36 Z" fill="#2F7BFF"/>
    <path class="sh" d="M21 40.6 A3 3 0 1 0 27 40.6 A3 3 0 1 0 21 40.6 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M21 40.6 A3 3 0 1 0 27 40.6 A3 3 0 1 0 21 40.6 Z" fill="#2F7BFF"/>
    <path class="sh" d="M31.4 36 A3 3 0 1 0 37.4 36 A3 3 0 1 0 31.4 36 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M31.4 36 A3 3 0 1 0 37.4 36 A3 3 0 1 0 31.4 36 Z" fill="#2F7BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path class="gap" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="drops">
    <path class="gap" d="M11 36 A3 3 0 1 0 17 36 A3 3 0 1 0 11 36 Z"/>
    <path d="M11 36 A3 3 0 1 0 17 36 A3 3 0 1 0 11 36 Z"/>
    <path class="gap" d="M21 40.6 A3 3 0 1 0 27 40.6 A3 3 0 1 0 21 40.6 Z"/>
    <path d="M21 40.6 A3 3 0 1 0 27 40.6 A3 3 0 1 0 21 40.6 Z"/>
    <path class="gap" d="M31.4 36 A3 3 0 1 0 37.4 36 A3 3 0 1 0 31.4 36 Z"/>
    <path d="M31.4 36 A3 3 0 1 0 37.4 36 A3 3 0 1 0 31.4 36 Z"/>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="drops">
    <path class="s ac" d="M11 36 A3 3 0 1 0 17 36 A3 3 0 1 0 11 36 Z"/>
    <path class="s ac" d="M21 40.6 A3 3 0 1 0 27 40.6 A3 3 0 1 0 21 40.6 Z"/>
    <path class="s ac" d="M31.4 36 A3 3 0 1 0 37.4 36 A3 3 0 1 0 31.4 36 Z"/>
    </g>`,
  pen: { 0: [70.4, 7.4] },
  parts: { cloud: null, drops: null },
  motion: [
    { verb: "press", part: "cloud", depth: 1.4, sfx: "rattle" },
    { verb: "slide", part: "drops", by: [0, 3.4], hold: 20, sfx: "none" },
  ],
};
