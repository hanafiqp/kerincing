// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "air-purifier", label: "Air purifier", group: "Home & furniture", story: "Breathes easy", color: "#16B8C4",
  body: "plastic", size: 3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="box">
    <path class="sh" d="M14 4 H34 A6 6 0 0 1 40 10 V38.4 A6 6 0 0 1 34 44.4 H14 A6 6 0 0 1 8 38.4 V10 A6 6 0 0 1 14 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M14 4 H34 A6 6 0 0 1 40 10 V38.4 A6 6 0 0 1 34 44.4 H14 A6 6 0 0 1 8 38.4 V10 A6 6 0 0 1 14 4 Z" fill="#16B8C4"/>
    <path d="M15 24 L33 24 M15 30.4 L33 30.4 M15 36.8 L33 36.8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="13" r="3.6" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="box">
    <path class="gap" d="M14 4 H34 A6 6 0 0 1 40 10 V38.4 A6 6 0 0 1 34 44.4 H14 A6 6 0 0 1 8 38.4 V10 A6 6 0 0 1 14 4 Z"/>
    <path d="M14 4 H34 A6 6 0 0 1 40 10 V38.4 A6 6 0 0 1 34 44.4 H14 A6 6 0 0 1 8 38.4 V10 A6 6 0 0 1 14 4 Z"/>
    <path class="ko" d="M15 24.12 Q15 25.62 16.5 25.62 L31.5 25.62 Q33 25.62 33 24.12 L33 23.88 Q33 22.38 31.5 22.38 L16.5 22.38 Q15 22.38 15 23.88 Z"/>
    <path class="ko" d="M15 30.52 Q15 32.02 16.5 32.02 L31.5 32.02 Q33 32.02 33 30.52 L33 30.28 Q33 28.78 31.5 28.78 L16.5 28.78 Q15 28.78 15 30.28 Z"/>
    <path class="ko" d="M15 36.92 Q15 38.42 16.5 38.42 L31.5 38.42 Q33 38.42 33 36.92 L33 36.68 Q33 35.18 31.5 35.18 L16.5 35.18 Q15 35.18 15 36.68 Z"/>
    <circle class="ko" cx="24" cy="13" r="3.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="box">
    <path class="s" d="M14 4 H34 A6 6 0 0 1 40 10 V38.4 A6 6 0 0 1 34 44.4 H14 A6 6 0 0 1 8 38.4 V10 A6 6 0 0 1 14 4 Z"/>
    <path d="M15 24 L33 24 M15 30.4 L33 30.4 M15 36.8 L33 36.8"/>
    <circle class="dot" cx="24" cy="13" r="3.06"/>
    </g>
    </g>`,
  pen: { 0: [30.8, 7.4] },
  parts: { all: null, box: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "wind" },
  ],
};
