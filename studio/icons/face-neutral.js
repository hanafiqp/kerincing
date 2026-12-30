// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-neutral", label: "Face neutral", group: "Faces", story: "Looks left, looks right", color: "#FFC533",
  body: "creature", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="19.4" r="2.9" fill="#5B3306"/>
    <circle cx="31.6" cy="19.4" r="2.9" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M16.4 32 L31.6 32" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="19.4" r="2.9"/>
    <circle class="ko" cx="31.6" cy="19.4" r="2.9"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M16.4 32.14 Q16.4 33.84 18.1 33.84 L29.9 33.84 Q31.6 33.84 31.6 32.14 L31.6 31.86 Q31.6 30.16 29.9 30.16 L18.1 30.16 Q16.4 30.16 16.4 31.86 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="19.4" r="2.46"/>
    <circle class="dot" cx="31.6" cy="19.4" r="2.46"/>
    </g>
    <g data-part="mouth">
    <path d="M16.4 32 L31.6 32"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { head: null, eyes: null, mouth: null },
  motion: [
    { verb: "slide", part: "eyes", by: [-2.6, 0], hold: 160, sfx: "click" },
    { verb: "slide", part: "eyes", by: [2.6, 0], hold: 160, sfx: "none", delay: 460 },
  ],
};
