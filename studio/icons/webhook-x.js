// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "webhook-x", label: "Webhook x", group: "Device actions", story: "Hook tugs, x shakes no", color: "#EC4899", accent: "#FFC83D", accent2: "#5B6CFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path data-part="left" d="M32.6 35.07 L19.2 41.37 A10.8 10.8 0 0 1 5.73 25.43 A2.8 2.8 0 0 1 10.33 28.63 A5.2 5.2 0 0 0 16.81 36.31 L30.22 30 A2.8 2.8 0 0 1 32.6 35.07 Z"/>
    <path data-part="right" d="M27.43 13.84 L39.78 22.89 A10.8 10.8 0 0 1 32.23 42.34 A2.8 2.8 0 0 1 32.84 36.77 A5.2 5.2 0 0 0 36.47 27.4 L24.12 18.36 A2.8 2.8 0 0 1 27.43 13.84 Z"/>
    <path data-part="up" d="M11.99 29.18 L13.24 13.92 A10.8 10.8 0 0 1 33.76 10.18 A2.8 2.8 0 0 1 28.7 12.58 A5.2 5.2 0 0 0 18.82 14.38 L17.57 29.64 A2.8 2.8 0 0 1 11.99 29.18 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="left" class="s" d="M32.6 35.07 L19.2 41.37 A10.8 10.8 0 0 1 5.73 25.43 A2.8 2.8 0 0 1 10.33 28.63 A5.2 5.2 0 0 0 16.81 36.31 L30.22 30 A2.8 2.8 0 0 1 32.6 35.07 Z"/>
    <path data-part="right" class="s" d="M27.43 13.84 L39.78 22.89 A10.8 10.8 0 0 1 32.23 42.34 A2.8 2.8 0 0 1 32.84 36.77 A5.2 5.2 0 0 0 36.47 27.4 L24.12 18.36 A2.8 2.8 0 0 1 27.43 13.84 Z"/>
    <path data-part="up" class="s a2" d="M11.99 29.18 L13.24 13.92 A10.8 10.8 0 0 1 33.76 10.18 A2.8 2.8 0 0 1 28.7 12.58 A5.2 5.2 0 0 0 18.82 14.38 L17.57 29.64 A2.8 2.8 0 0 1 11.99 29.18 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  parts: { base: null, left: "base", right: "base", up: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
