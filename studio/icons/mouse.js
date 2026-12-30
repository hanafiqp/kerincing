// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mouse", label: "Mouse", group: "Wild animals", story: "Squeaks and hides", color: "#8C9BB8", accent: "#FF5C93",
  body: "creature", size: 0.2,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M1 14 A9 9 0 1 0 19 14 A9 9 0 1 0 1 14 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M1 14 A9 9 0 1 0 19 14 A9 9 0 1 0 1 14 Z" fill="#FF5C93"/>
    <path class="sh" d="M29 14 A9 9 0 1 0 47 14 A9 9 0 1 0 29 14 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M29 14 A9 9 0 1 0 47 14 A9 9 0 1 0 29 14 Z" fill="#FF5C93"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 12 C32 12 38 19 37 27 C36 34.6 30 43.6 24 43.6 C18 43.6 12 34.6 11 27 C10 19 16 12 24 12 Z" fill="#6c7895" transform="translate(0 1.6)"/>
    <path d="M24 12 C32 12 38 19 37 27 C36 34.6 30 43.6 24 43.6 C18 43.6 12 34.6 11 27 C10 19 16 12 24 12 Z" fill="#8C9BB8"/>
    <path d="M17 35.4 L9 34 M31 35.4 L39 34" fill="none" stroke="#26315C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="18" cy="26" r="2.1" fill="#26315C"/>
    <circle cx="30" cy="26" r="2.1" fill="#26315C"/>
    <circle cx="24" cy="39" r="3" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M1 14 A9 9 0 1 0 19 14 A9 9 0 1 0 1 14 Z"/>
    <path d="M1 14 A9 9 0 1 0 19 14 A9 9 0 1 0 1 14 Z"/>
    <path class="gap" d="M29 14 A9 9 0 1 0 47 14 A9 9 0 1 0 29 14 Z"/>
    <path d="M29 14 A9 9 0 1 0 47 14 A9 9 0 1 0 29 14 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 12 C32 12 38 19 37 27 C36 34.6 30 43.6 24 43.6 C18 43.6 12 34.6 11 27 C10 19 16 12 24 12 Z"/>
    <path d="M24 12 C32 12 38 19 37 27 C36 34.6 30 43.6 24 43.6 C18 43.6 12 34.6 11 27 C10 19 16 12 24 12 Z"/>
    <path class="ko" d="M17.02 35.31 Q17.22 34.12 16.04 33.92 L10.41 32.93 Q9.22 32.72 9.02 33.91 L8.98 34.09 Q8.78 35.28 9.96 35.48 L15.59 36.47 Q16.78 36.68 16.98 35.49 Z"/>
    <path class="ko" d="M31.02 35.49 Q31.22 36.68 32.41 36.47 L38.04 35.48 Q39.22 35.28 39.02 34.09 L38.98 33.91 Q38.78 32.72 37.59 32.93 L31.96 33.92 Q30.78 34.12 30.98 35.31 Z"/>
    <circle class="ko" cx="18" cy="26" r="2.1"/>
    <circle class="ko" cx="30" cy="26" r="2.1"/>
    <circle class="ko" cx="24" cy="39" r="3"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M1 14 A9 9 0 1 0 19 14 A9 9 0 1 0 1 14 Z"/>
    <path class="s ac" d="M29 14 A9 9 0 1 0 47 14 A9 9 0 1 0 29 14 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 12 C32 12 38 19 37 27 C36 34.6 30 43.6 24 43.6 C18 43.6 12 34.6 11 27 C10 19 16 12 24 12 Z"/>
    <path d="M17 35.4 L9 34 M31 35.4 L39 34"/>
    <circle class="dot" cx="18" cy="26" r="1.78"/>
    <circle class="dot" cx="30" cy="26" r="1.78"/>
    <circle class="dot" cx="24" cy="39" r="2.55"/>
    </g>
    </g>`,
  pen: { 0: [36.8, 5.6], 1: [30.8, 5.6] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], style: "rattle", amp: 7, cycles: 4, tone: "none", sfx: "squeak" },
  ],
};
