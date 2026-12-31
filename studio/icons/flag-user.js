// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flag-user", label: "Flag user", group: "Goals & flags", story: "Flag waves, face nods", color: "#FF5263", accent: "#20C997", accent2: "#8C99AA",
  body: "cloth", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="cloth">
    <path class="sh" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z" fill="#FF5263"/>
    </g>
    <g data-part="pole">
    <path class="sh" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z" fill="#6c768a" transform="translate(0 1.6)"/>
    <path d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z" fill="#8C99AA"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.68 42.58 V41.28 A6.24 6.24 0 0 1 33.92 35.56 H38.08 A6.24 6.24 0 0 1 44.32 41.28 V42.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.68 42.58 V41.28 A6.24 6.24 0 0 1 33.92 35.56 H38.08 A6.24 6.24 0 0 1 44.32 41.28 V42.58 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.71 29.58 A4.29 4.29 0 1 0 40.29 29.58 A4.29 4.29 0 1 0 31.71 29.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.71 29.58 A4.29 4.29 0 1 0 40.29 29.58 A4.29 4.29 0 1 0 31.71 29.58 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="cloth">
    <path class="gap" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    <path d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    </g>
    <g data-part="pole">
    <path class="gap" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    <path d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.68 42.58 V41.28 A6.24 6.24 0 0 1 33.92 35.56 H38.08 A6.24 6.24 0 0 1 44.32 41.28 V42.58 Z"/>
    <path d="M27.68 42.58 V41.28 A6.24 6.24 0 0 1 33.92 35.56 H38.08 A6.24 6.24 0 0 1 44.32 41.28 V42.58 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.71 29.58 A4.29 4.29 0 1 0 40.29 29.58 A4.29 4.29 0 1 0 31.71 29.58 Z"/>
    <path d="M31.71 29.58 A4.29 4.29 0 1 0 40.29 29.58 A4.29 4.29 0 1 0 31.71 29.58 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="cloth">
    <path class="s" d="M11 7 C17 3.6 22 4.6 26.4 7 C31 9.4 35.6 9.4 40.4 7.4 A1.8 1.8 0 0 1 43 9 V25.4 A3 3 0 0 1 41.2 28.2 C36 30.4 31 30.2 26.4 27.8 C22 25.6 17 25 11 28 Z"/>
    </g>
    <g data-part="pole">
    <path class="s a2" d="M8.4 3.4 H8.8 A3 3 0 0 1 11.8 6.4 V41.6 A3 3 0 0 1 8.8 44.6 H8.4 A3 3 0 0 1 5.4 41.6 V6.4 A3 3 0 0 1 8.4 3.4 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.68 42.58 V41.28 A6.24 6.24 0 0 1 33.92 35.56 H38.08 A6.24 6.24 0 0 1 44.32 41.28 V42.58 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.71 29.58 A4.29 4.29 0 1 0 40.29 29.58 A4.29 4.29 0 1 0 31.71 29.58 Z"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.3], 1: "M8.6 4.7 L8.6 43.3" },
  parts: { base: null, cloth: "base", pole: "base", mark: null, face: "mark" },
  motion: [
    { verb: "ring", part: "cloth", pivot: [9, 18], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
    { verb: "ring", part: "face", pivot: [36, 34], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
