// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "index-cards", label: "Index cards", group: "Desk & paper", story: "Flip to the next", color: "#FFBE2E", accent: "#FF5C93",
  body: "paper", size: 0.2,
  glass: { front: ["card"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M12.4 5 H39.6 A3.4 3.4 0 0 1 43 8.4 V25.6 A3.4 3.4 0 0 1 39.6 29 H12.4 A3.4 3.4 0 0 1 9 25.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12.4 5 H39.6 A3.4 3.4 0 0 1 43 8.4 V25.6 A3.4 3.4 0 0 1 39.6 29 H12.4 A3.4 3.4 0 0 1 9 25.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z" fill="#FF5C93"/>
    </g>
    <g data-part="card">
    <path class="sh" d="M7.6 14 H36.4 A3.6 3.6 0 0 1 40 17.6 V38.4 A3.6 3.6 0 0 1 36.4 42 H7.6 A3.6 3.6 0 0 1 4 38.4 V17.6 A3.6 3.6 0 0 1 7.6 14 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7.6 14 H36.4 A3.6 3.6 0 0 1 40 17.6 V38.4 A3.6 3.6 0 0 1 36.4 42 H7.6 A3.6 3.6 0 0 1 4 38.4 V17.6 A3.6 3.6 0 0 1 7.6 14 Z" fill="#FFBE2E"/>
    <path d="M10 23 L34 23 M10 29 L34 29 M10 35 L24 35" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M12.4 5 H39.6 A3.4 3.4 0 0 1 43 8.4 V25.6 A3.4 3.4 0 0 1 39.6 29 H12.4 A3.4 3.4 0 0 1 9 25.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z"/>
    <path d="M12.4 5 H39.6 A3.4 3.4 0 0 1 43 8.4 V25.6 A3.4 3.4 0 0 1 39.6 29 H12.4 A3.4 3.4 0 0 1 9 25.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z"/>
    </g>
    <g data-part="card">
    <path class="gap" d="M7.6 14 H36.4 A3.6 3.6 0 0 1 40 17.6 V38.4 A3.6 3.6 0 0 1 36.4 42 H7.6 A3.6 3.6 0 0 1 4 38.4 V17.6 A3.6 3.6 0 0 1 7.6 14 Z"/>
    <path d="M7.6 14 H36.4 A3.6 3.6 0 0 1 40 17.6 V38.4 A3.6 3.6 0 0 1 36.4 42 H7.6 A3.6 3.6 0 0 1 4 38.4 V17.6 A3.6 3.6 0 0 1 7.6 14 Z"/>
    <path class="ko" d="M10 23.11 Q10 24.51 11.4 24.51 L32.6 24.51 Q34 24.51 34 23.11 L34 22.89 Q34 21.49 32.6 21.49 L11.4 21.49 Q10 21.49 10 22.89 Z"/>
    <path class="ko" d="M10 29.11 Q10 30.51 11.4 30.51 L32.6 30.51 Q34 30.51 34 29.11 L34 28.89 Q34 27.49 32.6 27.49 L11.4 27.49 Q10 27.49 10 28.89 Z"/>
    <path class="ko" d="M10 35.11 Q10 36.51 11.4 36.51 L22.6 36.51 Q24 36.51 24 35.11 L24 34.89 Q24 33.49 22.6 33.49 L11.4 33.49 Q10 33.49 10 34.89 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M12.4 5 H39.6 A3.4 3.4 0 0 1 43 8.4 V25.6 A3.4 3.4 0 0 1 39.6 29 H12.4 A3.4 3.4 0 0 1 9 25.6 V8.4 A3.4 3.4 0 0 1 12.4 5 Z"/>
    </g>
    <g data-part="card">
    <path class="s" d="M7.6 14 H36.4 A3.6 3.6 0 0 1 40 17.6 V38.4 A3.6 3.6 0 0 1 36.4 42 H7.6 A3.6 3.6 0 0 1 4 38.4 V17.6 A3.6 3.6 0 0 1 7.6 14 Z"/>
    <path d="M10 23 L34 23 M10 29 L34 29 M10 35 L24 35"/>
    </g>`,
  pen: { 1: [19.4, 7.4] },
  parts: { back: null, card: null },
  motion: [
    { verb: "slide", part: "back", by: [0, -4], hold: 50, sfx: "card" },
  ],
};
