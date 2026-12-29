// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "progress-50", label: "Progress 50", group: "More charts", story: "Half way there", color: "#FF8A3D", accent: "#CBD5EA",
  body: "ui", size: 0.4,
  glass: { front: ["fill"], back: ["track"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="track">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z" fill="#9aa3ba" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z" fill="#CBD5EA"/>
    </g>
    <g data-part="fill">
    <path class="sh" d="M24 3.6 A20.4 20.4 0 0 1 24 44.4 L24 36.4 A12.4 12.4 0 0 0 24 11.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 3.6 A20.4 20.4 0 0 1 24 44.4 L24 36.4 A12.4 12.4 0 0 0 24 11.6 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="track">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    </g>
    <g data-part="fill">
    <path class="gap" d="M24 3.6 A20.4 20.4 0 0 1 24 44.4 L24 36.4 A12.4 12.4 0 0 0 24 11.6 Z"/>
    <path d="M24 3.6 A20.4 20.4 0 0 1 24 44.4 L24 36.4 A12.4 12.4 0 0 0 24 11.6 Z"/>
    </g>`,
  line: `
    <g data-part="track">
    <path class="s ac" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    </g>
    <g data-part="fill">
    <path class="s" d="M24 3.6 A20.4 20.4 0 0 1 24 44.4 L24 36.4 A12.4 12.4 0 0 0 24 11.6 Z"/>
    </g>`,
  parts: { track: null, fill: null },
  motion: [
    { verb: "spin", part: "fill", pivot: [24, 24], turns: 1, duration: 700, sfx: "clink" },
  ],
};
