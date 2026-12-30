// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tsunami", label: "Tsunami", group: "Weather", story: "The big wave curls", color: "#2F7BD9",
  body: "water", size: 4.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wave">
    <path class="sh" d="M4 44 V31 C4 15 15 4.6 28 5 C38 5.4 43.6 12 43 18.6 C42.4 24.4 35 25.6 33 21 C36 20.4 36.8 16 33 14.6 C27 12.4 21.4 18 22.4 26 C23.4 34 31 38.4 44 38 V42 A2 2 0 0 1 42 44 Z" fill="#2760ad" transform="translate(0 1.6)"/>
    <path d="M4 44 V31 C4 15 15 4.6 28 5 C38 5.4 43.6 12 43 18.6 C42.4 24.4 35 25.6 33 21 C36 20.4 36.8 16 33 14.6 C27 12.4 21.4 18 22.4 26 C23.4 34 31 38.4 44 38 V42 A2 2 0 0 1 42 44 Z" fill="#2F7BD9"/>
    <path d="M10 38 L10.4 30 L14 20" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wave">
    <path class="gap" d="M4 44 V31 C4 15 15 4.6 28 5 C38 5.4 43.6 12 43 18.6 C42.4 24.4 35 25.6 33 21 C36 20.4 36.8 16 33 14.6 C27 12.4 21.4 18 22.4 26 C23.4 34 31 38.4 44 38 V42 A2 2 0 0 1 42 44 Z"/>
    <path d="M4 44 V31 C4 15 15 4.6 28 5 C38 5.4 43.6 12 43 18.6 C42.4 24.4 35 25.6 33 21 C36 20.4 36.8 16 33 14.6 C27 12.4 21.4 18 22.4 26 C23.4 34 31 38.4 44 38 V42 A2 2 0 0 1 42 44 Z"/>
    <path class="ko" d="M10.11 38.01 Q11.51 38.08 11.58 36.68 L11.86 31.1 Q11.9 30.3 12.17 29.55 L14.95 21.83 Q15.42 20.51 14.11 20.04 L13.89 19.96 Q12.58 19.49 12.1 20.81 L9.17 28.95 Q8.9 29.7 8.86 30.5 L8.56 36.53 Q8.49 37.92 9.89 37.99 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wave">
    <path class="s" d="M4 44 V31 C4 15 15 4.6 28 5 C38 5.4 43.6 12 43 18.6 C42.4 24.4 35 25.6 33 21 C36 20.4 36.8 16 33 14.6 C27 12.4 21.4 18 22.4 26 C23.4 34 31 38.4 44 38 V42 A2 2 0 0 1 42 44 Z"/>
    <path d="M10 38 L10.4 30 L14 20"/>
    </g>
    </g>`,
  pen: { 0: [65, 7.4] },
  parts: { all: null, wave: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3, 0], hold: 160, sfx: "water" },
    { verb: "ring", part: "all", pivot: [8, 44], amp: 5, cycles: 2, tone: "none", sfx: "none" },
  ],
};
