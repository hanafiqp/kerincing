// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tiger", label: "Tiger", group: "Wild animals", story: "Shows its stripes", color: "#FF8A3D", accent: "#D9571E",
  body: "creature", size: 3.4,
  glass: { front: ["head"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M3.4 11 A6.6 6.6 0 1 0 16.6 11 A6.6 6.6 0 1 0 3.4 11 Z" fill="#a54623" transform="translate(0 1.6)"/>
    <path d="M3.4 11 A6.6 6.6 0 1 0 16.6 11 A6.6 6.6 0 1 0 3.4 11 Z" fill="#D9571E"/>
    <path class="sh" d="M31.4 11 A6.6 6.6 0 1 0 44.6 11 A6.6 6.6 0 1 0 31.4 11 Z" fill="#a54623" transform="translate(0 1.6)"/>
    <path d="M31.4 11 A6.6 6.6 0 1 0 44.6 11 A6.6 6.6 0 1 0 31.4 11 Z" fill="#D9571E"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z" fill="#FF8A3D"/>
    <path d="M24 9.4 L24 16.4 M17 11 L18.6 16.4 M31 11 L29.4 16.4 M6.8 26 L12 27 M41.2 26 L36 27 M8.4 33 L13 32.4 M39.6 33 L35 32.4 M21 36 L24 33.6 L27 36" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16.6" cy="23.6" r="2.1" fill="#26315C"/>
    <circle cx="31.4" cy="23.6" r="2.1" fill="#26315C"/>
    <circle cx="24" cy="31" r="2.4" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M3.4 11 A6.6 6.6 0 1 0 16.6 11 A6.6 6.6 0 1 0 3.4 11 Z"/>
    <path d="M3.4 11 A6.6 6.6 0 1 0 16.6 11 A6.6 6.6 0 1 0 3.4 11 Z"/>
    <path class="gap" d="M31.4 11 A6.6 6.6 0 1 0 44.6 11 A6.6 6.6 0 1 0 31.4 11 Z"/>
    <path d="M31.4 11 A6.6 6.6 0 1 0 44.6 11 A6.6 6.6 0 1 0 31.4 11 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z"/>
    <path d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z"/>
    <path class="ko" d="M23.9 9.4 Q22.6 9.4 22.6 10.7 L22.6 15.1 Q22.6 16.4 23.9 16.4 L24.1 16.4 Q25.4 16.4 25.4 15.1 L25.4 10.7 Q25.4 9.4 24.1 9.4 Z"/>
    <path class="ko" d="M16.9 11.03 Q15.65 11.4 16.02 12.65 L16.88 15.55 Q17.25 16.8 18.5 16.43 L18.7 16.37 Q19.95 16 19.58 14.75 L18.72 11.85 Q18.35 10.6 17.1 10.97 Z"/>
    <path class="ko" d="M30.9 10.97 Q29.65 10.6 29.28 11.85 L28.42 14.75 Q28.05 16 29.3 16.37 L29.5 16.43 Q30.75 16.8 31.12 15.55 L31.98 12.65 Q32.35 11.4 31.1 11.03 Z"/>
    <path class="ko" d="M6.78 26.1 Q6.53 27.38 7.81 27.62 L10.46 28.13 Q11.73 28.38 11.98 27.1 L12.02 26.9 Q12.27 25.62 10.99 25.38 L8.34 24.87 Q7.07 24.62 6.82 25.9 Z"/>
    <path class="ko" d="M41.18 25.9 Q40.93 24.62 39.66 24.87 L37.01 25.38 Q35.73 25.62 35.98 26.9 L36.02 27.1 Q36.27 28.38 37.54 28.13 L40.19 27.62 Q41.47 27.38 41.22 26.1 Z"/>
    <path class="ko" d="M8.41 33.1 Q8.58 34.39 9.87 34.22 L11.89 33.96 Q13.18 33.79 13.01 32.5 L12.99 32.3 Q12.82 31.01 11.53 31.18 L9.51 31.44 Q8.22 31.61 8.39 32.9 Z"/>
    <path class="ko" d="M39.61 32.9 Q39.78 31.61 38.49 31.44 L36.47 31.18 Q35.18 31.01 35.01 32.3 L34.99 32.5 Q34.82 33.79 36.11 33.96 L38.13 34.22 Q39.42 34.39 39.59 33.1 Z"/>
    <path class="ko" d="M21.06 36.08 Q21.88 37.1 22.89 36.28 L23.38 35.9 Q24 35.4 24.62 35.9 L25.11 36.28 Q26.12 37.1 26.94 36.08 L27.06 35.92 Q27.88 34.9 26.86 34.09 L24.62 32.3 Q24 31.8 23.38 32.3 L21.14 34.09 Q20.12 34.9 20.94 35.92 Z"/>
    <circle class="ko" cx="16.6" cy="23.6" r="2.1"/>
    <circle class="ko" cx="31.4" cy="23.6" r="2.1"/>
    <circle class="ko" cx="24" cy="31" r="2.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M3.4 11 A6.6 6.6 0 1 0 16.6 11 A6.6 6.6 0 1 0 3.4 11 Z"/>
    <path class="s ac" d="M31.4 11 A6.6 6.6 0 1 0 44.6 11 A6.6 6.6 0 1 0 31.4 11 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M6 26 A18 18 0 1 0 42 26 A18 18 0 1 0 6 26 Z"/>
    <path d="M24 9.4 L24 16.4 M17 11 L18.6 16.4 M31 11 L29.4 16.4 M6.8 26 L12 27 M41.2 26 L36 27 M8.4 33 L13 32.4 M39.6 33 L35 32.4 M21 36 L24 33.6 L27 36"/>
    <circle class="dot" cx="16.6" cy="23.6" r="1.78"/>
    <circle class="dot" cx="31.4" cy="23.6" r="1.78"/>
    <circle class="dot" cx="24" cy="31" r="2.04"/>
    </g>
    </g>`,
  pen: { 2: [33.8, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 8, cycles: 2, tone: "none", sfx: "roar" },
  ],
};
