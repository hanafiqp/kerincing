// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "iceberg", label: "Iceberg", group: "Weather", story: "Bobs in the cold sea", color: "#6FCBFF", accent: "#2F7BD9",
  body: "stone", size: 3.6,
  glass: { front: ["ice"], back: ["deep"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ice">
    <path class="sh" d="M17.33 7.15 Q18.4 5 20.52 6.12 L24.02 7.96 Q26 9 28 8 L28 8 Q30 7 31.05 8.98 L40.13 26.12 Q40.6 27 39.6 27 L8.4 27 Q7.4 27 7.85 26.11 Z" fill="#569bc9" transform="translate(0 1.6)"/>
    <path d="M17.33 7.15 Q18.4 5 20.52 6.12 L24.02 7.96 Q26 9 28 8 L28 8 Q30 7 31.05 8.98 L40.13 26.12 Q40.6 27 39.6 27 L8.4 27 Q7.4 27 7.85 26.11 Z" fill="#6FCBFF"/>
    <path d="M19 9 L17.6 18 L22 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="deep">
    <path class="sh" d="M9.28 32.73 Q8.6 32 9.6 32 L38.4 32 Q39.4 32 38.81 32.8 L33.67 39.75 Q32 42 29.29 42.71 L23.31 44.29 Q20.6 45 18.7 42.94 Z" fill="#2760ad" transform="translate(0 1.6)"/>
    <path d="M9.28 32.73 Q8.6 32 9.6 32 L38.4 32 Q39.4 32 38.81 32.8 L33.67 39.75 Q32 42 29.29 42.71 L23.31 44.29 Q20.6 45 18.7 42.94 Z" fill="#2F7BD9"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ice">
    <path class="gap" d="M17.33 7.15 Q18.4 5 20.52 6.12 L24.02 7.96 Q26 9 28 8 L28 8 Q30 7 31.05 8.98 L40.13 26.12 Q40.6 27 39.6 27 L8.4 27 Q7.4 27 7.85 26.11 Z"/>
    <path d="M17.33 7.15 Q18.4 5 20.52 6.12 L24.02 7.96 Q26 9 28 8 L28 8 Q30 7 31.05 8.98 L40.13 26.12 Q40.6 27 39.6 27 L8.4 27 Q7.4 27 7.85 26.11 Z"/>
    <path class="ko" d="M18.91 8.99 Q17.72 8.8 17.53 9.99 L16.36 17.54 Q16.24 18.33 16.71 18.98 L20.25 23.8 Q20.95 24.77 21.92 24.06 L22.08 23.94 Q23.05 23.23 22.34 22.27 L19.44 18.31 Q18.96 17.67 19.09 16.88 L20.1 10.38 Q20.28 9.2 19.09 9.01 Z"/>
    </g>
    <g data-part="deep">
    <path class="gap" d="M9.28 32.73 Q8.6 32 9.6 32 L38.4 32 Q39.4 32 38.81 32.8 L33.67 39.75 Q32 42 29.29 42.71 L23.31 44.29 Q20.6 45 18.7 42.94 Z"/>
    <path d="M9.28 32.73 Q8.6 32 9.6 32 L38.4 32 Q39.4 32 38.81 32.8 L33.67 39.75 Q32 42 29.29 42.71 L23.31 44.29 Q20.6 45 18.7 42.94 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ice">
    <path class="s" d="M17.33 7.15 Q18.4 5 20.52 6.12 L24.02 7.96 Q26 9 28 8 L28 8 Q30 7 31.05 8.98 L40.13 26.12 Q40.6 27 39.6 27 L8.4 27 Q7.4 27 7.85 26.11 Z"/>
    <path d="M19 9 L17.6 18 L22 24"/>
    </g>
    <g data-part="deep">
    <path class="s ac" d="M9.28 32.73 Q8.6 32 9.6 32 L38.4 32 Q39.4 32 38.81 32.8 L33.67 39.75 Q32 42 29.29 42.71 L23.31 44.29 Q20.6 45 18.7 42.94 Z"/>
    </g>
    </g>`,
  pen: { 0: [17, 6.5], 2: [33.2, 5.6] },
  parts: { all: null, ice: "all", deep: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 30], amp: 4, cycles: 2, tone: "none", sfx: "ice" },
  ],
};
