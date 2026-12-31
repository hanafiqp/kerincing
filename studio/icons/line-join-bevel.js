// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "line-join-bevel", label: "Line join bevel", group: "Borders & spacing", story: "Meets in a cut corner", color: "#2FC274",
  body: "metal", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shape">
    <path class="sh" d="M15.43 4.57 Q16 4 16.8 4 L42.4 4 Q44 4 44 5.6 L44 22.4 Q44 24 42.4 24 L25.6 24 Q24 24 24 25.6 L24 42.4 Q24 44 22.4 44 L5.6 44 Q4 44 4 42.4 L4 16.8 Q4 16 4.57 15.43 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15.43 4.57 Q16 4 16.8 4 L42.4 4 Q44 4 44 5.6 L44 22.4 Q44 24 42.4 24 L25.6 24 Q24 24 24 25.6 L24 42.4 Q24 44 22.4 44 L5.6 44 Q4 44 4 42.4 L4 16.8 Q4 16 4.57 15.43 Z" fill="#2FC274"/>
    <path d="M14 40 L14 14 L40 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shape">
    <path class="gap" d="M15.43 4.57 Q16 4 16.8 4 L42.4 4 Q44 4 44 5.6 L44 22.4 Q44 24 42.4 24 L25.6 24 Q24 24 24 25.6 L24 42.4 Q24 44 22.4 44 L5.6 44 Q4 44 4 42.4 L4 16.8 Q4 16 4.57 15.43 Z"/>
    <path d="M15.43 4.57 Q16 4 16.8 4 L42.4 4 Q44 4 44 5.6 L44 22.4 Q44 24 42.4 24 L25.6 24 Q24 24 24 25.6 L24 42.4 Q24 44 22.4 44 L5.6 44 Q4 44 4 42.4 L4 16.8 Q4 16 4.57 15.43 Z"/>
    <path class="ko" d="M14.12 40 Q15.62 40 15.62 38.5 L15.62 16.42 Q15.62 15.62 16.42 15.62 L38.5 15.62 Q40 15.62 40 14.12 L40 13.88 Q40 12.38 38.5 12.38 L13.18 12.38 Q12.38 12.38 12.38 13.18 L12.38 38.5 Q12.38 40 13.88 40 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shape">
    <path class="s" d="M15.43 4.57 Q16 4 16.8 4 L42.4 4 Q44 4 44 5.6 L44 22.4 Q44 24 42.4 24 L25.6 24 Q24 24 24 25.6 L24 42.4 Q24 44 22.4 44 L5.6 44 Q4 44 4 42.4 L4 16.8 Q4 16 4.57 15.43 Z"/>
    <path d="M14 40 L14 14 L40 14"/>
    </g>
    </g>`,
  pen: { 0: [31.4, 7.4] },
  parts: { all: null, shape: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "bend" },
  ],
};
