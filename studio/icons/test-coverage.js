// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "test-coverage", label: "Test coverage", group: "Developer", story: "Shades in the tested part", color: "#2FC274", accent: "#CBD5EA",
  body: "ui", size: 0.4,
  glass: { front: ["shield"], back: ["half"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="half">
    <path class="sh" d="M24 3 L42 9 V22 C42 33 34 41 24 45 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 3 L42 9 V22 C42 33 34 41 24 45 Z" fill="#2FC274"/>
    </g>
    <g data-part="mark">
    <path d="M14 23 L21 30 L33.4 16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path class="gap" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    <path d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    </g>
    <g data-part="half">
    <path class="gap" d="M24 3 L42 9 V22 C42 33 34 41 24 45 Z"/>
    <path d="M24 3 L42 9 V22 C42 33 34 41 24 45 Z"/>
    </g>
    <g data-part="mark">
    <path class="ko" d="M13.89 23.11 Q12.47 24.53 13.89 25.94 L20.53 32.58 Q21.1 33.15 21.63 32.55 L33.69 18.93 Q35.02 17.43 33.52 16.11 L33.28 15.89 Q31.78 14.57 30.46 16.07 L21.44 26.25 Q20.9 26.85 20.34 26.28 L16.94 22.89 Q15.53 21.47 14.11 22.89 Z"/>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s ac" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    </g>
    <g data-part="half">
    <path class="s" d="M24 3 L42 9 V22 C42 33 34 41 24 45 Z"/>
    </g>
    <g data-part="mark">
    <path d="M14 23 L21 30 L33.4 16"/>
    </g>`,
  pen: { 0: [111.2, 7.4] },
  parts: { shield: null, half: null, mark: null },
  motion: [
    { verb: "pop", part: "half", scale: 1.1, sfx: "success" },
  ],
};
