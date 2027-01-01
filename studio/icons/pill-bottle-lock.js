// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pill-bottle-lock", label: "Pill bottle lock", group: "Care actions", story: "Pills rattle, lock snaps", color: "#FF8A3D", accent: "#5B7CFF", accent2: "#4A90FF",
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
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#5B7CFF"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#5B7CFF"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 1: [67.4, 7.4], 2: [14.6, 6.2] },
  parts: { base: null, all: "base", cap: "all", jar: "all", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "shaker", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
