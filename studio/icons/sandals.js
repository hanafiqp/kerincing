// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sandals", label: "Sandals", group: "Clothing", story: "Slap, slap", color: "#FF8A3D",
  body: "rubber", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M13 4 C19 4 21 10 20 18 C19 25 20 30 20 35 C20 41 17 44.4 13 44.4 C9 44.4 6 41 6 35 C6 30 7 25 6 18 C5 10 7 4 13 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 4 C19 4 21 10 20 18 C19 25 20 30 20 35 C20 41 17 44.4 13 44.4 C9 44.4 6 41 6 35 C6 30 7 25 6 18 C5 10 7 4 13 4 Z" fill="#FF8A3D"/>
    <path d="M7.6 22 L13 12 L18.4 22" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M35 4 C41 4 43 10 42 18 C41 25 42 30 42 35 C42 41 39 44.4 35 44.4 C31 44.4 28 41 28 35 C28 30 29 25 28 18 C27 10 29 4 35 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M35 4 C41 4 43 10 42 18 C41 25 42 30 42 35 C42 41 39 44.4 35 44.4 C31 44.4 28 41 28 35 C28 30 29 25 28 18 C27 10 29 4 35 4 Z" fill="#FF8A3D"/>
    <path d="M29.6 22 L35 12 L40.4 22" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M13 4 C19 4 21 10 20 18 C19 25 20 30 20 35 C20 41 17 44.4 13 44.4 C9 44.4 6 41 6 35 C6 30 7 25 6 18 C5 10 7 4 13 4 Z"/>
    <path d="M13 4 C19 4 21 10 20 18 C19 25 20 30 20 35 C20 41 17 44.4 13 44.4 C9 44.4 6 41 6 35 C6 30 7 25 6 18 C5 10 7 4 13 4 Z"/>
    <path class="ko" d="M7.72 22.06 Q9.22 22.87 10.02 21.38 L12.62 16.57 Q13 15.86 13.38 16.57 L15.98 21.38 Q16.78 22.87 18.28 22.06 L18.52 21.94 Q20.02 21.13 19.21 19.63 L13.38 8.84 Q13 8.14 12.62 8.84 L6.79 19.63 Q5.98 21.13 7.48 21.94 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M35 4 C41 4 43 10 42 18 C41 25 42 30 42 35 C42 41 39 44.4 35 44.4 C31 44.4 28 41 28 35 C28 30 29 25 28 18 C27 10 29 4 35 4 Z"/>
    <path d="M35 4 C41 4 43 10 42 18 C41 25 42 30 42 35 C42 41 39 44.4 35 44.4 C31 44.4 28 41 28 35 C28 30 29 25 28 18 C27 10 29 4 35 4 Z"/>
    <path class="ko" d="M29.72 22.06 Q31.22 22.87 32.02 21.38 L34.62 16.57 Q35 15.86 35.38 16.57 L37.98 21.38 Q38.78 22.87 40.28 22.06 L40.52 21.94 Q42.02 21.13 41.21 19.63 L35.38 8.84 Q35 8.14 34.62 8.84 L28.79 19.63 Q27.98 21.13 29.48 21.94 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M13 4 C19 4 21 10 20 18 C19 25 20 30 20 35 C20 41 17 44.4 13 44.4 C9 44.4 6 41 6 35 C6 30 7 25 6 18 C5 10 7 4 13 4 Z"/>
    <path d="M7.6 22 L13 12 L18.4 22"/>
    </g>
    <g data-part="right">
    <path class="s" d="M35 4 C41 4 43 10 42 18 C41 25 42 30 42 35 C42 41 39 44.4 35 44.4 C31 44.4 28 41 28 35 C28 30 29 25 28 18 C27 10 29 4 35 4 Z"/>
    <path d="M29.6 22 L35 12 L40.4 22"/>
    </g>`,
  pen: { 0: [8, 6.8], 2: [8, 6.8] },
  parts: { left: null, right: null },
  motion: [
    { verb: "slide", part: "left", by: [0, -3], hold: 50, sfx: "chop" },
    { verb: "slide", part: "right", by: [0, -3], hold: 50, sfx: "none", delay: 170 },
  ],
};
