// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beach-ball", label: "Beach ball", group: "Beach & sea", story: "Bounces along the sand", color: "#FF5263",
  body: "rubber", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ball">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FF5263"/>
    <path d="M24 24 C19 17 18 10 20 4 A20.4 20.4 0 0 1 31 4.9 C31 12 29 18 24 24 Z" fill="#ffd9dd"/>
    <path d="M24 24 C32 23 38.6 25.6 43 31.6 A20.4 20.4 0 0 1 35.6 40.8 C29 37 25.4 31.6 24 24 Z" fill="#ffd9dd"/>
    <path d="M24 24 C20.6 31.4 15.6 36 8.6 37.4 A20.4 20.4 0 0 1 3.8 26.4 C10 22.6 17 21.8 24 24 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ball">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path class="ko" d="M24 24 C19 17 18 10 20 4 A20.4 20.4 0 0 1 31 4.9 C31 12 29 18 24 24 Z"/>
    <path class="ko" d="M24 24 C32 23 38.6 25.6 43 31.6 A20.4 20.4 0 0 1 35.6 40.8 C29 37 25.4 31.6 24 24 Z"/>
    <path class="ko" d="M24 24 C20.6 31.4 15.6 36 8.6 37.4 A20.4 20.4 0 0 1 3.8 26.4 C10 22.6 17 21.8 24 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ball">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path class="s lt" d="M24 24 C19 17 18 10 20 4 A20.4 20.4 0 0 1 31 4.9 C31 12 29 18 24 24 Z"/>
    <path class="s lt" d="M24 24 C32 23 38.6 25.6 43 31.6 A20.4 20.4 0 0 1 35.6 40.8 C29 37 25.4 31.6 24 24 Z"/>
    <path class="s lt" d="M24 24 C20.6 31.4 15.6 36 8.6 37.4 A20.4 20.4 0 0 1 3.8 26.4 C10 22.6 17 21.8 24 24 Z"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, ball: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -5], hold: 50, sfx: "boing" },
  ],
};
