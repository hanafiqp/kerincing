// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "grid-lock", label: "Grid lock", group: "Lists & layers", story: "Tiles pop, lock snaps", color: "#4C7DFF", accent: "#FFC83D", accent2: "#FFC933",
  body: "ui", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tl">
    <path class="sh" d="M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z" fill="#3a5fc2" transform="translate(0 1.4)"/>
    <path d="M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z" fill="#4C7DFF"/>
    </g>
    <g data-part="tr">
    <path class="sh" d="M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z" fill="#cca129" transform="translate(0 1.4)"/>
    <path d="M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z" fill="#FFC933"/>
    </g>
    <g data-part="br">
    <path class="sh" d="M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z" fill="#3a5fc2" transform="translate(0 1.4)"/>
    <path d="M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z" fill="#4C7DFF"/>
    </g>
    <g data-part="bl">
    <path class="sh" d="M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z" fill="#E3D3AA" transform="translate(0 1.4)"/>
    <path d="M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z" fill="#FFF6DF"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M29.7 38 V31.6 A5.3 5.3 0 0 1 40.3 31.6 V38 H37.5 V31.6 A2.5 2.5 0 0 0 32.5 31.6 V38 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M29.7 38 V31.6 A5.3 5.3 0 0 1 40.3 31.6 V38 H37.5 V31.6 A2.5 2.5 0 0 0 32.5 31.6 V38 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M30.6 33.4 H39.4 A2.6 2.6 0 0 1 42 36 V41.2 A2.6 2.6 0 0 1 39.4 43.8 H30.6 A2.6 2.6 0 0 1 28 41.2 V36 A2.6 2.6 0 0 1 30.6 33.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.6 33.4 H39.4 A2.6 2.6 0 0 1 42 36 V41.2 A2.6 2.6 0 0 1 39.4 43.8 H30.6 A2.6 2.6 0 0 1 28 41.2 V36 A2.6 2.6 0 0 1 30.6 33.4 Z" fill="#FFC83D"/>
    <path d="M33.4 38.5 A1.6 1.6 0 1 0 36.6 38.5 A1.6 1.6 0 1 0 33.4 38.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="tl">
    <path d="M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z"/>
    </g>
    <g data-part="tr">
    <path class="t2" d="M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z"/>
    </g>
    <g data-part="br">
    <path d="M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z"/>
    </g>
    <g data-part="bl">
    <path class="t2" d="M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M29.7 38 V31.6 A5.3 5.3 0 0 1 40.3 31.6 V38 H37.5 V31.6 A2.5 2.5 0 0 0 32.5 31.6 V38 Z"/>
    <path d="M29.7 38 V31.6 A5.3 5.3 0 0 1 40.3 31.6 V38 H37.5 V31.6 A2.5 2.5 0 0 0 32.5 31.6 V38 Z"/>
    </g>
    <path class="gap" d="M30.6 33.4 H39.4 A2.6 2.6 0 0 1 42 36 V41.2 A2.6 2.6 0 0 1 39.4 43.8 H30.6 A2.6 2.6 0 0 1 28 41.2 V36 A2.6 2.6 0 0 1 30.6 33.4 Z"/>
    <path d="M30.6 33.4 H39.4 A2.6 2.6 0 0 1 42 36 V41.2 A2.6 2.6 0 0 1 39.4 43.8 H30.6 A2.6 2.6 0 0 1 28 41.2 V36 A2.6 2.6 0 0 1 30.6 33.4 Z"/>
    <path class="ko" d="M33.3 38.5 A1.7 1.7 0 1 0 36.7 38.5 A1.7 1.7 0 1 0 33.3 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="tl">
    <path class="s" d="M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z"/>
    </g>
    <g data-part="tr">
    <path class="s a2" d="M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z"/>
    </g>
    <g data-part="br">
    <path class="s" d="M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z"/>
    </g>
    <g data-part="bl">
    <path class="s lt" d="M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31 35 V31.6 A4 4 0 0 1 39 31.6 V35"/>
    </g>
    <path class="s ac" d="M30.6 33.4 H39.4 A2.6 2.6 0 0 1 42 36 V41.2 A2.6 2.6 0 0 1 39.4 43.8 H30.6 A2.6 2.6 0 0 1 28 41.2 V36 A2.6 2.6 0 0 1 30.6 33.4 Z"/>
    <circle class="dot" cx="35" cy="38.5" r="1.4"/>
    </g>`,
  pen: { 0: [14, 6.2], 1: [14, 6.2] },
  parts: { base: null, tl: "base", tr: "base", br: "base", bl: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "pop", part: "tl", scale: 1.16, tone: "pop" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
