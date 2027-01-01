// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "code-bundle", label: "Code bundle", group: "Program flow", story: "All packed in one file", color: "#FF8A3D", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["box"], back: ["bits"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bits">
    <path class="sh" d="M11.4 5 H16.6 A3.4 3.4 0 0 1 20 8.4 V13.6 A3.4 3.4 0 0 1 16.6 17 H11.4 A3.4 3.4 0 0 1 8 13.6 V8.4 A3.4 3.4 0 0 1 11.4 5 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M11.4 5 H16.6 A3.4 3.4 0 0 1 20 8.4 V13.6 A3.4 3.4 0 0 1 16.6 17 H11.4 A3.4 3.4 0 0 1 8 13.6 V8.4 A3.4 3.4 0 0 1 11.4 5 Z" fill="#4A90FF"/>
    <path class="sh" d="M26.4 11 A6.6 6.6 0 1 0 39.6 11 A6.6 6.6 0 1 0 26.4 11 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M26.4 11 A6.6 6.6 0 1 0 39.6 11 A6.6 6.6 0 1 0 26.4 11 Z" fill="#4A90FF"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M9 20 H39 A5 5 0 0 1 44 25 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V25 A5 5 0 0 1 9 20 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9 20 H39 A5 5 0 0 1 44 25 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V25 A5 5 0 0 1 9 20 Z" fill="#FF8A3D"/>
    <path d="M19 26 L13.6 32 L19 38 M29 26 L34.4 32 L29 38" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bits">
    <path class="gap" d="M11.4 5 H16.6 A3.4 3.4 0 0 1 20 8.4 V13.6 A3.4 3.4 0 0 1 16.6 17 H11.4 A3.4 3.4 0 0 1 8 13.6 V8.4 A3.4 3.4 0 0 1 11.4 5 Z"/>
    <path d="M11.4 5 H16.6 A3.4 3.4 0 0 1 20 8.4 V13.6 A3.4 3.4 0 0 1 16.6 17 H11.4 A3.4 3.4 0 0 1 8 13.6 V8.4 A3.4 3.4 0 0 1 11.4 5 Z"/>
    <path class="gap" d="M26.4 11 A6.6 6.6 0 1 0 39.6 11 A6.6 6.6 0 1 0 26.4 11 Z"/>
    <path d="M26.4 11 A6.6 6.6 0 1 0 39.6 11 A6.6 6.6 0 1 0 26.4 11 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M9 20 H39 A5 5 0 0 1 44 25 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V25 A5 5 0 0 1 9 20 Z"/>
    <path d="M9 20 H39 A5 5 0 0 1 44 25 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V25 A5 5 0 0 1 9 20 Z"/>
    <path class="ko" d="M18.9 25.91 Q17.64 24.77 16.5 26.04 L11.67 31.41 Q11.13 32 11.67 32.59 L16.5 37.96 Q17.64 39.23 18.9 38.09 L19.1 37.91 Q20.36 36.77 19.23 35.51 L16.61 32.59 Q16.07 32 16.61 31.41 L19.23 28.49 Q20.36 27.23 19.1 26.09 Z"/>
    <path class="ko" d="M28.9 26.09 Q27.64 27.23 28.77 28.49 L31.39 31.41 Q31.93 32 31.39 32.59 L28.77 35.51 Q27.64 36.77 28.9 37.91 L29.1 38.09 Q30.36 39.23 31.5 37.96 L36.33 32.59 Q36.87 32 36.33 31.41 L31.5 26.04 Q30.36 24.77 29.1 25.91 Z"/>
    </g>`,
  line: `
    <g data-part="bits">
    <path class="s ac" d="M11.4 5 H16.6 A3.4 3.4 0 0 1 20 8.4 V13.6 A3.4 3.4 0 0 1 16.6 17 H11.4 A3.4 3.4 0 0 1 8 13.6 V8.4 A3.4 3.4 0 0 1 11.4 5 Z"/>
    <path class="s ac" d="M26.4 11 A6.6 6.6 0 1 0 39.6 11 A6.6 6.6 0 1 0 26.4 11 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M9 20 H39 A5 5 0 0 1 44 25 V39 A5 5 0 0 1 39 44 H9 A5 5 0 0 1 4 39 V25 A5 5 0 0 1 9 20 Z"/>
    <path d="M19 26 L13.6 32 L19 38 M29 26 L34.4 32 L29 38"/>
    </g>`,
  pen: { 2: [39.2, 7.4] },
  parts: { bits: null, box: null },
  motion: [
    { verb: "slide", part: "bits", by: [0, 5], hold: 50, sfx: "tuck" },
    { verb: "press", part: "box", depth: 1.4, sfx: "none", delay: 150 },
  ],
};
