// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flag-warning", label: "Flag warning", group: "Goals & flags", story: "Flag waves, warning wobbles", color: "#FF5263", accent: "#FFC83D", accent2: "#8C99AA",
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
    <path class="sh" d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.3 34 A8.7 8.7 0 1 0 44.7 34 A8.7 8.7 0 1 0 27.3 34 Z" fill="#FFC83D"/>
    <path d="M34.55 29.8 A1.45 1.45 0 0 1 37.45 29.8 L37.45 34.7 A1.45 1.45 0 0 1 34.55 34.7 Z" fill="#fff"/>
    <path d="M34.32 38 A1.68 1.68 0 1 0 37.68 38 A1.68 1.68 0 1 0 34.32 38 Z" fill="#fff"/>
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
    <path class="ko" d="M34.55 29.8 A1.45 1.45 0 0 1 37.45 29.8 L37.45 34.7 A1.45 1.45 0 0 1 34.55 34.7 Z"/>
    <path class="ko" d="M34.32 38 A1.68 1.68 0 1 0 37.68 38 A1.68 1.68 0 1 0 34.32 38 Z"/>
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
    <path d="M36 29.8 L36 34.7"/>
    <circle class="dot" cx="36" cy="38" r="1.4"/>
    </g>`,
  pen: { 0: [36.2, 7.3], 1: "M8.6 4.7 L8.6 43.3" },
  parts: { base: null, cloth: "base", pole: "base", mark: null },
  motion: [
    { verb: "ring", part: "cloth", pivot: [9, 18], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
    { verb: "ring", part: "mark", pivot: [36, 34], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
