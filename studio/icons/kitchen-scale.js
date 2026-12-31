// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "kitchen-scale", label: "Kitchen scale", group: "Kitchen things", story: "A little more flour", color: "#FF5263", accent: "#FFBE2E",
  body: "plastic", size: 1,
  glass: { front: ["body"], back: ["tray"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tray">
    <path class="sh" d="M5 9 H43 C42 16 37 19 31 19 H17 C11 19 6 16 5 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5 9 H43 C42 16 37 19 31 19 H17 C11 19 6 16 5 9 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M15 20 H33 L40 40 A3.4 3.4 0 0 1 37 44.4 H11 A3.4 3.4 0 0 1 8 40 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M15 20 H33 L40 40 A3.4 3.4 0 0 1 37 44.4 H11 A3.4 3.4 0 0 1 8 40 Z" fill="#FF5263"/>
    <path d="M17 32.4 A7 7 0 1 0 31 32.4 A7 7 0 1 0 17 32.4 Z" fill="#ffd9dd"/>
    <path d="M24 32.4 L27 28.4" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tray">
    <path class="gap" d="M5 9 H43 C42 16 37 19 31 19 H17 C11 19 6 16 5 9 Z"/>
    <path d="M5 9 H43 C42 16 37 19 31 19 H17 C11 19 6 16 5 9 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M15 20 H33 L40 40 A3.4 3.4 0 0 1 37 44.4 H11 A3.4 3.4 0 0 1 8 40 Z"/>
    <path d="M15 20 H33 L40 40 A3.4 3.4 0 0 1 37 44.4 H11 A3.4 3.4 0 0 1 8 40 Z"/>
    <path class="ko" d="M17 32.4 A7 7 0 1 0 31 32.4 A7 7 0 1 0 17 32.4 Z"/>
    <path class="ko" d="M24.08 32.46 Q25.12 33.24 25.9 32.2 L27.34 30.28 Q28.12 29.24 27.08 28.46 L26.92 28.34 Q25.88 27.56 25.1 28.6 L23.66 30.52 Q22.88 31.56 23.92 32.34 Z"/>
    </g>`,
  line: `
    <g data-part="tray">
    <path class="s ac" d="M5 9 H43 C42 16 37 19 31 19 H17 C11 19 6 16 5 9 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M15 20 H33 L40 40 A3.4 3.4 0 0 1 37 44.4 H11 A3.4 3.4 0 0 1 8 40 Z"/>
    <path class="s lt" d="M17 32.4 A7 7 0 1 0 31 32.4 A7 7 0 1 0 17 32.4 Z"/>
    <path d="M24 32.4 L27 28.4"/>
    </g>`,
  pen: { 0: [29.6, 6.3], 1: [24.2, 6.9] },
  parts: { tray: null, body: null },
  motion: [
    { verb: "slide", part: "tray", by: [0, 2.6], hold: 120, sfx: "clink" },
  ],
};
