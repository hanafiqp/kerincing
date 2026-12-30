// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beer-bottle", label: "Beer bottle", group: "Drinks", story: "Cap flies off", color: "#C9822E", accent: "#FFBE2E",
  body: "glass", size: 0.6,
  glass: { front: ["bottle"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cap">
    <path class="sh" d="M19.6 2.6 H28.4 A2 2 0 0 1 30.4 4.6 V7 A2 2 0 0 1 28.4 9 H19.6 A2 2 0 0 1 17.6 7 V4.6 A2 2 0 0 1 19.6 2.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M19.6 2.6 H28.4 A2 2 0 0 1 30.4 4.6 V7 A2 2 0 0 1 28.4 9 H19.6 A2 2 0 0 1 17.6 7 V4.6 A2 2 0 0 1 19.6 2.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bottle">
    <path class="sh" d="M19 10 H29 V16 C29 20 34.4 21.6 34.4 27 V40.4 A4 4 0 0 1 30.4 44.4 H17.6 A4 4 0 0 1 13.6 40.4 V27 C13.6 21.6 19 20 19 16 Z" fill="#99652f" transform="translate(0 1.6)"/>
    <path d="M19 10 H29 V16 C29 20 34.4 21.6 34.4 27 V40.4 A4 4 0 0 1 30.4 44.4 H17.6 A4 4 0 0 1 13.6 40.4 V27 C13.6 21.6 19 20 19 16 Z" fill="#C9822E"/>
    <path d="M14 28.6 H34 A0.4 0.4 0 0 1 34.4 29 V37.6 A0.4 0.4 0 0 1 34 38 H14 A0.4 0.4 0 0 1 13.6 37.6 V29 A0.4 0.4 0 0 1 14 28.6 Z" fill="#f3e4d1"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cap">
    <path class="gap" d="M19.6 2.6 H28.4 A2 2 0 0 1 30.4 4.6 V7 A2 2 0 0 1 28.4 9 H19.6 A2 2 0 0 1 17.6 7 V4.6 A2 2 0 0 1 19.6 2.6 Z"/>
    <path d="M19.6 2.6 H28.4 A2 2 0 0 1 30.4 4.6 V7 A2 2 0 0 1 28.4 9 H19.6 A2 2 0 0 1 17.6 7 V4.6 A2 2 0 0 1 19.6 2.6 Z"/>
    </g>
    <g data-part="bottle">
    <path class="gap" d="M19 10 H29 V16 C29 20 34.4 21.6 34.4 27 V40.4 A4 4 0 0 1 30.4 44.4 H17.6 A4 4 0 0 1 13.6 40.4 V27 C13.6 21.6 19 20 19 16 Z"/>
    <path d="M19 10 H29 V16 C29 20 34.4 21.6 34.4 27 V40.4 A4 4 0 0 1 30.4 44.4 H17.6 A4 4 0 0 1 13.6 40.4 V27 C13.6 21.6 19 20 19 16 Z"/>
    <path class="ko" d="M14 28.6 H34 A0.4 0.4 0 0 1 34.4 29 V37.6 A0.4 0.4 0 0 1 34 38 H14 A0.4 0.4 0 0 1 13.6 37.6 V29 A0.4 0.4 0 0 1 14 28.6 Z"/>
    </g>`,
  line: `
    <g data-part="cap">
    <path class="s ac" d="M19.6 2.6 H28.4 A2 2 0 0 1 30.4 4.6 V7 A2 2 0 0 1 28.4 9 H19.6 A2 2 0 0 1 17.6 7 V4.6 A2 2 0 0 1 19.6 2.6 Z"/>
    </g>
    <g data-part="bottle">
    <path class="s" d="M19 10 H29 V16 C29 20 34.4 21.6 34.4 27 V40.4 A4 4 0 0 1 30.4 44.4 H17.6 A4 4 0 0 1 13.6 40.4 V27 C13.6 21.6 19 20 19 16 Z"/>
    <path class="s lt" d="M14 28.6 H34 A0.4 0.4 0 0 1 34.4 29 V37.6 A0.4 0.4 0 0 1 34 38 H14 A0.4 0.4 0 0 1 13.6 37.6 V29 A0.4 0.4 0 0 1 14 28.6 Z"/>
    </g>`,
  pen: { 1: [15.8, 7] },
  parts: { cap: null, bottle: null },
  motion: [
    { verb: "slide", part: "cap", by: [0, -3], hold: 160, sfx: "pop" },
    { verb: "press", part: "bottle", depth: 1, sfx: "none" },
  ],
};
