// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "because", label: "Because", group: "Greek & logic", story: "Gives the reason", color: "#FF6FA5",
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M18 36 A6 6 0 1 0 30 36 A6 6 0 1 0 18 36 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M18 36 A6 6 0 1 0 30 36 A6 6 0 1 0 18 36 Z" fill="#FF6FA5"/>
    <path class="sh" d="M4.6 13 A6 6 0 1 0 16.6 13 A6 6 0 1 0 4.6 13 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M4.6 13 A6 6 0 1 0 16.6 13 A6 6 0 1 0 4.6 13 Z" fill="#FF6FA5"/>
    <path class="sh" d="M31.4 13 A6 6 0 1 0 43.4 13 A6 6 0 1 0 31.4 13 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M31.4 13 A6 6 0 1 0 43.4 13 A6 6 0 1 0 31.4 13 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M18 36 A6 6 0 1 0 30 36 A6 6 0 1 0 18 36 Z"/>
    <path d="M18 36 A6 6 0 1 0 30 36 A6 6 0 1 0 18 36 Z"/>
    <path class="gap" d="M4.6 13 A6 6 0 1 0 16.6 13 A6 6 0 1 0 4.6 13 Z"/>
    <path d="M4.6 13 A6 6 0 1 0 16.6 13 A6 6 0 1 0 4.6 13 Z"/>
    <path class="gap" d="M31.4 13 A6 6 0 1 0 43.4 13 A6 6 0 1 0 31.4 13 Z"/>
    <path d="M31.4 13 A6 6 0 1 0 43.4 13 A6 6 0 1 0 31.4 13 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M18 36 A6 6 0 1 0 30 36 A6 6 0 1 0 18 36 Z"/>
    <path class="s" d="M4.6 13 A6 6 0 1 0 16.6 13 A6 6 0 1 0 4.6 13 Z"/>
    <path class="s" d="M31.4 13 A6 6 0 1 0 43.4 13 A6 6 0 1 0 31.4 13 Z"/>
    </g>`,
  pen: { 1: [19.4, 6.2] },
  parts: { sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.14, tone: "none", sfx: "dots" },
  ],
};
