// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "toiletry-bag", label: "Toiletry bag", group: "Trips", story: "Hangs by the mirror", color: "#FF5C93", accent: "#7C8DB5",
  body: "cloth", size: 0.3,
  glass: { front: ["bag"], back: ["hook"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hook">
    <path class="sh" d="M24.1 14 Q25.9 14 25.9 12.2 L25.9 10.26 Q25.9 8.88 26.95 7.99 L26.95 7.99 Q28 7.09 29.05 7.99 L29.4 8.28 Q30.77 9.45 31.94 8.08 L32.06 7.92 Q33.23 6.55 31.86 5.39 L30.29 4.05 Q28 2.11 25.71 4.05 L24.39 5.18 Q22.1 7.12 22.1 10.12 L22.1 12.2 Q22.1 14 23.9 14 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24.1 14 Q25.9 14 25.9 12.2 L25.9 10.26 Q25.9 8.88 26.95 7.99 L26.95 7.99 Q28 7.09 29.05 7.99 L29.4 8.28 Q30.77 9.45 31.94 8.08 L32.06 7.92 Q33.23 6.55 31.86 5.39 L30.29 4.05 Q28 2.11 25.71 4.05 L24.39 5.18 Q22.1 7.12 22.1 10.12 L22.1 12.2 Q22.1 14 23.9 14 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="bag">
    <path class="sh" d="M15 13 H33 A10 10 0 0 1 43 23 V38 A5.6 5.6 0 0 1 37.4 43.6 H10.6 A5.6 5.6 0 0 1 5 38 V23 A10 10 0 0 1 15 13 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M15 13 H33 A10 10 0 0 1 43 23 V38 A5.6 5.6 0 0 1 37.4 43.6 H10.6 A5.6 5.6 0 0 1 5 38 V23 A10 10 0 0 1 15 13 Z" fill="#FF5C93"/>
    <path d="M6 25 L42 25 M24 25 L24 31" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hook">
    <path class="gap" d="M24.1 14 Q25.9 14 25.9 12.2 L25.9 10.26 Q25.9 8.88 26.95 7.99 L26.95 7.99 Q28 7.09 29.05 7.99 L29.4 8.28 Q30.77 9.45 31.94 8.08 L32.06 7.92 Q33.23 6.55 31.86 5.39 L30.29 4.05 Q28 2.11 25.71 4.05 L24.39 5.18 Q22.1 7.12 22.1 10.12 L22.1 12.2 Q22.1 14 23.9 14 Z"/>
    <path d="M24.1 14 Q25.9 14 25.9 12.2 L25.9 10.26 Q25.9 8.88 26.95 7.99 L26.95 7.99 Q28 7.09 29.05 7.99 L29.4 8.28 Q30.77 9.45 31.94 8.08 L32.06 7.92 Q33.23 6.55 31.86 5.39 L30.29 4.05 Q28 2.11 25.71 4.05 L24.39 5.18 Q22.1 7.12 22.1 10.12 L22.1 12.2 Q22.1 14 23.9 14 Z"/>
    </g>
    <g data-part="bag">
    <path class="gap" d="M15 13 H33 A10 10 0 0 1 43 23 V38 A5.6 5.6 0 0 1 37.4 43.6 H10.6 A5.6 5.6 0 0 1 5 38 V23 A10 10 0 0 1 15 13 Z"/>
    <path d="M15 13 H33 A10 10 0 0 1 43 23 V38 A5.6 5.6 0 0 1 37.4 43.6 H10.6 A5.6 5.6 0 0 1 5 38 V23 A10 10 0 0 1 15 13 Z"/>
    <path class="ko" d="M6 25.13 Q6 26.73 7.6 26.73 L40.4 26.73 Q42 26.73 42 25.13 L42 24.87 Q42 23.27 40.4 23.27 L7.6 23.27 Q6 23.27 6 24.87 Z"/>
    <path class="ko" d="M23.87 25 Q22.27 25 22.27 26.6 L22.27 29.4 Q22.27 31 23.87 31 L24.13 31 Q25.73 31 25.73 29.4 L25.73 26.6 Q25.73 25 24.13 25 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hook">
    <path class="s ac" d="M24.1 14 Q25.9 14 25.9 12.2 L25.9 10.26 Q25.9 8.88 26.95 7.99 L26.95 7.99 Q28 7.09 29.05 7.99 L29.4 8.28 Q30.77 9.45 31.94 8.08 L32.06 7.92 Q33.23 6.55 31.86 5.39 L30.29 4.05 Q28 2.11 25.71 4.05 L24.39 5.18 Q22.1 7.12 22.1 10.12 L22.1 12.2 Q22.1 14 23.9 14 Z"/>
    </g>
    <g data-part="bag">
    <path class="s" d="M15 13 H33 A10 10 0 0 1 43 23 V38 A5.6 5.6 0 0 1 37.4 43.6 H10.6 A5.6 5.6 0 0 1 5 38 V23 A10 10 0 0 1 15 13 Z"/>
    <path d="M6 25 L42 25 M24 25 L24 31"/>
    </g>
    </g>`,
  pen: { 0: "M24 14 L24 10.62 Q24 8 26 6.3 Q28 4.6 30 6.3 L32 8", 1: [21.2, 7.4] },
  parts: { all: null, hook: "all", bag: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [28, 5], amp: 7, cycles: 2, tone: "none", sfx: "clasp" },
  ],
};
