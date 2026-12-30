// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-smile", label: "Face smile", group: "Faces", story: "Blinks and beams", color: "#FFC533",
  body: "creature", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c19732" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFC533"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="19.4" r="2.9" fill="#5B3306"/>
    <circle cx="31.6" cy="19.4" r="2.9" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M15.48 29.97 L16.38 31.5 L17.55 32.84 L18.95 33.93 L20.53 34.74 L22.23 35.23 L24 35.4 L25.77 35.23 L27.47 34.74 L29.05 33.93 L30.45 32.84 L31.62 31.5 L32.52 29.97" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="ko" cx="16.4" cy="19.4" r="2.9"/>
    <circle class="ko" cx="31.6" cy="19.4" r="2.9"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M14.74 30.41 Q13.9 30.9 14.39 31.74 L14.48 31.89 Q14.88 32.58 15.41 33.18 L15.76 33.58 Q16.28 34.18 16.91 34.67 L17.33 34.99 Q17.96 35.48 18.67 35.85 L19.14 36.09 Q19.85 36.45 20.62 36.67 L21.12 36.82 Q21.89 37.04 22.68 37.12 L23.2 37.17 Q24 37.24 24.8 37.17 L25.32 37.12 Q26.11 37.04 26.88 36.82 L27.38 36.67 Q28.15 36.45 28.86 36.09 L29.33 35.85 Q30.04 35.48 30.67 34.99 L31.09 34.67 Q31.72 34.18 32.24 33.58 L32.59 33.18 Q33.12 32.58 33.52 31.89 L33.61 31.74 Q34.1 30.9 33.26 30.41 L31.63 29.45 Q30.94 29.04 30.53 29.73 L30.49 29.81 Q30.13 30.42 29.66 30.96 L29.66 30.96 Q29.19 31.5 28.62 31.93 L28.62 31.93 Q28.06 32.37 27.42 32.7 L27.42 32.7 Q26.79 33.02 26.1 33.22 L26.1 33.22 Q25.42 33.42 24.71 33.49 L24.71 33.49 Q24 33.56 23.29 33.49 L23.29 33.49 Q22.58 33.42 21.9 33.22 L21.9 33.22 Q21.21 33.02 20.58 32.7 L20.58 32.7 Q19.94 32.37 19.38 31.93 L19.38 31.93 Q18.81 31.5 18.34 30.96 L18.34 30.96 Q17.87 30.42 17.51 29.81 L17.47 29.73 Q17.06 29.04 16.37 29.45 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="19.4" r="2.46"/>
    <circle class="dot" cx="31.6" cy="19.4" r="2.46"/>
    </g>
    <g data-part="mouth">
    <path d="M15.48 29.97 L16.38 31.5 L17.55 32.84 L18.95 33.93 L20.53 34.74 L22.23 35.23 L24 35.4 L25.77 35.23 L27.47 34.74 L29.05 33.93 L30.45 32.84 L31.62 31.5 L32.52 29.97"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 7, cycles: 2, tone: "none", sfx: "success" },
    { verb: "open", part: "eyes", hinge: [24, 19.4], mode: "fold", fold: 0.15, hold: 30, material: "soft", sfx: "none", delay: 120 },
  ],
};
