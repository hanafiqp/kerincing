// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lime-slice", label: "Lime slice", group: "Snacks & sweets", story: "Squeeze it", color: "#2FC274", accent: "#FFBE2E",
  body: "plant", size: 0.1,
  glass: { front: ["lime"], back: ["drop"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lime">
    <path class="sh" d="M3 16 H45 A21 21 0 0 1 3 16 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M3 16 H45 A21 21 0 0 1 3 16 Z" fill="#2FC274"/>
    <path d="M8.6 19.6 H39.4 A15.6 15.6 0 0 1 8.6 19.6 Z" fill="#d1f2e0"/>
    <path d="M24 20 L24 33 M24 20 L14 29 M24 20 L34 29" fill="none" stroke="#2FC274" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="drop">
    <path class="sh" d="M24 38 C27 41 27 45 24 45.4 C21 45 21 41 24 38 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 38 C27 41 27 45 24 45.4 C21 45 21 41 24 38 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lime">
    <path class="gap" d="M3 16 H45 A21 21 0 0 1 3 16 Z"/>
    <path d="M3 16 H45 A21 21 0 0 1 3 16 Z"/>
    <path class="ko" d="M8.6 19.6 H39.4 A15.6 15.6 0 0 1 8.6 19.6 Z"/>
    <path class="ko" d="M23.9 20 Q22.6 20 22.6 21.3 L22.6 31.7 Q22.6 33 23.9 33 L24.1 33 Q25.4 33 25.4 31.7 L25.4 21.3 Q25.4 20 24.1 20 Z"/>
    <path class="ko" d="M23.93 19.92 Q23.06 18.96 22.09 19.83 L14.03 27.09 Q13.06 27.96 13.93 28.92 L14.07 29.08 Q14.94 30.04 15.91 29.17 L23.97 21.91 Q24.94 21.04 24.07 20.08 Z"/>
    <path class="ko" d="M23.93 20.08 Q23.06 21.04 24.03 21.91 L32.09 29.17 Q33.06 30.04 33.93 29.08 L34.07 28.92 Q34.94 27.96 33.97 27.09 L25.91 19.83 Q24.94 18.96 24.07 19.92 Z"/>
    </g>
    <g data-part="drop">
    <path class="gap" d="M24 38 C27 41 27 45 24 45.4 C21 45 21 41 24 38 Z"/>
    <path d="M24 38 C27 41 27 45 24 45.4 C21 45 21 41 24 38 Z"/>
    </g>`,
  line: `
    <g data-part="lime">
    <path class="s" d="M3 16 H45 A21 21 0 0 1 3 16 Z"/>
    <path class="s lt" d="M8.6 19.6 H39.4 A15.6 15.6 0 0 1 8.6 19.6 Z"/>
    <path d="M24 20 L24 33 M24 20 L14 29 M24 20 L34 29"/>
    </g>
    <g data-part="drop">
    <path class="s ac" d="M24 38 C27 41 27 45 24 45.4 C21 45 21 41 24 38 Z"/>
    </g>`,
  pen: { 0: [44, 7.4] },
  parts: { lime: null, drop: null },
  motion: [
    { verb: "press", part: "lime", depth: 2.6, sfx: "squish" },
    { verb: "slide", part: "drop", by: [0, 2], hold: 50, sfx: "none" },
  ],
};
