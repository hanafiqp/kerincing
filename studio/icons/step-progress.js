// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "step-progress", label: "Step progress", group: "UI parts", story: "One done, one under way", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["done", "now", "next"], back: ["wire"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="wire">
    <path class="sh" d="M9 26 A2 2 0 0 1 9 22 L39 22 A2 2 0 0 1 39 26 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9 26 A2 2 0 0 1 9 22 L39 22 A2 2 0 0 1 39 26 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="done">
    <path class="sh" d="M2.4 24 A7.2 7.2 0 1 0 16.8 24 A7.2 7.2 0 1 0 2.4 24 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M2.4 24 A7.2 7.2 0 1 0 16.8 24 A7.2 7.2 0 1 0 2.4 24 Z" fill="#16B8C4"/>
    <path d="M6.5 24.13 L8.61 26.24 L12.44 21.76" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="now">
    <path class="sh" d="M17.8 24 A7.2 7.2 0 1 0 32.2 24 A7.2 7.2 0 1 0 17.8 24 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17.8 24 A7.2 7.2 0 1 0 32.2 24 A7.2 7.2 0 1 0 17.8 24 Z" fill="#FF8A3D"/>
    <circle cx="25" cy="24" r="2.5" fill="#fff"/>
    </g>
    <g data-part="next">
    <path class="sh" d="M34.6 24 A5.4 5.4 0 1 0 45.4 24 A5.4 5.4 0 1 0 34.6 24 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M34.6 24 A5.4 5.4 0 1 0 45.4 24 A5.4 5.4 0 1 0 34.6 24 Z" fill="#A3B1CC"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="wire">
    <path class="gap" d="M9 26 A2 2 0 0 1 9 22 L39 22 A2 2 0 0 1 39 26 Z"/>
    <path d="M9 26 A2 2 0 0 1 9 22 L39 22 A2 2 0 0 1 39 26 Z"/>
    </g>
    <g data-part="done">
    <path class="gap" d="M2.4 24 A7.2 7.2 0 1 0 16.8 24 A7.2 7.2 0 1 0 2.4 24 Z"/>
    <path d="M2.4 24 A7.2 7.2 0 1 0 16.8 24 A7.2 7.2 0 1 0 2.4 24 Z"/>
    <path class="ko" d="M6.42 24.21 Q5.43 25.2 6.42 26.19 L8.13 27.9 Q8.7 28.47 9.22 27.86 L12.68 23.8 Q13.59 22.74 12.52 21.83 L12.35 21.68 Q11.29 20.77 10.38 21.84 L8.96 23.5 Q8.52 24.02 8.04 23.54 L8.04 23.54 Q7.57 23.06 7.09 23.54 Z"/>
    </g>
    <g data-part="now">
    <path class="gap" d="M17.8 24 A7.2 7.2 0 1 0 32.2 24 A7.2 7.2 0 1 0 17.8 24 Z"/>
    <path d="M17.8 24 A7.2 7.2 0 1 0 32.2 24 A7.2 7.2 0 1 0 17.8 24 Z"/>
    <circle class="ko" cx="25" cy="24" r="2.5"/>
    </g>
    <g data-part="next">
    <path class="gap" d="M34.6 24 A5.4 5.4 0 1 0 45.4 24 A5.4 5.4 0 1 0 34.6 24 Z"/>
    <path d="M34.6 24 A5.4 5.4 0 1 0 45.4 24 A5.4 5.4 0 1 0 34.6 24 Z"/>
    </g>`,
  line: `
    <g data-part="wire">
    <path class="s ac" d="M9 26 A2 2 0 0 1 9 22 L39 22 A2 2 0 0 1 39 26 Z"/>
    </g>
    <g data-part="done">
    <path class="s" d="M2.4 24 A7.2 7.2 0 1 0 16.8 24 A7.2 7.2 0 1 0 2.4 24 Z"/>
    <path d="M6.5 24.13 L8.61 26.24 L12.44 21.76"/>
    </g>
    <g data-part="now">
    <path class="s ac" d="M17.8 24 A7.2 7.2 0 1 0 32.2 24 A7.2 7.2 0 1 0 17.8 24 Z"/>
    <circle class="dot" cx="25" cy="24" r="2.13"/>
    </g>
    <g data-part="next">
    <path class="s ac" d="M34.6 24 A5.4 5.4 0 1 0 45.4 24 A5.4 5.4 0 1 0 34.6 24 Z"/>
    </g>`,
  pen: { 0: "M8.5 24 L39.5 24", 1: [29, 6.2], 3: [29, 6.2] },
  parts: { wire: null, done: null, now: null, next: null },
  motion: [
    { verb: "pop", part: "done", scale: 1.12, sfx: "success" },
    { verb: "pop", part: "now", scale: 1.14, sfx: "none", delay: 140 },
  ],
};
