// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fuse-box", label: "Fuse box", group: "Home things", story: "Click, and the light is back", color: "#A3B1CC", accent: "#2FC274",
  body: "metal", size: 1,
  glass: { front: ["box"], back: [], top: ["switches"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z" fill="#A3B1CC"/>
    <path d="M13 37 L35 37" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="switches">
    <path class="sh" d="M13.4 11 H15.2 A2.4 2.4 0 0 1 17.6 13.4 V26.6 A2.4 2.4 0 0 1 15.2 29 H13.4 A2.4 2.4 0 0 1 11 26.6 V13.4 A2.4 2.4 0 0 1 13.4 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M13.4 11 H15.2 A2.4 2.4 0 0 1 17.6 13.4 V26.6 A2.4 2.4 0 0 1 15.2 29 H13.4 A2.4 2.4 0 0 1 11 26.6 V13.4 A2.4 2.4 0 0 1 13.4 11 Z" fill="#2FC274"/>
    <path class="sh" d="M23 11 H24.8 A2.4 2.4 0 0 1 27.2 13.4 V26.6 A2.4 2.4 0 0 1 24.8 29 H23 A2.4 2.4 0 0 1 20.6 26.6 V13.4 A2.4 2.4 0 0 1 23 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M23 11 H24.8 A2.4 2.4 0 0 1 27.2 13.4 V26.6 A2.4 2.4 0 0 1 24.8 29 H23 A2.4 2.4 0 0 1 20.6 26.6 V13.4 A2.4 2.4 0 0 1 23 11 Z" fill="#2FC274"/>
    <path class="sh" d="M32.6 11 H34.4 A2.4 2.4 0 0 1 36.8 13.4 V26.6 A2.4 2.4 0 0 1 34.4 29 H32.6 A2.4 2.4 0 0 1 30.2 26.6 V13.4 A2.4 2.4 0 0 1 32.6 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M32.6 11 H34.4 A2.4 2.4 0 0 1 36.8 13.4 V26.6 A2.4 2.4 0 0 1 34.4 29 H32.6 A2.4 2.4 0 0 1 30.2 26.6 V13.4 A2.4 2.4 0 0 1 32.6 11 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z"/>
    <path d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z"/>
    <path class="ko" d="M13 37.1 Q13 38.4 14.3 38.4 L33.7 38.4 Q35 38.4 35 37.1 L35 36.9 Q35 35.6 33.7 35.6 L14.3 35.6 Q13 35.6 13 36.9 Z"/>
    </g>
    <g data-part="switches">
    <path class="gap" d="M13.4 11 H15.2 A2.4 2.4 0 0 1 17.6 13.4 V26.6 A2.4 2.4 0 0 1 15.2 29 H13.4 A2.4 2.4 0 0 1 11 26.6 V13.4 A2.4 2.4 0 0 1 13.4 11 Z"/>
    <path d="M13.4 11 H15.2 A2.4 2.4 0 0 1 17.6 13.4 V26.6 A2.4 2.4 0 0 1 15.2 29 H13.4 A2.4 2.4 0 0 1 11 26.6 V13.4 A2.4 2.4 0 0 1 13.4 11 Z"/>
    <path class="gap" d="M23 11 H24.8 A2.4 2.4 0 0 1 27.2 13.4 V26.6 A2.4 2.4 0 0 1 24.8 29 H23 A2.4 2.4 0 0 1 20.6 26.6 V13.4 A2.4 2.4 0 0 1 23 11 Z"/>
    <path d="M23 11 H24.8 A2.4 2.4 0 0 1 27.2 13.4 V26.6 A2.4 2.4 0 0 1 24.8 29 H23 A2.4 2.4 0 0 1 20.6 26.6 V13.4 A2.4 2.4 0 0 1 23 11 Z"/>
    <path class="gap" d="M32.6 11 H34.4 A2.4 2.4 0 0 1 36.8 13.4 V26.6 A2.4 2.4 0 0 1 34.4 29 H32.6 A2.4 2.4 0 0 1 30.2 26.6 V13.4 A2.4 2.4 0 0 1 32.6 11 Z"/>
    <path d="M32.6 11 H34.4 A2.4 2.4 0 0 1 36.8 13.4 V26.6 A2.4 2.4 0 0 1 34.4 29 H32.6 A2.4 2.4 0 0 1 30.2 26.6 V13.4 A2.4 2.4 0 0 1 32.6 11 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z"/>
    <path d="M13 37 L35 37"/>
    </g>
    <g data-part="switches">
    <path class="s ac" d="M13.4 11 H15.2 A2.4 2.4 0 0 1 17.6 13.4 V26.6 A2.4 2.4 0 0 1 15.2 29 H13.4 A2.4 2.4 0 0 1 11 26.6 V13.4 A2.4 2.4 0 0 1 13.4 11 Z"/>
    <path class="s ac" d="M23 11 H24.8 A2.4 2.4 0 0 1 27.2 13.4 V26.6 A2.4 2.4 0 0 1 24.8 29 H23 A2.4 2.4 0 0 1 20.6 26.6 V13.4 A2.4 2.4 0 0 1 23 11 Z"/>
    <path class="s ac" d="M32.6 11 H34.4 A2.4 2.4 0 0 1 36.8 13.4 V26.6 A2.4 2.4 0 0 1 34.4 29 H32.6 A2.4 2.4 0 0 1 30.2 26.6 V13.4 A2.4 2.4 0 0 1 32.6 11 Z"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { box: null, switches: null },
  motion: [
    { verb: "slide", part: "switches", by: [0, 3], hold: 120, sfx: "click" },
  ],
};
