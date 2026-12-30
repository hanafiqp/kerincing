// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flag-check", label: "Flag check", group: "Basic places & time", story: "Flag waves, check lands", color: "#FF5263", accent: "#2FC274", accent2: "#8C99AA",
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
    <path class="sh" d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z" fill="#2FC274"/>
    <path d="M31.07 35.33 A1.45 1.45 0 0 1 33.13 33.27 L35.73 35.87 A1.45 1.45 0 0 1 33.67 37.93 Z" fill="#fff"/>
    <path d="M35.77 37.88 A1.45 1.45 0 0 1 33.63 35.92 L38.83 30.22 A1.45 1.45 0 0 1 40.97 32.18 Z" fill="#fff"/>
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
    <path class="gap" d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z"/>
    <path d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z"/>
    <path class="ko" d="M31.07 35.33 A1.45 1.45 0 0 1 33.13 33.27 L35.73 35.87 A1.45 1.45 0 0 1 33.67 37.93 Z"/>
    <path class="ko" d="M35.77 37.88 A1.45 1.45 0 0 1 33.63 35.92 L38.83 30.22 A1.45 1.45 0 0 1 40.97 32.18 Z"/>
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
    <circle class="s ac" cx="36" cy="34" r="8.7"/>
    <path d="M32.1 34.3 L34.7 36.9 L39.9 31.2"/>
    </g>`,
  pen: { 0: [36.2, 7.3], 1: "M8.6 4.7 L8.6 43.3" },
  parts: { base: null, cloth: "base", pole: "base", mark: null },
  motion: [
    { verb: "ring", part: "cloth", pivot: [9, 18], amp: 7, cycles: 2, tone: "none", sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
