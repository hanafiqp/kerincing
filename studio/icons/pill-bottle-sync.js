// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pill-bottle-sync", label: "Pill bottle sync", group: "Care actions", story: "Pills rattle, arrows turn", color: "#FF8A3D", accent: "#16C1C8", accent2: "#4A90FF",
  body: "plastic", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="all">
    <g data-part="cap">
    <path class="sh" d="M11 3.4 H37 A3 3 0 0 1 40 6.4 V10.4 A3 3 0 0 1 37 13.4 H11 A3 3 0 0 1 8 10.4 V6.4 A3 3 0 0 1 11 3.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M11 3.4 H37 A3 3 0 0 1 40 6.4 V10.4 A3 3 0 0 1 37 13.4 H11 A3 3 0 0 1 8 10.4 V6.4 A3 3 0 0 1 11 3.4 Z" fill="#4A90FF"/>
    </g>
    <g data-part="jar">
    <path class="sh" d="M11 15 H37 V41 A3.4 3.4 0 0 1 33.6 44.4 H14.4 A3.4 3.4 0 0 1 11 41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11 15 H37 V41 A3.4 3.4 0 0 1 33.6 44.4 H14.4 A3.4 3.4 0 0 1 11 41 Z" fill="#FF8A3D"/>
    <path d="M11.4 21.6 H36.6 A0.4 0.4 0 0 1 37 22 V36.2 A0.4 0.4 0 0 1 36.6 36.6 H11.4 A0.4 0.4 0 0 1 11 36.2 V22 A0.4 0.4 0 0 1 11.4 21.6 Z" fill="#ffe5d4"/>
    <path d="M24 25 L24 33 M20 29 L28 29" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="cap">
    <path class="gap" d="M11 3.4 H37 A3 3 0 0 1 40 6.4 V10.4 A3 3 0 0 1 37 13.4 H11 A3 3 0 0 1 8 10.4 V6.4 A3 3 0 0 1 11 3.4 Z"/>
    <path d="M11 3.4 H37 A3 3 0 0 1 40 6.4 V10.4 A3 3 0 0 1 37 13.4 H11 A3 3 0 0 1 8 10.4 V6.4 A3 3 0 0 1 11 3.4 Z"/>
    </g>
    <g data-part="jar">
    <path class="gap" d="M11 15 H37 V41 A3.4 3.4 0 0 1 33.6 44.4 H14.4 A3.4 3.4 0 0 1 11 41 Z"/>
    <path d="M11 15 H37 V41 A3.4 3.4 0 0 1 33.6 44.4 H14.4 A3.4 3.4 0 0 1 11 41 Z"/>
    <path class="ko" d="M11.4 21.6 H36.6 A0.4 0.4 0 0 1 37 22 V36.2 A0.4 0.4 0 0 1 36.6 36.6 H11.4 A0.4 0.4 0 0 1 11 36.2 V22 A0.4 0.4 0 0 1 11.4 21.6 Z"/>
    <path d="M23.9 25 Q22.6 25 22.6 26.3 L22.6 31.7 Q22.6 33 23.9 33 L24.1 33 Q25.4 33 25.4 31.7 L25.4 26.3 Q25.4 25 24.1 25 Z"/>
    <path d="M20 29.1 Q20 30.4 21.3 30.4 L26.7 30.4 Q28 30.4 28 29.1 L28 28.9 Q28 27.6 26.7 27.6 L21.3 27.6 Q20 27.6 20 28.9 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="cap">
    <path class="s a2" d="M11 3.4 H37 A3 3 0 0 1 40 6.4 V10.4 A3 3 0 0 1 37 13.4 H11 A3 3 0 0 1 8 10.4 V6.4 A3 3 0 0 1 11 3.4 Z"/>
    </g>
    <g data-part="jar">
    <path class="s" d="M11 15 H37 V41 A3.4 3.4 0 0 1 33.6 44.4 H14.4 A3.4 3.4 0 0 1 11 41 Z"/>
    <path class="s lt" d="M11.4 21.6 H36.6 A0.4 0.4 0 0 1 37 22 V36.2 A0.4 0.4 0 0 1 36.6 36.6 H11.4 A0.4 0.4 0 0 1 11 36.2 V22 A0.4 0.4 0 0 1 11.4 21.6 Z"/>
    <path d="M24 25 L24 33 M20 29 L28 29"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 1: [67.4, 7.4], 2: [14.6, 6.2] },
  parts: { base: null, all: "base", cap: "all", jar: "all", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "shaker", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
