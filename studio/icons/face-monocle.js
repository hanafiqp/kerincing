// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-monocle", label: "Face monocle", group: "Faces", story: "Raises one eyebrow", color: "#FFC533", accent: "#B9743F",
  body: "creature", size: 1,
  glass: { front: ["head"], back: ["glass"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="21.6" r="2.4" fill="#5B3306"/>
    <circle cx="31.6" cy="21.6" r="2.4" fill="#5B3306"/>
    </g>
    <g data-part="brows">
    <path d="M27 10.14 L28.1 9.13 L29.41 8.41 L30.85 8.05 L32.35 8.05 L33.79 8.41 L35.1 9.13 L36.2 10.14" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="mouth">
    <path d="M17.6 33.4 L30.4 33.4" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="glass">
    <path class="sh" d="M24 21.6 A7.6 7.6 0 1 0 39.2 21.6 A7.6 7.6 0 1 0 24 21.6 Z M31.6 16.6 A5 5 0 1 1 31.6 26.6 A5 5 0 1 1 31.6 16.6 Z" fill="#8d5b3b" transform="translate(0 1.6)"/>
    <path d="M24 21.6 A7.6 7.6 0 1 0 39.2 21.6 A7.6 7.6 0 1 0 24 21.6 Z M31.6 16.6 A5 5 0 1 1 31.6 26.6 A5 5 0 1 1 31.6 16.6 Z" fill="#B9743F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="21.6" r="2.4"/>
    <circle class="ko" cx="31.6" cy="21.6" r="2.4"/>
    </g>
    <g data-part="brows">
    <path class="ko" d="M27.82 11.03 Q28.25 11.49 28.72 11.06 L28.8 10.98 Q29.18 10.63 29.63 10.38 L29.63 10.38 Q30.08 10.14 30.58 10.01 L30.58 10.01 Q31.08 9.88 31.6 9.88 L31.6 9.88 Q32.12 9.88 32.62 10.01 L32.62 10.01 Q33.12 10.14 33.57 10.38 L33.57 10.38 Q34.02 10.63 34.4 10.98 L34.48 11.06 Q34.95 11.49 35.38 11.03 L36.86 9.43 Q37.45 8.8 36.81 8.21 L36.77 8.17 Q36.18 7.63 35.48 7.24 L35.17 7.07 Q34.47 6.69 33.69 6.49 L33.35 6.41 Q32.58 6.21 31.78 6.21 L31.42 6.21 Q30.62 6.21 29.85 6.41 L29.51 6.49 Q28.73 6.69 28.03 7.07 L27.72 7.24 Q27.02 7.63 26.43 8.17 L26.39 8.21 Q25.75 8.8 26.34 9.43 Z"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M17.6 33.54 Q17.6 35.24 19.3 35.24 L28.7 35.24 Q30.4 35.24 30.4 33.54 L30.4 33.26 Q30.4 31.56 28.7 31.56 L19.3 31.56 Q17.6 31.56 17.6 33.26 Z"/>
    </g>
    <g data-part="glass">
    <path class="gap" d="M24 21.6 A7.6 7.6 0 1 0 39.2 21.6 A7.6 7.6 0 1 0 24 21.6 Z M31.6 16.6 A5 5 0 1 1 31.6 26.6 A5 5 0 1 1 31.6 16.6 Z"/>
    <path d="M24 21.6 A7.6 7.6 0 1 0 39.2 21.6 A7.6 7.6 0 1 0 24 21.6 Z M31.6 16.6 A5 5 0 1 1 31.6 26.6 A5 5 0 1 1 31.6 16.6 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="21.6" r="2.04"/>
    <circle class="dot" cx="31.6" cy="21.6" r="2.04"/>
    </g>
    <g data-part="brows">
    <path d="M27 10.14 L28.1 9.13 L29.41 8.41 L30.85 8.05 L32.35 8.05 L33.79 8.41 L35.1 9.13 L36.2 10.14"/>
    </g>
    <g data-part="mouth">
    <path d="M17.6 33.4 L30.4 33.4"/>
    </g>
    <g data-part="glass">
    <path class="s ac" d="M24 21.6 A7.6 7.6 0 1 0 39.2 21.6 A7.6 7.6 0 1 0 24 21.6 Z M31.6 16.6 A5 5 0 1 1 31.6 26.6 A5 5 0 1 1 31.6 16.6 Z"/>
    </g>`,
  parts: { head: null, eyes: null, brows: null, mouth: null, glass: null },
  motion: [
    { verb: "slide", part: "brows", by: [0, -2.4], hold: 220, sfx: "query" },
  ],
};
