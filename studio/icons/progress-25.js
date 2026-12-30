// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "progress-25", label: "Progress 25", group: "Charts", story: "One quarter filled", color: "#FF5263", accent: "#CBD5EA",
  body: "ui", size: 0.35,
  glass: { front: ["fill"], back: ["track"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="track">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z" fill="#9aa3ba" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z" fill="#CBD5EA"/>
    </g>
    <g data-part="fill">
    <path class="sh" d="M24 3.6 A20.4 20.4 0 0 1 44.4 24 L36.4 24 A12.4 12.4 0 0 0 24 11.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 3.6 A20.4 20.4 0 0 1 44.4 24 L36.4 24 A12.4 12.4 0 0 0 24 11.6 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="track">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    </g>
    <g data-part="fill">
    <path class="gap" d="M24 3.6 A20.4 20.4 0 0 1 44.4 24 L36.4 24 A12.4 12.4 0 0 0 24 11.6 Z"/>
    <path d="M24 3.6 A20.4 20.4 0 0 1 44.4 24 L36.4 24 A12.4 12.4 0 0 0 24 11.6 Z"/>
    </g>`,
  line: `
    <g data-part="track">
    <path class="s ac" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    </g>
    <g data-part="fill">
    <path class="s" d="M24 3.6 A20.4 20.4 0 0 1 44.4 24 L36.4 24 A12.4 12.4 0 0 0 24 11.6 Z"/>
    </g>`,
  pen: { 0: "M39.2 30.17 L39.11 30.38 M35.68 35.52 L35.52 35.68 M30.38 39.11 L30.17 39.2 M24.11 40.4 L23.89 40.4 M17.83 39.2 L17.62 39.11 M12.48 35.68 L12.32 35.52 M8.89 30.38 L8.8 30.17 M7.6 24.11 L7.6 23.89 M8.8 17.83 L8.89 17.62 M12.32 12.48 L12.48 12.32 M17.62 8.89 L17.83 8.8", 1: "M24 7.6 A16.4 16.4 0 0 1 40.4 24" },
  parts: { track: null, fill: null },
  motion: [
    { verb: "spin", part: "fill", pivot: [24, 24], turns: 1, duration: 600, sfx: "grow" },
  ],
};
