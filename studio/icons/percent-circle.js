// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "percent-circle", label: "Percent circle", group: "Basic circles", story: "Button swells, percent tilts", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M17.7 31.56 Q19.04 32.68 20.16 31.34 L30.52 18.9 Q31.64 17.56 30.3 16.44 L30.3 16.44 Q28.96 15.32 27.84 16.66 L17.48 29.1 Q16.36 30.44 17.7 31.56 Z" fill="#e9deff"/>
    <path d="M15.18 18.96 A3.15 3.15 0 1 0 21.48 18.96 A3.15 3.15 0 1 0 15.18 18.96 Z" fill="#e9deff"/>
    <path d="M26.52 29.04 A3.15 3.15 0 1 0 32.82 29.04 A3.15 3.15 0 1 0 26.52 29.04 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.7 31.56 Q19.04 32.68 20.16 31.34 L30.52 18.9 Q31.64 17.56 30.3 16.44 L30.3 16.44 Q28.96 15.32 27.84 16.66 L17.48 29.1 Q16.36 30.44 17.7 31.56 Z"/>
    <path class="ko" d="M15.18 18.96 A3.15 3.15 0 1 0 21.48 18.96 A3.15 3.15 0 1 0 15.18 18.96 Z"/>
    <path class="ko" d="M26.52 29.04 A3.15 3.15 0 1 0 32.82 29.04 A3.15 3.15 0 1 0 26.52 29.04 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M17.7 31.56 L30.3 16.44"/>
    <circle class="s lt" cx="18.33" cy="18.96" r="2.84"/>
    <circle class="s lt" cx="29.67" cy="29.04" r="2.84"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
