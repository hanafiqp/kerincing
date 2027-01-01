// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "toast-message", label: "Toast message", group: "UI parts", story: "Saved. That was quick", color: "#2FC274", accent: "#7C8DB5",
  body: "ui", size: 0.5,
  glass: { front: ["toast"], back: ["screen"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screen">
    <path class="sh" d="M9 4 H39 A6 6 0 0 1 45 10 V38 A6 6 0 0 1 39 44 H9 A6 6 0 0 1 3 38 V10 A6 6 0 0 1 9 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9 4 H39 A6 6 0 0 1 45 10 V38 A6 6 0 0 1 39 44 H9 A6 6 0 0 1 3 38 V10 A6 6 0 0 1 9 4 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="toast">
    <path class="sh" d="M13 27 H35 A5 5 0 0 1 40 32 V34 A5 5 0 0 1 35 39 H13 A5 5 0 0 1 8 34 V32 A5 5 0 0 1 13 27 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M13 27 H35 A5 5 0 0 1 40 32 V34 A5 5 0 0 1 35 39 H13 A5 5 0 0 1 8 34 V32 A5 5 0 0 1 13 27 Z" fill="#2FC274"/>
    <path d="M12.83 33.14 L15.14 35.45 L19.31 30.55 M24 33 L34 33" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screen">
    <path class="gap" d="M9 4 H39 A6 6 0 0 1 45 10 V38 A6 6 0 0 1 39 44 H9 A6 6 0 0 1 3 38 V10 A6 6 0 0 1 9 4 Z"/>
    <path d="M9 4 H39 A6 6 0 0 1 45 10 V38 A6 6 0 0 1 39 44 H9 A6 6 0 0 1 3 38 V10 A6 6 0 0 1 9 4 Z"/>
    </g>
    <g data-part="toast">
    <path class="gap" d="M13 27 H35 A5 5 0 0 1 40 32 V34 A5 5 0 0 1 35 39 H13 A5 5 0 0 1 8 34 V32 A5 5 0 0 1 13 27 Z"/>
    <path d="M13 27 H35 A5 5 0 0 1 40 32 V34 A5 5 0 0 1 35 39 H13 A5 5 0 0 1 8 34 V32 A5 5 0 0 1 13 27 Z"/>
    <path class="ko" d="M12.75 33.23 Q11.69 34.29 12.75 35.35 L14.66 37.27 Q15.23 37.83 15.75 37.22 L19.57 32.74 Q20.54 31.6 19.4 30.63 L19.22 30.47 Q18.08 29.5 17.11 30.64 L15.53 32.49 Q15.04 33.06 14.51 32.53 L14.51 32.53 Q13.98 32 13.45 32.53 Z"/>
    <path class="ko" d="M24 33.12 Q24 34.62 25.5 34.62 L32.5 34.62 Q34 34.62 34 33.12 L34 32.88 Q34 31.38 32.5 31.38 L25.5 31.38 Q24 31.38 24 32.88 Z"/>
    </g>`,
  line: `
    <g data-part="screen">
    <path class="s ac" d="M9 4 H39 A6 6 0 0 1 45 10 V38 A6 6 0 0 1 39 44 H9 A6 6 0 0 1 3 38 V10 A6 6 0 0 1 9 4 Z"/>
    </g>
    <g data-part="toast">
    <path class="s" d="M13 27 H35 A5 5 0 0 1 40 32 V34 A5 5 0 0 1 35 39 H13 A5 5 0 0 1 8 34 V32 A5 5 0 0 1 13 27 Z"/>
    <path d="M12.83 33.14 L15.14 35.45 L19.31 30.55 M24 33 L34 33"/>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { screen: null, toast: null },
  motion: [
    { verb: "slide", part: "toast", by: [0, -4], hold: 50, sfx: "success" },
  ],
};
