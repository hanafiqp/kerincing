// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gauge-x", label: "Gauge x", group: "Chart actions", story: "Needle swings, x shakes no", color: "#FF5F57", accent: "#FFC83D", accent2: "#FFC83D",
  body: "metal", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z" fill="#D13C35" transform="translate(0 2)"/>
    <path d="M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z" fill="#FF5F57"/>
    <path d="M9.5 30 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H11.5 A2 2 0 0 1 9.5 30.5 Z" fill="#FFF3E6"/>
    <path d="M34.25 19.75 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H33 V30 A9 9 0 0 0 30.4 23.6 Z" fill="#FFC83D"/>
    <path class="dt" d="M13 27.5 H15.5 M17 20.5 L18.6 22.3 M24 18.5 V20.8" fill="none" stroke="#D13C35" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="needle">
    <path d="M21.70 28.78 L28.59 18.39 A1.4 1.4 0 0 1 31.06 19.71 L26.30 31.22 Z" fill="#3A4A7A"/>
    <circle cx="24" cy="30" r="3.8" fill="#3A4A7A"/>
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
    <path d="M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z"/>
    <path class="ko" d="M7.2 30 A16.8 16.8 0 0 1 40.8 30 A1.35 1.35 0 0 1 38.1 30 A14.1 14.1 0 0 0 9.9 30 A1.35 1.35 0 0 1 7.2 30 Z"/>
    <g data-part="needle">
    <path class="ko" d="M21.88 28.87 L27.55 20.56 A1.3 1.3 0 0 1 29.84 21.78 L26.12 31.13 Z"/>
    <circle class="ko" cx="24" cy="30" r="3.8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z"/>
    <path class="s lt" d="M9.5 30 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H11.5 A2 2 0 0 1 9.5 30.5 Z"/>
    <path class="s a2" d="M34.25 19.75 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H33 V30 A9 9 0 0 0 30.4 23.6 Z"/>
    <g data-part="needle">
    <path class="s" d="M21.70 28.78 L28.59 18.39 A1.4 1.4 0 0 1 31.06 19.71 L26.30 31.22 Z"/>
    <circle class="s" cx="24" cy="30" r="3.8"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [44.6, 7.4], 1: [15.2, 6.2], 2: "M32.86 21.97 L33.99 24.08 Q35.12 26.18 35.51 28.54 L35.96 31.3" },
  parts: { base: null, needle: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
