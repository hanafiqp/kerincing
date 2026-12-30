// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "emergency-exit", label: "Emergency exit", group: "Signs & safety", story: "Run for the green door", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M10 4 H38 A6 6 0 0 1 44 10 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V10 A6 6 0 0 1 10 4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 4 H38 A6 6 0 0 1 44 10 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V10 A6 6 0 0 1 10 4 Z" fill="#2FC274"/>
    <path d="M27.6 9 H37.4 A1.6 1.6 0 0 1 39 10.6 V37.4 A1.6 1.6 0 0 1 37.4 39 H27.6 A1.6 1.6 0 0 1 26 37.4 V10.6 A1.6 1.6 0 0 1 27.6 9 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="person">
    <path d="M19 19 L15.4 27 L21 31 L19 37.6 M15.4 27 L12 33 L8.4 33 M19 19 L12 20 L9.6 24 M19 19 L24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19.6" cy="12.6" r="3" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M10 4 H38 A6 6 0 0 1 44 10 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V10 A6 6 0 0 1 10 4 Z"/>
    <path d="M10 4 H38 A6 6 0 0 1 44 10 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V10 A6 6 0 0 1 10 4 Z"/>
    <path class="ko" d="M27.6 9 H37.4 A1.6 1.6 0 0 1 39 10.6 V37.4 A1.6 1.6 0 0 1 37.4 39 H27.6 A1.6 1.6 0 0 1 26 37.4 V10.6 A1.6 1.6 0 0 1 27.6 9 Z"/>
    </g>
    <g data-part="person">
    <path class="ko" d="M18.88 18.95 Q17.42 18.29 16.77 19.75 L13.57 26.85 Q13.24 27.58 13.89 28.05 L18.34 31.22 Q18.99 31.69 18.75 32.45 L17.81 35.57 Q17.35 37.1 18.88 37.56 L19.12 37.64 Q20.65 38.1 21.12 36.57 L22.78 31.08 Q23.01 30.31 22.36 29.85 L18.21 26.88 Q17.56 26.42 17.89 25.69 L19.92 21.17 Q20.58 19.71 19.12 19.05 Z"/>
    <path class="ko" d="M15.29 26.94 Q13.9 26.15 13.11 27.54 L11.39 30.58 Q10.99 31.27 10.19 31.27 L9.7 31.27 Q8.4 31.27 8.4 32.57 L8.4 33.13 Q8.4 34.73 10 34.73 L12.21 34.73 Q13.01 34.73 13.4 34.03 L16.11 29.24 Q16.9 27.85 15.51 27.06 Z"/>
    <path class="ko" d="M18.98 18.87 Q18.76 17.29 17.17 17.52 L11.73 18.29 Q10.94 18.41 10.53 19.09 L8.94 21.74 Q8.12 23.11 9.49 23.93 L9.71 24.07 Q11.08 24.89 11.9 23.52 L12.65 22.28 Q13.06 21.59 13.85 21.48 L17.66 20.94 Q19.24 20.71 19.02 19.13 Z"/>
    <path class="ko" d="M18.91 19.09 Q17.78 20.22 18.91 21.35 L21.65 24.09 Q22.78 25.22 23.91 24.09 L24.09 23.91 Q25.22 22.78 24.09 21.65 L21.35 18.91 Q20.22 17.78 19.09 18.91 Z"/>
    <circle class="ko" cx="19.6" cy="12.6" r="3"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s" d="M10 4 H38 A6 6 0 0 1 44 10 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V10 A6 6 0 0 1 10 4 Z"/>
    <path class="s lt" d="M27.6 9 H37.4 A1.6 1.6 0 0 1 39 10.6 V37.4 A1.6 1.6 0 0 1 37.4 39 H27.6 A1.6 1.6 0 0 1 26 37.4 V10.6 A1.6 1.6 0 0 1 27.6 9 Z"/>
    </g>
    <g data-part="person">
    <path d="M19 19 L15.4 27 L21 31 L19 37.6 M15.4 27 L12 33 L8.4 33 M19 19 L12 20 L9.6 24 M19 19 L24 24"/>
    <circle class="dot" cx="19.6" cy="12.6" r="2.55"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { door: null, person: null },
  motion: [
    { verb: "slide", part: "person", by: [4, 0], hold: 90, sfx: "alert" },
  ],
};
