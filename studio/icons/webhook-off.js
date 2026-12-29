// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "webhook-off", label: "Webhook off", group: "Device actions", story: "Hook tugs, line strikes it out", color: "#EC4899", accent: "#FFC83D", accent2: "#5B6CFF",
  body: "ui", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="left">
    <path class="sh" d="M32.6 35.07 L19.2 41.37 A10.8 10.8 0 0 1 5.73 25.43 A2.8 2.8 0 0 1 10.33 28.63 A5.2 5.2 0 0 0 16.81 36.31 L30.22 30 A2.8 2.8 0 0 1 32.6 35.07 Z" fill="#C02C78" transform="translate(0 1.4)"/>
    <path d="M32.6 35.07 L19.2 41.37 A10.8 10.8 0 0 1 5.73 25.43 A2.8 2.8 0 0 1 10.33 28.63 A5.2 5.2 0 0 0 16.81 36.31 L30.22 30 A2.8 2.8 0 0 1 32.6 35.07 Z" fill="#EC4899"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M27.43 13.84 L39.78 22.89 A10.8 10.8 0 0 1 32.23 42.34 A2.8 2.8 0 0 1 32.84 36.77 A5.2 5.2 0 0 0 36.47 27.4 L24.12 18.36 A2.8 2.8 0 0 1 27.43 13.84 Z" fill="#C02C78" transform="translate(0 1.4)"/>
    <path d="M27.43 13.84 L39.78 22.89 A10.8 10.8 0 0 1 32.23 42.34 A2.8 2.8 0 0 1 32.84 36.77 A5.2 5.2 0 0 0 36.47 27.4 L24.12 18.36 A2.8 2.8 0 0 1 27.43 13.84 Z" fill="#EC4899"/>
    </g>
    <g data-part="up">
    <path class="sh" d="M11.99 29.18 L13.24 13.92 A10.8 10.8 0 0 1 33.76 10.18 A2.8 2.8 0 0 1 28.7 12.58 A5.2 5.2 0 0 0 18.82 14.38 L17.57 29.64 A2.8 2.8 0 0 1 11.99 29.18 Z" fill="#3D4CD1" transform="translate(0 1.4)"/>
    <path d="M11.99 29.18 L13.24 13.92 A10.8 10.8 0 0 1 33.76 10.18 A2.8 2.8 0 0 1 28.7 12.58 A5.2 5.2 0 0 0 18.82 14.38 L17.57 29.64 A2.8 2.8 0 0 1 11.99 29.18 Z" fill="#5B6CFF"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path data-part="left" d="M32.6 35.07 L19.2 41.37 A10.8 10.8 0 0 1 5.73 25.43 A2.8 2.8 0 0 1 10.33 28.63 A5.2 5.2 0 0 0 16.81 36.31 L30.22 30 A2.8 2.8 0 0 1 32.6 35.07 Z"/>
    <path data-part="right" d="M27.43 13.84 L39.78 22.89 A10.8 10.8 0 0 1 32.23 42.34 A2.8 2.8 0 0 1 32.84 36.77 A5.2 5.2 0 0 0 36.47 27.4 L24.12 18.36 A2.8 2.8 0 0 1 27.43 13.84 Z"/>
    <path data-part="up" d="M11.99 29.18 L13.24 13.92 A10.8 10.8 0 0 1 33.76 10.18 A2.8 2.8 0 0 1 28.7 12.58 A5.2 5.2 0 0 0 18.82 14.38 L17.57 29.64 A2.8 2.8 0 0 1 11.99 29.18 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="left" class="s" d="M32.6 35.07 L19.2 41.37 A10.8 10.8 0 0 1 5.73 25.43 A2.8 2.8 0 0 1 10.33 28.63 A5.2 5.2 0 0 0 16.81 36.31 L30.22 30 A2.8 2.8 0 0 1 32.6 35.07 Z"/>
    <path data-part="right" class="s" d="M27.43 13.84 L39.78 22.89 A10.8 10.8 0 0 1 32.23 42.34 A2.8 2.8 0 0 1 32.84 36.77 A5.2 5.2 0 0 0 36.47 27.4 L24.12 18.36 A2.8 2.8 0 0 1 27.43 13.84 Z"/>
    <path data-part="up" class="s a2" d="M11.99 29.18 L13.24 13.92 A10.8 10.8 0 0 1 33.76 10.18 A2.8 2.8 0 0 1 28.7 12.58 A5.2 5.2 0 0 0 18.82 14.38 L17.57 29.64 A2.8 2.8 0 0 1 11.99 29.18 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  parts: { base: null, left: "base", right: "base", up: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "remove", delay: 150 },
  ],
};
