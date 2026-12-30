// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "face-sad", label: "Face sad", group: "Faces", story: "Sinks and sighs", color: "#6FB1FF",
  body: "creature", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#5688c9" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#6FB1FF"/>
    </g>
    <g data-part="eyes">
    <circle cx="16.4" cy="20.4" r="2.9" fill="#5B3306"/>
    <circle cx="31.6" cy="20.4" r="2.9" fill="#5B3306"/>
    </g>
    <g data-part="mouth">
    <path d="M16.73 33.8 L17.57 32.6 L18.6 31.57 L19.8 30.73 L21.13 30.11 L22.54 29.73 L24 29.6 L25.46 29.73 L26.87 30.11 L28.2 30.73 L29.4 31.57 L30.43 32.6 L31.27 33.8" fill="none" stroke="#5B3306" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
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
    <circle class="ko" cx="16.4" cy="20.4" r="2.9"/>
    <circle class="ko" cx="31.6" cy="20.4" r="2.9"/>
    </g>
    <g data-part="mouth">
    <path class="ko" d="M17.7 34.48 Q18.23 34.85 18.6 34.32 L18.65 34.25 Q18.98 33.79 19.38 33.38 L19.38 33.38 Q19.79 32.98 20.25 32.65 L20.25 32.65 Q20.72 32.32 21.24 32.08 L21.24 32.08 Q21.76 31.84 22.31 31.69 L22.31 31.69 Q22.86 31.54 23.43 31.49 L23.43 31.49 Q24 31.44 24.57 31.49 L24.57 31.49 Q25.14 31.54 25.69 31.69 L25.69 31.69 Q26.24 31.84 26.76 32.08 L26.76 32.08 Q27.28 32.32 27.75 32.65 L27.75 32.65 Q28.21 32.98 28.62 33.38 L28.62 33.38 Q29.02 33.79 29.35 34.25 L29.4 34.32 Q29.77 34.85 30.3 34.48 L32.11 33.21 Q32.78 32.75 32.31 32.08 L32.31 32.07 Q31.85 31.42 31.28 30.85 L31.15 30.72 Q30.58 30.15 29.93 29.69 L29.78 29.59 Q29.12 29.13 28.4 28.79 L28.23 28.71 Q27.5 28.37 26.73 28.17 L26.55 28.12 Q25.78 27.91 24.98 27.84 L24.8 27.83 Q24 27.76 23.2 27.83 L23.02 27.84 Q22.22 27.91 21.45 28.12 L21.27 28.17 Q20.5 28.37 19.77 28.71 L19.6 28.79 Q18.88 29.13 18.22 29.59 L18.07 29.69 Q17.42 30.15 16.85 30.72 L16.72 30.85 Q16.15 31.42 15.69 32.07 L15.69 32.08 Q15.22 32.75 15.89 33.21 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="eyes">
    <circle class="dot" cx="16.4" cy="20.4" r="2.46"/>
    <circle class="dot" cx="31.6" cy="20.4" r="2.46"/>
    </g>
    <g data-part="mouth">
    <path d="M16.73 33.8 L17.57 32.6 L18.6 31.57 L19.8 30.73 L21.13 30.11 L22.54 29.73 L24 29.6 L25.46 29.73 L26.87 30.11 L28.2 30.73 L29.4 31.57 L30.43 32.6 L31.27 33.8"/>
    </g>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { all: null, head: "all", eyes: "all", mouth: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 3], hold: 260, sfx: "wind" },
  ],
};
