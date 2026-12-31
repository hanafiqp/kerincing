// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "colon", label: "Colon", group: "Punctuation", story: "Here it comes", color: "#2FC274",
  body: "ui", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M17.4 11.4 A6.6 6.6 0 1 0 30.6 11.4 A6.6 6.6 0 1 0 17.4 11.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17.4 11.4 A6.6 6.6 0 1 0 30.6 11.4 A6.6 6.6 0 1 0 17.4 11.4 Z" fill="#2FC274"/>
    <path class="sh" d="M17.4 36.6 A6.6 6.6 0 1 0 30.6 36.6 A6.6 6.6 0 1 0 17.4 36.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17.4 36.6 A6.6 6.6 0 1 0 30.6 36.6 A6.6 6.6 0 1 0 17.4 36.6 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M17.4 11.4 A6.6 6.6 0 1 0 30.6 11.4 A6.6 6.6 0 1 0 17.4 11.4 Z"/>
    <path d="M17.4 11.4 A6.6 6.6 0 1 0 30.6 11.4 A6.6 6.6 0 1 0 17.4 11.4 Z"/>
    <path class="gap" d="M17.4 36.6 A6.6 6.6 0 1 0 30.6 36.6 A6.6 6.6 0 1 0 17.4 36.6 Z"/>
    <path d="M17.4 36.6 A6.6 6.6 0 1 0 30.6 36.6 A6.6 6.6 0 1 0 17.4 36.6 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M17.4 11.4 A6.6 6.6 0 1 0 30.6 11.4 A6.6 6.6 0 1 0 17.4 11.4 Z"/>
    <path class="s" d="M17.4 36.6 A6.6 6.6 0 1 0 30.6 36.6 A6.6 6.6 0 1 0 17.4 36.6 Z"/>
    </g>`,
  pen: { 0: [21.2, 6.2], 1: [21.2, 6.2] },
  parts: { sign: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.14, beats: 2, gap: 140, tone: "none", sfx: "pair" },
  ],
};
