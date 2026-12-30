// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-target", label: "Arrow target", group: "Arrows & navigation", story: "Lands on the dot", color: "#FF5263", accent: "#5B6BD6",
  body: "ui", size: 0.2,
  glass: { front: ["arrow"], back: ["dot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="dot">
    <path class="sh" d="M18.4 39 A5.6 5.6 0 1 0 29.6 39 A5.6 5.6 0 1 0 18.4 39 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M18.4 39 A5.6 5.6 0 1 0 29.6 39 A5.6 5.6 0 1 0 18.4 39 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M20.8 4 A3.2 3.2 0 0 1 27.2 4 L27.2 19 A3.2 3.2 0 0 1 20.8 19 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.8 4 A3.2 3.2 0 0 1 27.2 4 L27.2 19 A3.2 3.2 0 0 1 20.8 19 Z" fill="#FF5263"/>
    <path class="sh" d="M24.56 28.94 Q24 30 23.44 28.94 L16.46 15.76 Q15.9 14.7 17.1 14.7 L30.9 14.7 Q32.1 14.7 31.54 15.76 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24.56 28.94 Q24 30 23.44 28.94 L16.46 15.76 Q15.9 14.7 17.1 14.7 L30.9 14.7 Q32.1 14.7 31.54 15.76 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="dot">
    <path class="gap" d="M18.4 39 A5.6 5.6 0 1 0 29.6 39 A5.6 5.6 0 1 0 18.4 39 Z"/>
    <path d="M18.4 39 A5.6 5.6 0 1 0 29.6 39 A5.6 5.6 0 1 0 18.4 39 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M20.8 4 A3.2 3.2 0 0 1 27.2 4 L27.2 19 A3.2 3.2 0 0 1 20.8 19 Z"/>
    <path d="M20.8 4 A3.2 3.2 0 0 1 27.2 4 L27.2 19 A3.2 3.2 0 0 1 20.8 19 Z"/>
    <path class="gap" d="M24.56 28.94 Q24 30 23.44 28.94 L16.46 15.76 Q15.9 14.7 17.1 14.7 L30.9 14.7 Q32.1 14.7 31.54 15.76 Z"/>
    <path d="M24.56 28.94 Q24 30 23.44 28.94 L16.46 15.76 Q15.9 14.7 17.1 14.7 L30.9 14.7 Q32.1 14.7 31.54 15.76 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="dot">
    <path class="s ac" d="M18.4 39 A5.6 5.6 0 1 0 29.6 39 A5.6 5.6 0 1 0 18.4 39 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M20.8 4 A3.2 3.2 0 0 1 27.2 4 L27.2 19 A3.2 3.2 0 0 1 20.8 19 Z"/>
    <path class="s" d="M24.56 28.94 Q24 30 23.44 28.94 L16.46 15.76 Q15.9 14.7 17.1 14.7 L30.9 14.7 Q32.1 14.7 31.54 15.76 Z"/>
    </g>
    </g>`,
  pen: { 1: "M24 2.3 L24 20.7", 2: "M24 20.7 L23.87 27.84 M31.04 15.71 L23.87 27.84 L16.84 15.83" },
  parts: { all: null, dot: "all", arrow: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 4], hold: 50, sfx: "drop" },
  ],
};
