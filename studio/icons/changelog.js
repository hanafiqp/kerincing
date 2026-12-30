// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "changelog", label: "Changelog", group: "Developer", story: "What's new", color: "#4A90FF",
  body: "paper", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="page">
    <path class="sh" d="M10.4 3.6 H37.6 A4.4 4.4 0 0 1 42 8 V40 A4.4 4.4 0 0 1 37.6 44.4 H10.4 A4.4 4.4 0 0 1 6 40 V8 A4.4 4.4 0 0 1 10.4 3.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10.4 3.6 H37.6 A4.4 4.4 0 0 1 42 8 V40 A4.4 4.4 0 0 1 37.6 44.4 H10.4 A4.4 4.4 0 0 1 6 40 V8 A4.4 4.4 0 0 1 10.4 3.6 Z" fill="#4A90FF"/>
    <path d="M21 14 L34 14 M21 24 L34 24 M21 34 L30 34" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="13.4" cy="14" r="2.4" fill="#fff"/>
    <circle cx="13.4" cy="24" r="2.4" fill="#fff"/>
    <circle cx="13.4" cy="34" r="2.4" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="page">
    <path class="gap" d="M10.4 3.6 H37.6 A4.4 4.4 0 0 1 42 8 V40 A4.4 4.4 0 0 1 37.6 44.4 H10.4 A4.4 4.4 0 0 1 6 40 V8 A4.4 4.4 0 0 1 10.4 3.6 Z"/>
    <path d="M10.4 3.6 H37.6 A4.4 4.4 0 0 1 42 8 V40 A4.4 4.4 0 0 1 37.6 44.4 H10.4 A4.4 4.4 0 0 1 6 40 V8 A4.4 4.4 0 0 1 10.4 3.6 Z"/>
    <path class="ko" d="M21 14.12 Q21 15.62 22.5 15.62 L32.5 15.62 Q34 15.62 34 14.12 L34 13.88 Q34 12.38 32.5 12.38 L22.5 12.38 Q21 12.38 21 13.88 Z"/>
    <path class="ko" d="M21 24.12 Q21 25.62 22.5 25.62 L32.5 25.62 Q34 25.62 34 24.12 L34 23.88 Q34 22.38 32.5 22.38 L22.5 22.38 Q21 22.38 21 23.88 Z"/>
    <path class="ko" d="M21 34.12 Q21 35.62 22.5 35.62 L28.5 35.62 Q30 35.62 30 34.12 L30 33.88 Q30 32.38 28.5 32.38 L22.5 32.38 Q21 32.38 21 33.88 Z"/>
    <circle class="ko" cx="13.4" cy="14" r="2.4"/>
    <circle class="ko" cx="13.4" cy="24" r="2.4"/>
    <circle class="ko" cx="13.4" cy="34" r="2.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="page">
    <path class="s" d="M10.4 3.6 H37.6 A4.4 4.4 0 0 1 42 8 V40 A4.4 4.4 0 0 1 37.6 44.4 H10.4 A4.4 4.4 0 0 1 6 40 V8 A4.4 4.4 0 0 1 10.4 3.6 Z"/>
    <path d="M21 14 L34 14 M21 24 L34 24 M21 34 L30 34"/>
    <circle class="dot" cx="13.4" cy="14" r="2.04"/>
    <circle class="dot" cx="13.4" cy="24" r="2.04"/>
    <circle class="dot" cx="13.4" cy="34" r="2.04"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { all: null, page: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "rustle" },
  ],
};
