// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dustpan", label: "Dustpan", group: "Home & furniture", story: "Sweeps it up", color: "#2FC274", accent: "#FF8A3D",
  body: "plastic", size: 0.6,
  glass: { front: ["pan"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M23.6 3 H24.4 A3.2 3.2 0 0 1 27.6 6.2 V19.8 A3.2 3.2 0 0 1 24.4 23 H23.6 A3.2 3.2 0 0 1 20.4 19.8 V6.2 A3.2 3.2 0 0 1 23.6 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M23.6 3 H24.4 A3.2 3.2 0 0 1 27.6 6.2 V19.8 A3.2 3.2 0 0 1 24.4 23 H23.6 A3.2 3.2 0 0 1 20.4 19.8 V6.2 A3.2 3.2 0 0 1 23.6 3 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="pan">
    <path class="sh" d="M13 19 H35 A3 3 0 0 1 38 21.4 L43 41 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41 L10 21.4 A3 3 0 0 1 13 19 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M13 19 H35 A3 3 0 0 1 38 21.4 L43 41 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41 L10 21.4 A3 3 0 0 1 13 19 Z" fill="#2FC274"/>
    <path d="M17 26 L15 38 M24 26 L24 38 M31 26 L33 38" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M23.6 3 H24.4 A3.2 3.2 0 0 1 27.6 6.2 V19.8 A3.2 3.2 0 0 1 24.4 23 H23.6 A3.2 3.2 0 0 1 20.4 19.8 V6.2 A3.2 3.2 0 0 1 23.6 3 Z"/>
    <path d="M23.6 3 H24.4 A3.2 3.2 0 0 1 27.6 6.2 V19.8 A3.2 3.2 0 0 1 24.4 23 H23.6 A3.2 3.2 0 0 1 20.4 19.8 V6.2 A3.2 3.2 0 0 1 23.6 3 Z"/>
    </g>
    <g data-part="pan">
    <path class="gap" d="M13 19 H35 A3 3 0 0 1 38 21.4 L43 41 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41 L10 21.4 A3 3 0 0 1 13 19 Z"/>
    <path d="M13 19 H35 A3 3 0 0 1 38 21.4 L43 41 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41 L10 21.4 A3 3 0 0 1 13 19 Z"/>
    <path class="ko" d="M16.88 25.98 Q15.4 25.73 15.16 27.21 L13.65 36.25 Q13.4 37.73 14.88 37.98 L15.12 38.02 Q16.6 38.27 16.84 36.79 L18.35 27.75 Q18.6 26.27 17.12 26.02 Z"/>
    <path class="ko" d="M23.88 26 Q22.38 26 22.38 27.5 L22.38 36.5 Q22.38 38 23.88 38 L24.12 38 Q25.62 38 25.62 36.5 L25.62 27.5 Q25.62 26 24.12 26 Z"/>
    <path class="ko" d="M30.88 26.02 Q29.4 26.27 29.65 27.75 L31.16 36.79 Q31.4 38.27 32.88 38.02 L33.12 37.98 Q34.6 37.73 34.35 36.25 L32.84 27.21 Q32.6 25.73 31.12 25.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M23.6 3 H24.4 A3.2 3.2 0 0 1 27.6 6.2 V19.8 A3.2 3.2 0 0 1 24.4 23 H23.6 A3.2 3.2 0 0 1 20.4 19.8 V6.2 A3.2 3.2 0 0 1 23.6 3 Z"/>
    </g>
    <g data-part="pan">
    <path class="s" d="M13 19 H35 A3 3 0 0 1 38 21.4 L43 41 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41 L10 21.4 A3 3 0 0 1 13 19 Z"/>
    <path d="M17 26 L15 38 M24 26 L24 38 M31 26 L33 38"/>
    </g>
    </g>`,
  pen: { 1: [27.8, 7.4] },
  parts: { all: null, handle: "all", pan: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 3], hold: 50, sfx: "rustle" },
  ],
};
