// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calendar-day-4", label: "Calendar day 4", group: "Calendar days", story: "Page for day 4", color: "#16B8C4", accent: "#4B5BD6",
  body: "paper", size: 0.3,
  glass: { front: ["sheet"], back: ["pins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sheet">
    <path class="sh" d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z" fill="#16B8C4"/>
    <path d="M27.64 40.92 L27.64 19.92 M27.64 19.92 L16.72 34.76 M16.72 34.76 L32.4 34.76" fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pins">
    <path class="sh" d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z" fill="#4B5BD6"/>
    <path class="sh" d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z" fill="#4B5BD6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="gap" d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z"/>
    <path d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z"/>
    <path class="ko" d="M27.86 40.92 Q30.56 40.92 30.56 38.22 L30.56 22.62 Q30.56 19.92 27.86 19.92 L27.42 19.92 Q24.72 19.92 24.72 22.62 L24.72 38.22 Q24.72 40.92 27.42 40.92 Z"/>
    <path class="ko" d="M27.47 19.79 Q25.29 18.19 23.69 20.37 L15.97 30.86 Q14.37 33.03 16.55 34.63 L16.89 34.89 Q19.07 36.49 20.67 34.31 L28.39 23.82 Q29.99 21.65 27.81 20.05 Z"/>
    <path class="ko" d="M16.72 34.98 Q16.72 37.68 19.42 37.68 L29.7 37.68 Q32.4 37.68 32.4 34.98 L32.4 34.54 Q32.4 31.84 29.7 31.84 L19.42 31.84 Q16.72 31.84 16.72 34.54 Z"/>
    </g>
    <g data-part="pins">
    <path class="gap" d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z"/>
    <path d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z"/>
    <path class="gap" d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z"/>
    <path d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="s" d="M10 8 H38 A6 6 0 0 1 44 14 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V14 A6 6 0 0 1 10 8 Z"/>
    <path d="M27.64 40.92 L27.64 19.92 M27.64 19.92 L16.72 34.76 M16.72 34.76 L32.4 34.76"/>
    </g>
    <g data-part="pins">
    <path class="s ac" d="M14 3 H14.4 A2.6 2.6 0 0 1 17 5.6 V10.8 A2.6 2.6 0 0 1 14.4 13.4 H14 A2.6 2.6 0 0 1 11.4 10.8 V5.6 A2.6 2.6 0 0 1 14 3 Z"/>
    <path class="s ac" d="M33.6 3 H34 A2.6 2.6 0 0 1 36.6 5.6 V10.8 A2.6 2.6 0 0 1 34 13.4 H33.6 A2.6 2.6 0 0 1 31 10.8 V5.6 A2.6 2.6 0 0 1 33.6 3 Z"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { all: null, sheet: "all", pins: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 6], amp: 5, cycles: 1, tone: "none", sfx: "rustle" },
  ],
};
