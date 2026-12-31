// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "border-outer", label: "Border outer", group: "Borders & spacing", story: "Only the frame is drawn", color: "#2FC274", accent: "#B4C0DC",
  body: "ui", size: 0.6,
  glass: { front: ["line"], back: ["dots"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dots">
    <path class="sh" d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z" fill="#B4C0DC"/>
    </g>
    <g data-part="line">
    <path class="sh" d="M7.4 4 H40.6 A3.4 3.4 0 0 1 44 7.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V7.4 A3.4 3.4 0 0 1 7.4 4 Z M11.6 10 Q10 10 10 11.6 L10 36.4 Q10 38 11.6 38 L36.4 38 Q38 38 38 36.4 L38 11.6 Q38 10 36.4 10 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M7.4 4 H40.6 A3.4 3.4 0 0 1 44 7.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V7.4 A3.4 3.4 0 0 1 7.4 4 Z M11.6 10 Q10 10 10 11.6 L10 36.4 Q10 38 11.6 38 L36.4 38 Q38 38 38 36.4 L38 11.6 Q38 10 36.4 10 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dots">
    <path class="gap" d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z"/>
    <path d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z"/>
    </g>
    <g data-part="line">
    <path class="gap" d="M7.4 4 H40.6 A3.4 3.4 0 0 1 44 7.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V7.4 A3.4 3.4 0 0 1 7.4 4 Z M11.6 10 Q10 10 10 11.6 L10 36.4 Q10 38 11.6 38 L36.4 38 Q38 38 38 36.4 L38 11.6 Q38 10 36.4 10 Z"/>
    <path d="M7.4 4 H40.6 A3.4 3.4 0 0 1 44 7.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V7.4 A3.4 3.4 0 0 1 7.4 4 Z M11.6 10 Q10 10 10 11.6 L10 36.4 Q10 38 11.6 38 L36.4 38 Q38 38 38 36.4 L38 11.6 Q38 10 36.4 10 Z"/>
    </g>`,
  line: `
    <g data-part="dots">
    <path class="s ac" d="M20.77 24 A3.23 3.23 0 1 0 27.23 24 A3.23 3.23 0 1 0 20.77 24 Z"/>
    </g>
    <g data-part="line">
    <path class="s" d="M7.4 4 H40.6 A3.4 3.4 0 0 1 44 7.4 V40.6 A3.4 3.4 0 0 1 40.6 44 H7.4 A3.4 3.4 0 0 1 4 40.6 V7.4 A3.4 3.4 0 0 1 7.4 4 Z M11.6 10 Q10 10 10 11.6 L10 36.4 Q10 38 11.6 38 L36.4 38 Q38 38 38 36.4 L38 11.6 Q38 10 36.4 10 Z"/>
    </g>`,
  pen: { 0: "M23.5 24 L24.5 24", 1: [35.6, 7.4, "M7 7 H41 V41 H7 Z"] },
  parts: { dots: null, line: null },
  motion: [
    { verb: "pop", part: "line", scale: 1.05, sfx: "round" },
  ],
};
