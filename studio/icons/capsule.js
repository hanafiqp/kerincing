// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "capsule", label: "Capsule", group: "Basic shapes", story: "Tumbles over", color: "#FF5263",
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M14 13 H34 A11 11 0 0 1 45 24 V24 A11 11 0 0 1 34 35 H14 A11 11 0 0 1 3 24 V24 A11 11 0 0 1 14 13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14 13 H34 A11 11 0 0 1 45 24 V24 A11 11 0 0 1 34 35 H14 A11 11 0 0 1 3 24 V24 A11 11 0 0 1 14 13 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M14 13 H34 A11 11 0 0 1 45 24 V24 A11 11 0 0 1 34 35 H14 A11 11 0 0 1 3 24 V24 A11 11 0 0 1 14 13 Z"/>
    <path d="M14 13 H34 A11 11 0 0 1 45 24 V24 A11 11 0 0 1 34 35 H14 A11 11 0 0 1 3 24 V24 A11 11 0 0 1 14 13 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M14 13 H34 A11 11 0 0 1 45 24 V24 A11 11 0 0 1 34 35 H14 A11 11 0 0 1 3 24 V24 A11 11 0 0 1 14 13 Z"/>
    </g>`,
  pen: { 0: [26, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "spin", part: "shape", pivot: [24, 24], turns: 1, duration: 640, sfx: "round" },
  ],
};
