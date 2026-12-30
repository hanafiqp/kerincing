// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pacifier", label: "Pacifier", group: "Baby", story: "Pops in and out", color: "#FF5C93", accent: "#4A90FF",
  body: "rubber", size: 0.1,
  glass: { front: ["shield"], back: ["ring", "teat"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ring">
    <path class="sh" d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z" fill="#4A90FF"/>
    </g>
    <g data-part="shield">
    <path class="sh" d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z" fill="#FF5C93"/>
    <circle cx="15.4" cy="23" r="1.8" fill="#fff"/>
    <circle cx="32.6" cy="23" r="1.8" fill="#fff"/>
    </g>
    <g data-part="teat">
    <path class="sh" d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ring">
    <path class="gap" d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z"/>
    <path d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z"/>
    </g>
    <g data-part="shield">
    <path class="gap" d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z"/>
    <path d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z"/>
    <circle class="ko" cx="15.4" cy="23" r="1.8"/>
    <circle class="ko" cx="32.6" cy="23" r="1.8"/>
    </g>
    <g data-part="teat">
    <path class="gap" d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z"/>
    <path d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ring">
    <path class="s ac" d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z"/>
    </g>
    <g data-part="shield">
    <path class="s" d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z"/>
    <circle class="dot" cx="15.4" cy="23" r="1.53"/>
    <circle class="dot" cx="32.6" cy="23" r="1.53"/>
    </g>
    <g data-part="teat">
    <path class="s ac" d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z"/>
    </g>
    </g>`,
  pen: { 0: "M25.25 28.57 L25.61 28.64 Q26.26 28.78 26.87 29.05 Q27.48 29.33 28.02 29.71 Q28.57 30.1 29.03 30.58 Q29.49 31.06 29.85 31.62 Q30.22 32.18 30.47 32.8 Q30.71 33.42 30.84 34.08 Q30.97 34.73 30.97 35.4 Q30.97 36.07 30.84 36.72 Q30.71 37.38 30.47 38 Q30.22 38.62 29.85 39.18 Q29.49 39.74 29.03 40.22 Q28.57 40.7 28.02 41.09 Q27.48 41.47 26.87 41.75 Q26.26 42.02 25.61 42.18 Q24.96 42.33 24.3 42.35 L24.22 42.36 Q23.48 42.38 22.75 42.23 L22.39 42.16 Q21.74 42.02 21.13 41.75 Q20.52 41.47 19.98 41.09 Q19.43 40.7 18.97 40.22 Q18.51 39.74 18.15 39.18 Q17.78 38.62 17.53 38 Q17.29 37.38 17.16 36.72 Q17.03 36.07 17.03 35.4 Q17.03 34.73 17.16 34.08 Q17.29 33.42 17.53 32.8 Q17.78 32.18 18.15 31.62 Q18.51 31.06 18.97 30.58 Q19.43 30.1 19.98 29.71 Q20.52 29.33 21.13 29.05 Q21.74 28.78 22.39 28.62 Q23.04 28.47 23.7 28.45 L23.78 28.44 Q24.52 28.42 25.25 28.57 Z", 1: [30.2, 6.2] },
  parts: { all: null, ring: "all", shield: "all", teat: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 3], hold: 50, sfx: "pop" },
  ],
};
