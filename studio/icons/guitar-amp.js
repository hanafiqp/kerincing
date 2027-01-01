// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "guitar-amp", label: "Guitar amp", group: "Play & wonders", story: "Turn it up", color: "#FF5263", accent: "#6674C8",
  body: "wood", size: 1.4,
  glass: { front: ["amp"], back: [], top: ["cone"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="amp">
    <path class="sh" d="M9 7 H39 A5 5 0 0 1 44 12 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V12 A5 5 0 0 1 9 7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9 7 H39 A5 5 0 0 1 44 12 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V12 A5 5 0 0 1 9 7 Z" fill="#FF5263"/>
    <path d="M11 14 L27 14" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="37" cy="14" r="2.4" fill="#fff"/>
    </g>
    <g data-part="cone">
    <path class="sh" d="M14 30 A10 10 0 1 0 34 30 A10 10 0 1 0 14 30 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M14 30 A10 10 0 1 0 34 30 A10 10 0 1 0 14 30 Z" fill="#6674C8"/>
    <path d="M19 30 L19.21 28.57 L19.82 27.25 L20.79 26.17 L22.02 25.41 L23.42 25.03 L24.87 25.08" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="amp">
    <path class="gap" d="M9 7 H39 A5 5 0 0 1 44 12 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V12 A5 5 0 0 1 9 7 Z"/>
    <path d="M9 7 H39 A5 5 0 0 1 44 12 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V12 A5 5 0 0 1 9 7 Z"/>
    <path class="ko" d="M11 14.14 Q11 15.84 12.7 15.84 L25.3 15.84 Q27 15.84 27 14.14 L27 13.86 Q27 12.16 25.3 12.16 L12.7 12.16 Q11 12.16 11 13.86 Z"/>
    <circle class="ko" cx="37" cy="14" r="2.4"/>
    </g>
    <g data-part="cone">
    <path class="gap" d="M14 30 A10 10 0 1 0 34 30 A10 10 0 1 0 14 30 Z"/>
    <path d="M14 30 A10 10 0 1 0 34 30 A10 10 0 1 0 14 30 Z"/>
    <path class="ko" d="M19.89 30.13 Q20.5 30.22 20.59 29.61 L20.6 29.5 Q20.67 29 20.89 28.55 L20.89 28.55 Q21.1 28.09 21.43 27.72 L21.43 27.72 Q21.77 27.34 22.2 27.08 L22.2 27.08 Q22.62 26.81 23.11 26.68 L23.11 26.68 Q23.6 26.55 24.1 26.57 L24.21 26.57 Q24.82 26.59 24.84 25.97 L24.89 24.4 Q24.91 23.56 24.08 23.54 L24.04 23.54 Q23.24 23.52 22.47 23.72 L22.19 23.8 Q21.41 24.01 20.73 24.43 L20.48 24.58 Q19.8 25 19.27 25.6 L19.08 25.82 Q18.55 26.41 18.21 27.14 L18.08 27.4 Q17.75 28.13 17.63 28.92 L17.63 28.95 Q17.5 29.78 18.33 29.9 Z"/>
    </g>`,
  line: `
    <g data-part="amp">
    <path class="s" d="M9 7 H39 A5 5 0 0 1 44 12 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V12 A5 5 0 0 1 9 7 Z"/>
    <path d="M11 14 L27 14"/>
    <circle class="dot" cx="37" cy="14" r="2.04"/>
    </g>
    <g data-part="cone">
    <path class="s ac" d="M14 30 A10 10 0 1 0 34 30 A10 10 0 1 0 14 30 Z"/>
    <path d="M19 30 L19.21 28.57 L19.82 27.25 L20.79 26.17 L22.02 25.41 L23.42 25.03 L24.87 25.08"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { amp: null, cone: null },
  motion: [
    { verb: "press", part: "cone", depth: 2.4, sfx: "strum" },
  ],
};
