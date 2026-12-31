// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "therefore", label: "Therefore", group: "Greek & logic", story: "So it follows", color: "#9B6BFF",
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M18 12 A6 6 0 1 0 30 12 A6 6 0 1 0 18 12 Z" fill="#7754c9" transform="translate(0 1.6)"/>
    <path d="M18 12 A6 6 0 1 0 30 12 A6 6 0 1 0 18 12 Z" fill="#9B6BFF"/>
    <path class="sh" d="M4.6 35 A6 6 0 1 0 16.6 35 A6 6 0 1 0 4.6 35 Z" fill="#7754c9" transform="translate(0 1.6)"/>
    <path d="M4.6 35 A6 6 0 1 0 16.6 35 A6 6 0 1 0 4.6 35 Z" fill="#9B6BFF"/>
    <path class="sh" d="M31.4 35 A6 6 0 1 0 43.4 35 A6 6 0 1 0 31.4 35 Z" fill="#7754c9" transform="translate(0 1.6)"/>
    <path d="M31.4 35 A6 6 0 1 0 43.4 35 A6 6 0 1 0 31.4 35 Z" fill="#9B6BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M18 12 A6 6 0 1 0 30 12 A6 6 0 1 0 18 12 Z"/>
    <path d="M18 12 A6 6 0 1 0 30 12 A6 6 0 1 0 18 12 Z"/>
    <path class="gap" d="M4.6 35 A6 6 0 1 0 16.6 35 A6 6 0 1 0 4.6 35 Z"/>
    <path d="M4.6 35 A6 6 0 1 0 16.6 35 A6 6 0 1 0 4.6 35 Z"/>
    <path class="gap" d="M31.4 35 A6 6 0 1 0 43.4 35 A6 6 0 1 0 31.4 35 Z"/>
    <path d="M31.4 35 A6 6 0 1 0 43.4 35 A6 6 0 1 0 31.4 35 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M18 12 A6 6 0 1 0 30 12 A6 6 0 1 0 18 12 Z"/>
    <path class="s" d="M4.6 35 A6 6 0 1 0 16.6 35 A6 6 0 1 0 4.6 35 Z"/>
    <path class="s" d="M31.4 35 A6 6 0 1 0 43.4 35 A6 6 0 1 0 31.4 35 Z"/>
    </g>`,
  pen: { 1: [19.4, 6.2] },
  parts: { sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.14, tone: "none", sfx: "dots" },
  ],
};
