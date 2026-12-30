// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "circle", label: "Circle", group: "Basics", story: "Pops like a bubble", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M4.6 24 A19.4 19.4 0 1 0 43.4 24 A19.4 19.4 0 1 0 4.6 24 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M4.6 24 A19.4 19.4 0 1 0 43.4 24 A19.4 19.4 0 1 0 4.6 24 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M4.6 24 A19.4 19.4 0 1 0 43.4 24 A19.4 19.4 0 1 0 4.6 24 Z"/>
    <path d="M4.6 24 A19.4 19.4 0 1 0 43.4 24 A19.4 19.4 0 1 0 4.6 24 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M4.6 24 A19.4 19.4 0 1 0 43.4 24 A19.4 19.4 0 1 0 4.6 24 Z"/>
    </g>`,
  pen: { 0: [68.6, 7.4] },
  parts: { sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.12, sfx: "round" },
  ],
};
