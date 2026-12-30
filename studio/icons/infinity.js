// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "infinity", label: "Infinity", group: "Basics", story: "Rocks round and round", color: "#7A6BFF",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M24 19.16 A11.2 11.2 0 1 1 24 28.84 A11.2 11.2 0 1 1 24 19.16 Z" fill="#5e54c9" transform="translate(0 1.6)"/>
    <path d="M24 19.16 A11.2 11.2 0 1 1 24 28.84 A11.2 11.2 0 1 1 24 19.16 Z" fill="#7A6BFF"/>
    <path d="M19 24 L14.4 20 A4.6 4.6 0 1 0 14.4 28 Z" fill="#e2deff"/>
    <path d="M29 24 L33.6 20 A4.6 4.6 0 1 1 33.6 28 Z" fill="#e2deff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M24 19.16 A11.2 11.2 0 1 1 24 28.84 A11.2 11.2 0 1 1 24 19.16 Z"/>
    <path d="M24 19.16 A11.2 11.2 0 1 1 24 28.84 A11.2 11.2 0 1 1 24 19.16 Z"/>
    <path class="ko" d="M19 24 L14.4 20 A4.6 4.6 0 1 0 14.4 28 Z"/>
    <path class="ko" d="M29 24 L33.6 20 A4.6 4.6 0 1 1 33.6 28 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M24 19.16 A11.2 11.2 0 1 1 24 28.84 A11.2 11.2 0 1 1 24 19.16 Z"/>
    <path class="s lt" d="M19 24 L14.4 20 A4.6 4.6 0 1 0 14.4 28 Z"/>
    <path class="s lt" d="M29 24 L33.6 20 A4.6 4.6 0 1 1 33.6 28 Z"/>
    </g>`,
  pen: { 0: "M24 24 C19.6 17.6 17 15.4 13.4 15.4 A8.6 8.6 0 0 0 13.4 32.6 C17 32.6 19.6 30.4 24 24 C28.4 17.6 31 15.4 34.6 15.4 A8.6 8.6 0 0 1 34.6 32.6 C32 32.6 30.2 31.6 28 29", 1: 0, 2: 0 },
  parts: { sign: null },
  motion: [
    { verb: "ring", part: "sign", pivot: [24, 24], amp: 14, cycles: 3, tone: "none", sfx: "endless" },
  ],
};
