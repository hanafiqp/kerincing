// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shapes-subtract", label: "Shapes subtract", group: "Align & arrange", story: "Bites a corner out", color: "#FF6B5E", accent: "#D5DDEB",
  body: "rubber", size: 0.6,
  glass: { front: ["shape"], back: ["cut"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cut">
    <path class="sh" d="M20 24.4 Q20 20 24.4 20 L39.6 20 Q44 20 44 24.4 L44 39.6 Q44 44 39.6 44 L24.4 44 Q20 44 20 39.6 Z" fill="#a2a9ba" transform="translate(0 1.6)"/>
    <path d="M20 24.4 Q20 20 24.4 20 L39.6 20 Q44 20 44 24.4 L44 39.6 Q44 44 39.6 44 L24.4 44 Q20 44 20 39.6 Z" fill="#D5DDEB"/>
    </g>
    <g data-part="shape">
    <path class="sh" d="M4 8 Q4 4 8 4 L26 4 Q30 4 30 8 L30 12.4 Q30 16.4 26 16.4 L17.8 16.4 Q16.4 16.4 16.4 17.8 L16.4 26 Q16.4 30 12.4 30 L8 30 Q4 30 4 26 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M4 8 Q4 4 8 4 L26 4 Q30 4 30 8 L30 12.4 Q30 16.4 26 16.4 L17.8 16.4 Q16.4 16.4 16.4 17.8 L16.4 26 Q16.4 30 12.4 30 L8 30 Q4 30 4 26 Z" fill="#FF6B5E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cut">
    <path class="gap" d="M20 24.4 Q20 20 24.4 20 L39.6 20 Q44 20 44 24.4 L44 39.6 Q44 44 39.6 44 L24.4 44 Q20 44 20 39.6 Z"/>
    <path d="M20 24.4 Q20 20 24.4 20 L39.6 20 Q44 20 44 24.4 L44 39.6 Q44 44 39.6 44 L24.4 44 Q20 44 20 39.6 Z"/>
    </g>
    <g data-part="shape">
    <path class="gap" d="M4 8 Q4 4 8 4 L26 4 Q30 4 30 8 L30 12.4 Q30 16.4 26 16.4 L17.8 16.4 Q16.4 16.4 16.4 17.8 L16.4 26 Q16.4 30 12.4 30 L8 30 Q4 30 4 26 Z"/>
    <path d="M4 8 Q4 4 8 4 L26 4 Q30 4 30 8 L30 12.4 Q30 16.4 26 16.4 L17.8 16.4 Q16.4 16.4 16.4 17.8 L16.4 26 Q16.4 30 12.4 30 L8 30 Q4 30 4 26 Z"/>
    </g>`,
  line: `
    <g data-part="cut">
    <path class="s ac" d="M20 24.4 Q20 20 24.4 20 L39.6 20 Q44 20 44 24.4 L44 39.6 Q44 44 39.6 44 L24.4 44 Q20 44 20 39.6 Z"/>
    </g>
    <g data-part="shape">
    <path class="s" d="M4 8 Q4 4 8 4 L26 4 Q30 4 30 8 L30 12.4 Q30 16.4 26 16.4 L17.8 16.4 Q16.4 16.4 16.4 17.8 L16.4 26 Q16.4 30 12.4 30 L8 30 Q4 30 4 26 Z"/>
    </g>`,
  pen: { 0: [30.2, 6.5], 1: "M10.2 28.7 L10.2 10.2 L28.7 10.2" },
  parts: { cut: null, shape: null },
  motion: [
    { verb: "slide", part: "cut", by: [3, 3], hold: 120, sfx: "crunch" },
  ],
};
