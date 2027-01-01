// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pill-bottle-user", label: "Pill bottle user", group: "Care actions", story: "Pills rattle, face nods", color: "#FF8A3D", accent: "#20C997", accent2: "#4A90FF",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 1: [68.6, 7.4], 2: [14.6, 6.2] },
  parts: { base: null, all: "base", cap: "all", jar: "all", mark: null, face: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "shaker", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
