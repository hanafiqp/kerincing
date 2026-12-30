// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "circle-half", label: "Circle half", group: "Basic shapes", story: "Flips light and dark", color: "#5865F2", accent: "#FFE08A",
  body: "ui", size: 0.8,
  glass: { front: ["half"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M4.2 24 A19.8 19.8 0 1 0 43.8 24 A19.8 19.8 0 1 0 4.2 24 Z" fill="#c1ab73" transform="translate(0 1.6)"/>
    <path d="M4.2 24 A19.8 19.8 0 1 0 43.8 24 A19.8 19.8 0 1 0 4.2 24 Z" fill="#FFE08A"/>
    </g>
    <g data-part="half">
    <path class="sh" d="M24 4.2 A19.8 19.8 0 0 0 24 43.8 Z" fill="#4550c0" transform="translate(0 1.6)"/>
    <path d="M24 4.2 A19.8 19.8 0 0 0 24 43.8 Z" fill="#5865F2"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M4.2 24 A19.8 19.8 0 1 0 43.8 24 A19.8 19.8 0 1 0 4.2 24 Z"/>
    <path d="M4.2 24 A19.8 19.8 0 1 0 43.8 24 A19.8 19.8 0 1 0 4.2 24 Z"/>
    </g>
    <g data-part="half">
    <path class="gap" d="M24 4.2 A19.8 19.8 0 0 0 24 43.8 Z"/>
    <path d="M24 4.2 A19.8 19.8 0 0 0 24 43.8 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M4.2 24 A19.8 19.8 0 1 0 43.8 24 A19.8 19.8 0 1 0 4.2 24 Z"/>
    </g>
    <g data-part="half">
    <path class="s" d="M24 4.2 A19.8 19.8 0 0 0 24 43.8 Z"/>
    </g>`,
  pen: { 0: [69.8, 7.4], 1: [87.2, 7.1] },
  parts: { back: null, half: null },
  motion: [
    { verb: "spin", part: "half", pivot: [24, 24], turns: 1, duration: 700, sfx: "round" },
  ],
};
