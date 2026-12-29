// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "progress-100", label: "Progress 100", group: "More charts", story: "All done", color: "#2FC274", accent: "#CBD5EA",
  body: "ui", size: 0.5,
  glass: { front: ["fill"], back: ["track"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="track">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z" fill="#9aa3ba" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z" fill="#CBD5EA"/>
    </g>
    <g data-part="fill">
    <path class="sh" d="M12.4 24 A11.6 11.6 0 1 0 35.6 24 A11.6 11.6 0 1 0 12.4 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12.4 24 A11.6 11.6 0 1 0 35.6 24 A11.6 11.6 0 1 0 12.4 24 Z" fill="#2FC274"/>
    </g>
    <g data-part="tick">
    <path d="M18 24.4 L22.4 28.6 L30.4 19.4" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="track">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    </g>
    <g data-part="fill">
    <path class="gap" d="M12.4 24 A11.6 11.6 0 1 0 35.6 24 A11.6 11.6 0 1 0 12.4 24 Z"/>
    <path d="M12.4 24 A11.6 11.6 0 1 0 35.6 24 A11.6 11.6 0 1 0 12.4 24 Z"/>
    </g>
    <g data-part="tick">
    <path class="ko" d="M17.9 24.5 Q16.66 25.81 17.96 27.05 L21.95 30.86 Q22.53 31.41 23.06 30.81 L30.69 22.03 Q31.87 20.68 30.51 19.49 L30.29 19.31 Q28.93 18.12 27.75 19.48 L22.79 25.18 Q22.27 25.79 21.69 25.24 L20.64 24.24 Q19.34 22.99 18.1 24.3 Z"/>
    </g>`,
  line: `
    <g data-part="track">
    <path class="s ac" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 11.6 A12.4 12.4 0 1 1 24 36.4 A12.4 12.4 0 1 1 24 11.6 Z"/>
    </g>
    <g data-part="fill">
    <path class="s" d="M12.4 24 A11.6 11.6 0 1 0 35.6 24 A11.6 11.6 0 1 0 12.4 24 Z"/>
    </g>
    <g data-part="tick">
    <path d="M18 24.4 L22.4 28.6 L30.4 19.4"/>
    </g>`,
  parts: { track: null, fill: null, tick: null },
  motion: [
    { verb: "pop", part: "fill", scale: 1.18, sfx: "success" },
  ],
};
