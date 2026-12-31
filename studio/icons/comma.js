// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "comma", label: "Comma", group: "Punctuation", story: "Takes a short breath", color: "#FF8F4A",
  body: "ui", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M14.2 16 A10.8 10.8 0 0 1 35.8 16 C35.8 28 29 37.2 17.8 40.8 L16.2 36 C23 32 24.2 28 23.8 26.8 A10.8 10.8 0 0 1 14.2 16 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M14.2 16 A10.8 10.8 0 0 1 35.8 16 C35.8 28 29 37.2 17.8 40.8 L16.2 36 C23 32 24.2 28 23.8 26.8 A10.8 10.8 0 0 1 14.2 16 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M14.2 16 A10.8 10.8 0 0 1 35.8 16 C35.8 28 29 37.2 17.8 40.8 L16.2 36 C23 32 24.2 28 23.8 26.8 A10.8 10.8 0 0 1 14.2 16 Z"/>
    <path d="M14.2 16 A10.8 10.8 0 0 1 35.8 16 C35.8 28 29 37.2 17.8 40.8 L16.2 36 C23 32 24.2 28 23.8 26.8 A10.8 10.8 0 0 1 14.2 16 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M14.2 16 A10.8 10.8 0 0 1 35.8 16 C35.8 28 29 37.2 17.8 40.8 L16.2 36 C23 32 24.2 28 23.8 26.8 A10.8 10.8 0 0 1 14.2 16 Z"/>
    </g>`,
  pen: { 0: [26, 7] },
  parts: { sign: null },
  motion: [
    { verb: "ring", part: "sign", pivot: [24, 24], amp: 12, cycles: 2, tone: "none", sfx: "touch" },
  ],
};
