// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trampoline", label: "Trampoline", group: "Sports", story: "Boing, up you go", color: "#8B5CF6", accent: "#FF8A3D",
  body: "cloth", size: 2,
  glass: { front: ["bed"], back: ["arrow", "legs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M24 3 L32 12 H27 V20 H21 V12 H16 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 3 L32 12 H27 V20 H21 V12 H16 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="legs">
    <path class="sh" d="M7.84 32.61 A2.2 2.2 0 0 1 12.16 33.39 L10.16 44.39 A2.2 2.2 0 0 1 5.84 43.61 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M7.84 32.61 A2.2 2.2 0 0 1 12.16 33.39 L10.16 44.39 A2.2 2.2 0 0 1 5.84 43.61 Z" fill="#7C8DB5"/>
    <path class="sh" d="M35.84 33.39 A2.2 2.2 0 0 1 40.16 32.61 L42.16 43.61 A2.2 2.2 0 0 1 37.84 44.39 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M35.84 33.39 A2.2 2.2 0 0 1 40.16 32.61 L42.16 43.61 A2.2 2.2 0 0 1 37.84 44.39 Z" fill="#7C8DB5"/>
    <path class="sh" d="M21.8 34 A2.2 2.2 0 0 1 26.2 34 L26.2 44 A2.2 2.2 0 0 1 21.8 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.8 34 A2.2 2.2 0 0 1 26.2 34 L26.2 44 A2.2 2.2 0 0 1 21.8 44 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="bed">
    <path class="sh" d="M3.6 29 C3.6 24.6 12 22 24 22 C36 22 44.4 24.6 44.4 29 C44.4 33.6 36 36 24 36 C12 36 3.6 33.6 3.6 29 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M3.6 29 C3.6 24.6 12 22 24 22 C36 22 44.4 24.6 44.4 29 C44.4 33.6 36 36 24 36 C12 36 3.6 33.6 3.6 29 Z" fill="#8B5CF6"/>
    <path d="M13 29 L35 29" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M24 3 L32 12 H27 V20 H21 V12 H16 Z"/>
    <path d="M24 3 L32 12 H27 V20 H21 V12 H16 Z"/>
    </g>
    <g data-part="legs">
    <path class="gap" d="M7.84 32.61 A2.2 2.2 0 0 1 12.16 33.39 L10.16 44.39 A2.2 2.2 0 0 1 5.84 43.61 Z"/>
    <path d="M7.84 32.61 A2.2 2.2 0 0 1 12.16 33.39 L10.16 44.39 A2.2 2.2 0 0 1 5.84 43.61 Z"/>
    <path class="gap" d="M35.84 33.39 A2.2 2.2 0 0 1 40.16 32.61 L42.16 43.61 A2.2 2.2 0 0 1 37.84 44.39 Z"/>
    <path d="M35.84 33.39 A2.2 2.2 0 0 1 40.16 32.61 L42.16 43.61 A2.2 2.2 0 0 1 37.84 44.39 Z"/>
    <path class="gap" d="M21.8 34 A2.2 2.2 0 0 1 26.2 34 L26.2 44 A2.2 2.2 0 0 1 21.8 44 Z"/>
    <path d="M21.8 34 A2.2 2.2 0 0 1 26.2 34 L26.2 44 A2.2 2.2 0 0 1 21.8 44 Z"/>
    </g>
    <g data-part="bed">
    <path class="gap" d="M3.6 29 C3.6 24.6 12 22 24 22 C36 22 44.4 24.6 44.4 29 C44.4 33.6 36 36 24 36 C12 36 3.6 33.6 3.6 29 Z"/>
    <path d="M3.6 29 C3.6 24.6 12 22 24 22 C36 22 44.4 24.6 44.4 29 C44.4 33.6 36 36 24 36 C12 36 3.6 33.6 3.6 29 Z"/>
    <path class="ko" d="M13 29.1 Q13 30.4 14.3 30.4 L33.7 30.4 Q35 30.4 35 29.1 L35 28.9 Q35 27.6 33.7 27.6 L14.3 27.6 Q13 27.6 13 28.9 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s ac" d="M24 3 L32 12 H27 V20 H21 V12 H16 Z"/>
    </g>
    <g data-part="legs">
    <path class="s ac" d="M7.84 32.61 A2.2 2.2 0 0 1 12.16 33.39 L10.16 44.39 A2.2 2.2 0 0 1 5.84 43.61 Z"/>
    <path class="s ac" d="M35.84 33.39 A2.2 2.2 0 0 1 40.16 32.61 L42.16 43.61 A2.2 2.2 0 0 1 37.84 44.39 Z"/>
    <path class="s ac" d="M21.8 34 A2.2 2.2 0 0 1 26.2 34 L26.2 44 A2.2 2.2 0 0 1 21.8 44 Z"/>
    </g>
    <g data-part="bed">
    <path class="s" d="M3.6 29 C3.6 24.6 12 22 24 22 C36 22 44.4 24.6 44.4 29 C44.4 33.6 36 36 24 36 C12 36 3.6 33.6 3.6 29 Z"/>
    <path d="M13 29 L35 29"/>
    </g>`,
  pen: { 0: "M24 4.5 L24 18.7 M31.52 11.55 L24 4.5 L16.48 11.55", 1: "M10.13 32.31 L7.87 44.69", 2: "M37.87 32.31 L40.13 44.69", 3: "M24 33.3 L24 44.7", 4: [34.4, 6.6] },
  parts: { arrow: null, legs: null, bed: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -4], hold: 50, sfx: "boing" },
    { verb: "press", part: "bed", depth: 2, sfx: "none" },
  ],
};
