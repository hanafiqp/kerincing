// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "garage-lock", label: "Garage lock", group: "Building actions", story: "Door rolls up, lock snaps", color: "#4A90FF", accent: "#FFC83D", accent2: "#FF5263",
  body: "metal", size: 5,
  glass: { front: ["mark"], back: ["base"], top: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="body">
    <path class="sh" d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z" fill="#4A90FF"/>
    <path d="M10 22.4 L38 22.4" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z" fill="#FF5263"/>
    <path class="sh" d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z" fill="#FF5263"/>
    <path class="sh" d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z" fill="#FF5263"/>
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
    <g data-part="body">
    <path class="gap" d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z"/>
    <path d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z"/>
    <path class="ko" d="M10 22.5 Q10 23.8 11.3 23.8 L36.7 23.8 Q38 23.8 38 22.5 L38 22.3 Q38 21 36.7 21 L11.3 21 Q10 21 10 22.3 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z"/>
    <path d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z"/>
    <path class="gap" d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z"/>
    <path d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z"/>
    <path class="gap" d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z"/>
    <path d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z"/>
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
    <g data-part="body">
    <path class="s" d="M3.6 19 L22.4 6.6 A2.8 2.8 0 0 1 25.6 6.6 L44.4 19 V41.4 A2.6 2.6 0 0 1 41.8 44 H6.2 A2.6 2.6 0 0 1 3.6 41.4 Z"/>
    <path d="M10 22.4 L38 22.4"/>
    </g>
    <g data-part="top">
    <path class="s a2" d="M14 34 L16.6 28 H31.4 L34 34 V41 H14 Z"/>
    <path class="s a2" d="M14 41 A3.4 3.4 0 1 0 20.8 41 A3.4 3.4 0 1 0 14 41 Z"/>
    <path class="s a2" d="M27.2 41 A3.4 3.4 0 1 0 34 41 A3.4 3.4 0 1 0 27.2 41 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [38, 7.4] },
  parts: { base: null, body: "base", top: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "latch", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
