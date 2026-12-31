// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "turntable", label: "Turntable", group: "Gear & gadgets", story: "Needle drops", color: "#8B5CF6", accent: "#FF8A3D",
  body: "wood", size: 1.4,
  glass: { front: ["base"], back: [], top: ["arm"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z" fill="#8B5CF6"/>
    <path d="M7.2 24 A12.4 12.4 0 1 0 32 24 A12.4 12.4 0 1 0 7.2 24 Z" fill="#e5dbfd"/>
    <circle cx="19.6" cy="24" r="3" fill="#8B5CF6"/>
    </g>
    <g data-part="arm">
    <path class="sh" d="M37.8 12 Q35.8 12 35.8 14 L35.8 21.82 Q35.8 24.82 33.3 26.49 L29.44 29.06 Q27.78 30.17 28.89 31.83 L29.11 32.17 Q30.22 33.83 31.88 32.72 L37.7 28.84 Q40.2 27.18 40.2 24.18 L40.2 14 Q40.2 12 38.2 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M37.8 12 Q35.8 12 35.8 14 L35.8 21.82 Q35.8 24.82 33.3 26.49 L29.44 29.06 Q27.78 30.17 28.89 31.83 L29.11 32.17 Q30.22 33.83 31.88 32.72 L37.7 28.84 Q40.2 27.18 40.2 24.18 L40.2 14 Q40.2 12 38.2 12 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z"/>
    <path d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z"/>
    <path class="ko" d="M7.2 24 A12.4 12.4 0 1 0 32 24 A12.4 12.4 0 1 0 7.2 24 Z"/>
    <circle class="ko" cx="19.6" cy="24" r="3"/>
    </g>
    <g data-part="arm">
    <path class="gap" d="M37.8 12 Q35.8 12 35.8 14 L35.8 21.82 Q35.8 24.82 33.3 26.49 L29.44 29.06 Q27.78 30.17 28.89 31.83 L29.11 32.17 Q30.22 33.83 31.88 32.72 L37.7 28.84 Q40.2 27.18 40.2 24.18 L40.2 14 Q40.2 12 38.2 12 Z"/>
    <path d="M37.8 12 Q35.8 12 35.8 14 L35.8 21.82 Q35.8 24.82 33.3 26.49 L29.44 29.06 Q27.78 30.17 28.89 31.83 L29.11 32.17 Q30.22 33.83 31.88 32.72 L37.7 28.84 Q40.2 27.18 40.2 24.18 L40.2 14 Q40.2 12 38.2 12 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M8.6 6 H39.4 A5 5 0 0 1 44.4 11 V37 A5 5 0 0 1 39.4 42 H8.6 A5 5 0 0 1 3.6 37 V11 A5 5 0 0 1 8.6 6 Z"/>
    <path class="s lt" d="M7.2 24 A12.4 12.4 0 1 0 32 24 A12.4 12.4 0 1 0 7.2 24 Z"/>
    <circle class="dot" cx="19.6" cy="24" r="2.55"/>
    </g>
    <g data-part="arm">
    <path class="s ac" d="M37.8 12 Q35.8 12 35.8 14 L35.8 21.82 Q35.8 24.82 33.3 26.49 L29.44 29.06 Q27.78 30.17 28.89 31.83 L29.11 32.17 Q30.22 33.83 31.88 32.72 L37.7 28.84 Q40.2 27.18 40.2 24.18 L40.2 14 Q40.2 12 38.2 12 Z"/>
    </g>`,
  pen: { 0: [40.4, 7.4], 1: [42.8, 6.2], 3: "M38 12 L38 22 Q38 26 34.67 28.22 L29 32" },
  parts: { base: null, arm: null },
  motion: [
    { verb: "ring", part: "arm", pivot: [38, 12], amp: 11, cycles: 1, tone: "none", sfx: "music" },
  ],
};
