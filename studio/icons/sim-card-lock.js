// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sim-card-lock", label: "SIM card lock", group: "Device states", story: "Card slots in, lock snaps", color: "#4A90FF", accent: "#FFC83D", accent2: "#FFBE2E",
  body: "plastic", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="all">
    <g data-part="card">
    <path class="sh" d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="chip">
    <path class="sh" d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z" fill="#FFBE2E"/>
    <path d="M24 22.4 L24 36.6 M15.4 29.4 L32.6 29.4" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="card">
    <path class="gap" d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z"/>
    <path d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z"/>
    </g>
    <g data-part="chip">
    <path class="gap" d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z"/>
    <path d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z"/>
    <path class="ko" d="M23.9 22.4 Q22.6 22.4 22.6 23.7 L22.6 35.3 Q22.6 36.6 23.9 36.6 L24.1 36.6 Q25.4 36.6 25.4 35.3 L25.4 23.7 Q25.4 22.4 24.1 22.4 Z"/>
    <path class="ko" d="M15.4 29.5 Q15.4 30.8 16.7 30.8 L31.3 30.8 Q32.6 30.8 32.6 29.5 L32.6 29.3 Q32.6 28 31.3 28 L16.7 28 Q15.4 28 15.4 29.3 Z"/>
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
    <g data-part="card">
    <path class="s" d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z"/>
    </g>
    <g data-part="chip">
    <path class="s a2" d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z"/>
    <path d="M24 22.4 L24 36.6 M15.4 29.4 L32.6 29.4"/>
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
  pen: { 0: [21.8, 7.4] },
  parts: { base: null, all: "base", card: "all", chip: "all", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "latch", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
