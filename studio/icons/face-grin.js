// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-grin", label: "Face grin", group: "Faces", story: "Grins from ear to ear", color: "#FFC533",
  body: "creature", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="17.8" r="2.9" fill="#5B3306"/>
    <circle cx="31.6" cy="17.8" r="2.9" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z" fill="#5B3306"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="17.8" r="2.9"/>
    <circle class="ko" cx="31.6" cy="17.8" r="2.9"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="17.8" r="2.46"/>
    <circle class="dot" cx="31.6" cy="17.8" r="2.46"/>
    </g>
    <g data-part="mouth">
    <path class="s lt" d="M14.2 27 H33.8 A1.8 1.8 0 0 1 35.6 29 A11.7 10.4 0 0 1 12.4 29 A1.8 1.8 0 0 1 14.2 27 Z"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.1, sfx: "bubble" },
    { verb: "open", part: "eyes", hinge: [24, 19.4], mode: "fold", fold: 0.15, hold: 30, material: "soft", sfx: "none", delay: 160 },
  ],
};
