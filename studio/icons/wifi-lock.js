// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wifi-lock", label: "Wi-Fi lock", group: "Basic devices", story: "Waves pulse, lock snaps", color: "#1E9BF0", accent: "#FFC83D",
  body: "ui", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="far">
    <path class="sh" d="M3.2 15.19 A30.5 30.5 0 0 1 44.8 15.19 A3.7 3.7 0 0 1 39.75 20.61 A23.1 23.1 0 0 0 8.25 20.61 A3.7 3.7 0 0 1 3.2 15.19 Z" fill="#1272B8" transform="translate(0 1.4)"/>
    <path d="M3.2 15.19 A30.5 30.5 0 0 1 44.8 15.19 A3.7 3.7 0 0 1 39.75 20.61 A23.1 23.1 0 0 0 8.25 20.61 A3.7 3.7 0 0 1 3.2 15.19 Z" fill="#1E9BF0"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M11.52 24.12 A18.3 18.3 0 0 1 36.48 24.12 A3.7 3.7 0 0 1 31.43 29.53 A10.899999999999999 10.899999999999999 0 0 0 16.57 29.53 A3.7 3.7 0 0 1 11.52 24.12 Z" fill="#1272B8" transform="translate(0 1.4)"/>
    <path d="M11.52 24.12 A18.3 18.3 0 0 1 36.48 24.12 A3.7 3.7 0 0 1 31.43 29.53 A10.899999999999999 10.899999999999999 0 0 0 16.57 29.53 A3.7 3.7 0 0 1 11.52 24.12 Z" fill="#1E9BF0"/>
    </g>
    <g data-part="dot">
    <circle class="sh" cx="24" cy="38.9" r="4.7" fill="#1272B8"/>
    <circle cx="24" cy="37.5" r="4.7" fill="#1E9BF0"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M31.1 38 V31.6 A5.3 5.3 0 0 1 41.7 31.6 V38 H38.9 V31.6 A2.5 2.5 0 0 0 33.9 31.6 V38 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.1 38 V31.6 A5.3 5.3 0 0 1 41.7 31.6 V38 H38.9 V31.6 A2.5 2.5 0 0 0 33.9 31.6 V38 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M32 33.4 H40.8 A2.6 2.6 0 0 1 43.4 36 V41.2 A2.6 2.6 0 0 1 40.8 43.8 H32 A2.6 2.6 0 0 1 29.4 41.2 V36 A2.6 2.6 0 0 1 32 33.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M32 33.4 H40.8 A2.6 2.6 0 0 1 43.4 36 V41.2 A2.6 2.6 0 0 1 40.8 43.8 H32 A2.6 2.6 0 0 1 29.4 41.2 V36 A2.6 2.6 0 0 1 32 33.4 Z" fill="#FFC83D"/>
    <path d="M34.8 38.5 A1.6 1.6 0 1 0 38 38.5 A1.6 1.6 0 1 0 34.8 38.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="far">
    <path d="M3.2 15.19 A30.5 30.5 0 0 1 44.8 15.19 A3.7 3.7 0 0 1 39.75 20.61 A23.1 23.1 0 0 0 8.25 20.61 A3.7 3.7 0 0 1 3.2 15.19 Z"/>
    </g>
    <g data-part="mid">
    <path d="M11.52 24.12 A18.3 18.3 0 0 1 36.48 24.12 A3.7 3.7 0 0 1 31.43 29.53 A10.899999999999999 10.899999999999999 0 0 0 16.57 29.53 A3.7 3.7 0 0 1 11.52 24.12 Z"/>
    </g>
    <g data-part="dot">
    <circle cx="24" cy="37.5" r="4.7"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M31.1 38 V31.6 A5.3 5.3 0 0 1 41.7 31.6 V38 H38.9 V31.6 A2.5 2.5 0 0 0 33.9 31.6 V38 Z"/>
    <path d="M31.1 38 V31.6 A5.3 5.3 0 0 1 41.7 31.6 V38 H38.9 V31.6 A2.5 2.5 0 0 0 33.9 31.6 V38 Z"/>
    </g>
    <path class="gap" d="M32 33.4 H40.8 A2.6 2.6 0 0 1 43.4 36 V41.2 A2.6 2.6 0 0 1 40.8 43.8 H32 A2.6 2.6 0 0 1 29.4 41.2 V36 A2.6 2.6 0 0 1 32 33.4 Z"/>
    <path d="M32 33.4 H40.8 A2.6 2.6 0 0 1 43.4 36 V41.2 A2.6 2.6 0 0 1 40.8 43.8 H32 A2.6 2.6 0 0 1 29.4 41.2 V36 A2.6 2.6 0 0 1 32 33.4 Z"/>
    <path class="ko" d="M34.7 38.5 A1.7 1.7 0 1 0 38.1 38.5 A1.7 1.7 0 1 0 34.7 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="far">
    <path class="s" d="M3.2 15.19 A30.5 30.5 0 0 1 44.8 15.19 A3.7 3.7 0 0 1 39.75 20.61 A23.1 23.1 0 0 0 8.25 20.61 A3.7 3.7 0 0 1 3.2 15.19 Z"/>
    </g>
    <g data-part="mid">
    <path class="s" d="M11.52 24.12 A18.3 18.3 0 0 1 36.48 24.12 A3.7 3.7 0 0 1 31.43 29.53 A10.899999999999999 10.899999999999999 0 0 0 16.57 29.53 A3.7 3.7 0 0 1 11.52 24.12 Z"/>
    </g>
    <g data-part="dot">
    <circle class="s" cx="24" cy="37.5" r="4.7"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M32.4 35 V31.6 A4 4 0 0 1 40.4 31.6 V35"/>
    </g>
    <path class="s ac" d="M32 33.4 H40.8 A2.6 2.6 0 0 1 43.4 36 V41.2 A2.6 2.6 0 0 1 40.8 43.8 H32 A2.6 2.6 0 0 1 29.4 41.2 V36 A2.6 2.6 0 0 1 32 33.4 Z"/>
    <circle class="dot" cx="36.4" cy="38.5" r="1.4"/>
    </g>`,
  pen: { 0: "M3.81 19.35 L7.7 16.37 Q9.67 14.85 11.9 13.72 Q14.12 12.59 16.51 11.89 Q18.91 11.19 21.39 10.95 Q23.87 10.7 26.35 10.92 Q28.84 11.14 31.24 11.82 Q33.64 12.5 35.87 13.6 Q38.1 14.71 40.09 16.22 L44.2 19.34", 1: "M12.1 28.23 L15.46 25.75 Q16.51 24.97 17.69 24.4 Q18.87 23.84 20.16 23.6 L24 22.91 L27.84 23.6 Q29.13 23.84 30.31 24.4 Q31.49 24.97 32.54 25.75 L35.9 28.23", 4: [23, 6.2] },
  parts: { base: null, far: "base", mid: "base", dot: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "pop", scale: 1.08, origin: "50% 90%", sfx: "touch", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
