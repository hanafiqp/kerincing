// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-fog", label: "Cloud fog", group: "Weather", story: "Fog rolls in", color: "#8FA6C6", accent: "#5F7BA6",
  body: "cloth", size: 1.2,
  glass: { front: ["cloud"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#6e809f" transform="translate(0 1.6)"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#8FA6C6"/>
    </g>
    <g data-part="low">
    <path class="sh" d="M9 37.4 A2 2 0 0 1 9 33.4 L32 33.4 A2 2 0 0 1 32 37.4 Z" fill="#4a6087" transform="translate(0 1.6)"/>
    <path d="M9 37.4 A2 2 0 0 1 9 33.4 L32 33.4 A2 2 0 0 1 32 37.4 Z" fill="#5F7BA6"/>
    <path class="sh" d="M17 44.4 A2 2 0 0 1 17 40.4 L40 40.4 A2 2 0 0 1 40 44.4 Z" fill="#4a6087" transform="translate(0 1.6)"/>
    <path d="M17 44.4 A2 2 0 0 1 17 40.4 L40 40.4 A2 2 0 0 1 40 44.4 Z" fill="#5F7BA6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path class="gap" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="low">
    <path class="gap" d="M9 37.4 A2 2 0 0 1 9 33.4 L32 33.4 A2 2 0 0 1 32 37.4 Z"/>
    <path d="M9 37.4 A2 2 0 0 1 9 33.4 L32 33.4 A2 2 0 0 1 32 37.4 Z"/>
    <path class="gap" d="M17 44.4 A2 2 0 0 1 17 40.4 L40 40.4 A2 2 0 0 1 40 44.4 Z"/>
    <path d="M17 44.4 A2 2 0 0 1 17 40.4 L40 40.4 A2 2 0 0 1 40 44.4 Z"/>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="low">
    <path class="s ac" d="M9 37.4 A2 2 0 0 1 9 33.4 L32 33.4 A2 2 0 0 1 32 37.4 Z"/>
    <path class="s ac" d="M17 44.4 A2 2 0 0 1 17 40.4 L40 40.4 A2 2 0 0 1 40 44.4 Z"/>
    </g>`,
  pen: { 0: [70.4, 7.4], 1: "M8.5 35.4 L32.5 35.4", 2: "M16.5 42.4 L40.5 42.4" },
  parts: { cloud: null, low: null },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 180, sfx: "wind" },
    { verb: "slide", part: "low", by: [-3, 0], hold: 200, sfx: "none" },
  ],
};
