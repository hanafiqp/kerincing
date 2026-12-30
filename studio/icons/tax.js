// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tax", label: "Tax", group: "Money", story: "A bite out of the bill", color: "#FF5263",
  body: "paper", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="page">
    <path class="sh" d="M7 6 A2.4 2.4 0 0 1 9.4 3.6 H38.6 A2.4 2.4 0 0 1 41 6 V44.4 L35.4 40.4 L29.6 44.4 L24 40.4 L18.4 44.4 L12.6 40.4 L7 44.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7 6 A2.4 2.4 0 0 1 9.4 3.6 H38.6 A2.4 2.4 0 0 1 41 6 V44.4 L35.4 40.4 L29.6 44.4 L24 40.4 L18.4 44.4 L12.6 40.4 L7 44.4 Z" fill="#FF5263"/>
    <path d="M17 27 L31 13" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="17.6" cy="14.4" r="2.8" fill="#fff"/>
    <circle cx="30.4" cy="25.6" r="2.8" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="page">
    <path class="gap" d="M7 6 A2.4 2.4 0 0 1 9.4 3.6 H38.6 A2.4 2.4 0 0 1 41 6 V44.4 L35.4 40.4 L29.6 44.4 L24 40.4 L18.4 44.4 L12.6 40.4 L7 44.4 Z"/>
    <path d="M7 6 A2.4 2.4 0 0 1 9.4 3.6 H38.6 A2.4 2.4 0 0 1 41 6 V44.4 L35.4 40.4 L29.6 44.4 L24 40.4 L18.4 44.4 L12.6 40.4 L7 44.4 Z"/>
    <path class="ko" d="M17.1 27.1 Q18.3 28.3 19.5 27.1 L31.1 15.5 Q32.3 14.3 31.1 13.1 L30.9 12.9 Q29.7 11.7 28.5 12.9 L16.9 24.5 Q15.7 25.7 16.9 26.9 Z"/>
    <circle class="ko" cx="17.6" cy="14.4" r="2.8"/>
    <circle class="ko" cx="30.4" cy="25.6" r="2.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="page">
    <path class="s" d="M7 6 A2.4 2.4 0 0 1 9.4 3.6 H38.6 A2.4 2.4 0 0 1 41 6 V44.4 L35.4 40.4 L29.6 44.4 L24 40.4 L18.4 44.4 L12.6 40.4 L7 44.4 Z"/>
    <path d="M17 27 L31 13"/>
    <circle class="dot" cx="17.6" cy="14.4" r="2.38"/>
    <circle class="dot" cx="30.4" cy="25.6" r="2.38"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { all: null, page: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 3], hold: 50, sfx: "rasp" },
  ],
};
