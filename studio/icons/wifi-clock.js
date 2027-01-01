// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wifi-clock", label: "Wi-Fi clock", group: "Hardware", story: "Waves pulse, hands tick", color: "#1E9BF0", accent: "#B98CFF",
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
    <path class="sh" d="M27.4 35 A9 9 0 1 0 45.4 35 A9 9 0 1 0 27.4 35 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.4 35 A9 9 0 1 0 45.4 35 A9 9 0 1 0 27.4 35 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M37.5 35 A1.1 1.1 0 0 1 35.3 35 L35.3 30.32 A1.1 1.1 0 0 1 37.5 30.32 Z" fill="#fff"/>
    <path d="M35.89 35.97 A1.1 1.1 0 0 1 36.91 34.03 L40.33 35.83 A1.1 1.1 0 0 1 39.31 37.77 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M27.4 35 A9 9 0 1 0 45.4 35 A9 9 0 1 0 27.4 35 Z"/>
    <path d="M27.4 35 A9 9 0 1 0 45.4 35 A9 9 0 1 0 27.4 35 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.7 35 A1.3 1.3 0 0 1 35.1 35 L35.1 30.32 A1.3 1.3 0 0 1 37.7 30.32 Z"/>
    <path class="ko" d="M35.79 36.15 A1.3 1.3 0 0 1 37.01 33.85 L40.43 35.65 A1.3 1.3 0 0 1 39.21 37.95 Z"/>
    </g>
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
    <circle class="s ac" cx="36.4" cy="35" r="9"/>
    <g data-part="hands">
    <path d="M36.4 30.32 V35 L39.82 36.8"/>
    </g>
    </g>`,
  pen: { 0: "M3.81 19.35 L7.7 16.37 Q9.67 14.85 11.9 13.72 Q14.12 12.59 16.51 11.89 Q18.91 11.19 21.39 10.95 Q23.87 10.7 26.35 10.92 Q28.84 11.14 31.24 11.82 Q33.64 12.5 35.87 13.6 Q38.1 14.71 40.09 16.22 L44.2 19.34", 1: "M12.1 28.23 L15.46 25.75 Q16.51 24.97 17.69 24.4 Q18.87 23.84 20.16 23.6 L24 22.91 L27.84 23.6 Q29.13 23.84 30.31 24.4 Q31.49 24.97 32.54 25.75 L35.9 28.23", 3: [48.2, 6.2] },
  parts: { base: null, far: "base", mid: "base", dot: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "pop", scale: 1.08, origin: "50% 90%", sfx: "beep", part: "base" },
    { verb: "spin", part: "hands", pivot: [36.4, 35], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
