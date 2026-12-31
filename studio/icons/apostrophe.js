// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "apostrophe", label: "Apostrophe", group: "Punctuation", story: "Hops up between two letters", color: "#FF6FA5",
  body: "ui", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M14.2 13 A10.8 10.8 0 0 1 35.8 13 C35.8 25 29 34.2 17.8 37.8 L16.2 33 C23 29 24.2 25 23.8 23.8 A10.8 10.8 0 0 1 14.2 13 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M14.2 13 A10.8 10.8 0 0 1 35.8 13 C35.8 25 29 34.2 17.8 37.8 L16.2 33 C23 29 24.2 25 23.8 23.8 A10.8 10.8 0 0 1 14.2 13 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M14.2 13 A10.8 10.8 0 0 1 35.8 13 C35.8 25 29 34.2 17.8 37.8 L16.2 33 C23 29 24.2 25 23.8 23.8 A10.8 10.8 0 0 1 14.2 13 Z"/>
    <path d="M14.2 13 A10.8 10.8 0 0 1 35.8 13 C35.8 25 29 34.2 17.8 37.8 L16.2 33 C23 29 24.2 25 23.8 23.8 A10.8 10.8 0 0 1 14.2 13 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M14.2 13 A10.8 10.8 0 0 1 35.8 13 C35.8 25 29 34.2 17.8 37.8 L16.2 33 C23 29 24.2 25 23.8 23.8 A10.8 10.8 0 0 1 14.2 13 Z"/>
    </g>`,
  pen: { 0: [26, 7] },
  parts: { sign: null },
  motion: [
    { verb: "slide", part: "sign", by: [0, -4], hold: 40, sfx: "stepup" },
  ],
};
