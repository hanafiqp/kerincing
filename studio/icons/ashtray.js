// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ashtray", label: "Ashtray", group: "Everyday things", story: "Best left empty", color: "#7C8DB5", accent: "#FF8A3D",
  body: "glass", size: 0.4,
  glass: { front: ["tray"], back: ["stub"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stub">
    <path class="sh" d="M15.41 18.23 L36.42 8.87 A2 2 -24 0 1 39.06 9.89 L40.45 12.99 A2 2 -24 0 1 39.43 15.63 L18.42 24.99 A2 2 -24 0 1 15.78 23.97 L14.4 20.87 A2 2 -24 0 1 15.41 18.23 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M15.41 18.23 L36.42 8.87 A2 2 -24 0 1 39.06 9.89 L40.45 12.99 A2 2 -24 0 1 39.43 15.63 L18.42 24.99 A2 2 -24 0 1 15.78 23.97 L14.4 20.87 A2 2 -24 0 1 15.41 18.23 Z" fill="#FF8A3D"/>
    <path d="M30.27 12.27 L32.87 18.11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="tray">
    <path class="sh" d="M4 23 H44 L40 37 A5 5 0 0 1 35 41 H13 A5 5 0 0 1 8 37 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 23 H44 L40 37 A5 5 0 0 1 35 41 H13 A5 5 0 0 1 8 37 Z" fill="#7C8DB5"/>
    <path d="M14 31 L34 31" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stub">
    <path class="gap" d="M15.41 18.23 L36.42 8.87 A2 2 -24 0 1 39.06 9.89 L40.45 12.99 A2 2 -24 0 1 39.43 15.63 L18.42 24.99 A2 2 -24 0 1 15.78 23.97 L14.4 20.87 A2 2 -24 0 1 15.41 18.23 Z"/>
    <path d="M15.41 18.23 L36.42 8.87 A2 2 -24 0 1 39.06 9.89 L40.45 12.99 A2 2 -24 0 1 39.43 15.63 L18.42 24.99 A2 2 -24 0 1 15.78 23.97 L14.4 20.87 A2 2 -24 0 1 15.41 18.23 Z"/>
    <path class="ko" d="M30.16 12.32 Q28.79 12.93 29.4 14.3 L30.78 17.4 Q31.39 18.77 32.76 18.16 L32.98 18.06 Q34.35 17.45 33.74 16.08 L32.36 12.98 Q31.75 11.61 30.38 12.22 Z"/>
    </g>
    <g data-part="tray">
    <path class="gap" d="M4 23 H44 L40 37 A5 5 0 0 1 35 41 H13 A5 5 0 0 1 8 37 Z"/>
    <path d="M4 23 H44 L40 37 A5 5 0 0 1 35 41 H13 A5 5 0 0 1 8 37 Z"/>
    <path class="ko" d="M14 31.14 Q14 32.84 15.7 32.84 L32.3 32.84 Q34 32.84 34 31.14 L34 30.86 Q34 29.16 32.3 29.16 L15.7 29.16 Q14 29.16 14 30.86 Z"/>
    </g>`,
  line: `
    <g data-part="stub">
    <path class="s ac" d="M15.41 18.23 L36.42 8.87 A2 2 -24 0 1 39.06 9.89 L40.45 12.99 A2 2 -24 0 1 39.43 15.63 L18.42 24.99 A2 2 -24 0 1 15.78 23.97 L14.4 20.87 A2 2 -24 0 1 15.41 18.23 Z"/>
    <path d="M30.27 12.27 L32.87 18.11"/>
    </g>
    <g data-part="tray">
    <path class="s" d="M4 23 H44 L40 37 A5 5 0 0 1 35 41 H13 A5 5 0 0 1 8 37 Z"/>
    <path d="M14 31 L34 31"/>
    </g>`,
  pen: { 0: "M16.28 21.89 L38.57 11.96", 2: [41.6, 7.3] },
  parts: { stub: null, tray: null },
  motion: [
    { verb: "slide", part: "stub", by: [0, 3], hold: 50, sfx: "clink" },
  ],
};
