// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cross-shape", label: "Cross shape", group: "Basic shapes", story: "Makes a quarter turn", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M16 7.6 Q16 4 19.6 4 L28.4 4 Q32 4 32 7.6 L32 14.8 Q32 16 33.2 16 L40.4 16 Q44 16 44 19.6 L44 28.4 Q44 32 40.4 32 L33.2 32 Q32 32 32 33.2 L32 40.4 Q32 44 28.4 44 L19.6 44 Q16 44 16 40.4 L16 33.2 Q16 32 14.8 32 L7.6 32 Q4 32 4 28.4 L4 19.6 Q4 16 7.6 16 L14.8 16 Q16 16 16 14.8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M16 7.6 Q16 4 19.6 4 L28.4 4 Q32 4 32 7.6 L32 14.8 Q32 16 33.2 16 L40.4 16 Q44 16 44 19.6 L44 28.4 Q44 32 40.4 32 L33.2 32 Q32 32 32 33.2 L32 40.4 Q32 44 28.4 44 L19.6 44 Q16 44 16 40.4 L16 33.2 Q16 32 14.8 32 L7.6 32 Q4 32 4 28.4 L4 19.6 Q4 16 7.6 16 L14.8 16 Q16 16 16 14.8 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M16 7.6 Q16 4 19.6 4 L28.4 4 Q32 4 32 7.6 L32 14.8 Q32 16 33.2 16 L40.4 16 Q44 16 44 19.6 L44 28.4 Q44 32 40.4 32 L33.2 32 Q32 32 32 33.2 L32 40.4 Q32 44 28.4 44 L19.6 44 Q16 44 16 40.4 L16 33.2 Q16 32 14.8 32 L7.6 32 Q4 32 4 28.4 L4 19.6 Q4 16 7.6 16 L14.8 16 Q16 16 16 14.8 Z"/>
    <path d="M16 7.6 Q16 4 19.6 4 L28.4 4 Q32 4 32 7.6 L32 14.8 Q32 16 33.2 16 L40.4 16 Q44 16 44 19.6 L44 28.4 Q44 32 40.4 32 L33.2 32 Q32 32 32 33.2 L32 40.4 Q32 44 28.4 44 L19.6 44 Q16 44 16 40.4 L16 33.2 Q16 32 14.8 32 L7.6 32 Q4 32 4 28.4 L4 19.6 Q4 16 7.6 16 L14.8 16 Q16 16 16 14.8 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M16 7.6 Q16 4 19.6 4 L28.4 4 Q32 4 32 7.6 L32 14.8 Q32 16 33.2 16 L40.4 16 Q44 16 44 19.6 L44 28.4 Q44 32 40.4 32 L33.2 32 Q32 32 32 33.2 L32 40.4 Q32 44 28.4 44 L19.6 44 Q16 44 16 40.4 L16 33.2 Q16 32 14.8 32 L7.6 32 Q4 32 4 28.4 L4 19.6 Q4 16 7.6 16 L14.8 16 Q16 16 16 14.8 Z"/>
    </g>`,
  pen: { 0: [30.8, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "spin", part: "shape", pivot: [24, 24], turns: 0.25, duration: 300, sfx: "corners" },
  ],
};
