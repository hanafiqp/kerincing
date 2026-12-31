// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flag-clock", label: "Flag clock", group: "Goals & flags", story: "Flag waves, hands tick", color: "#FF5263", accent: "#B98CFF", accent2: "#8C99AA",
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
    <path class="sh" d="M27 34 A9 9 0 1 0 45 34 A9 9 0 1 0 27 34 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27 34 A9 9 0 1 0 45 34 A9 9 0 1 0 27 34 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M37.1 34 A1.1 1.1 0 0 1 34.9 34 L34.9 29.32 A1.1 1.1 0 0 1 37.1 29.32 Z" fill="#fff"/>
    <path d="M35.49 34.97 A1.1 1.1 0 0 1 36.51 33.03 L39.93 34.83 A1.1 1.1 0 0 1 38.91 36.77 Z" fill="#fff"/>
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
    <path class="gap" d="M27 34 A9 9 0 1 0 45 34 A9 9 0 1 0 27 34 Z"/>
    <path d="M27 34 A9 9 0 1 0 45 34 A9 9 0 1 0 27 34 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.3 34 A1.3 1.3 0 0 1 34.7 34 L34.7 29.32 A1.3 1.3 0 0 1 37.3 29.32 Z"/>
    <path class="ko" d="M35.39 35.15 A1.3 1.3 0 0 1 36.61 32.85 L40.03 34.65 A1.3 1.3 0 0 1 38.81 36.95 Z"/>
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
    <circle class="s ac" cx="36" cy="34" r="9"/>
    <g data-part="hands">
    <path d="M36 29.32 V34 L39.42 35.8"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.3], 1: "M8.6 4.7 L8.6 43.3", 2: [0.2, 6.2] },
  parts: { base: null, cloth: "base", pole: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", part: "cloth", pivot: [9, 18], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
    { verb: "spin", part: "hands", pivot: [36, 34], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
