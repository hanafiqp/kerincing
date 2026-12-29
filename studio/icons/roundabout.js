// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "roundabout", label: "Roundabout", group: "Car parts", story: "Round you go", color: "#16B8C4", accent: "#FFBE2E",
  body: "metal", size: 1,
  glass: { front: ["ring"], back: ["hub"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ring">
    <path class="sh" d="M13.6 9.4 A18 18 0 0 1 31 7.6 L32.6 3.6 L40 11 L30 15.6 L30.6 13 A11 11 0 0 0 18 14 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M13.6 9.4 A18 18 0 0 1 31 7.6 L32.6 3.6 L40 11 L30 15.6 L30.6 13 A11 11 0 0 0 18 14 Z" fill="#16B8C4"/>
    <path class="sh" d="M41.84 22.29 A18 18 120 0 1 34.7 38.26 L37.37 41.65 L27.26 44.36 L28.27 33.4 L30.23 35.22 A11 11 120 0 0 35.66 23.8 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M41.84 22.29 A18 18 120 0 1 34.7 38.26 L37.37 41.65 L27.26 44.36 L28.27 33.4 L30.23 35.22 A11 11 120 0 0 35.66 23.8 Z" fill="#16B8C4"/>
    <path class="sh" d="M16.56 40.31 A18 18 240 0 1 6.3 26.14 L2.03 26.75 L4.74 16.64 L13.73 23 L11.17 23.78 A11 11 240 0 0 18.34 34.2 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M16.56 40.31 A18 18 240 0 1 6.3 26.14 L2.03 26.75 L4.74 16.64 L13.73 23 L11.17 23.78 A11 11 240 0 0 18.34 34.2 Z" fill="#16B8C4"/>
    </g>
    <g data-part="hub">
    <path class="sh" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ring">
    <path class="gap" d="M13.6 9.4 A18 18 0 0 1 31 7.6 L32.6 3.6 L40 11 L30 15.6 L30.6 13 A11 11 0 0 0 18 14 Z"/>
    <path d="M13.6 9.4 A18 18 0 0 1 31 7.6 L32.6 3.6 L40 11 L30 15.6 L30.6 13 A11 11 0 0 0 18 14 Z"/>
    <path class="gap" d="M41.84 22.29 A18 18 120 0 1 34.7 38.26 L37.37 41.65 L27.26 44.36 L28.27 33.4 L30.23 35.22 A11 11 120 0 0 35.66 23.8 Z"/>
    <path d="M41.84 22.29 A18 18 120 0 1 34.7 38.26 L37.37 41.65 L27.26 44.36 L28.27 33.4 L30.23 35.22 A11 11 120 0 0 35.66 23.8 Z"/>
    <path class="gap" d="M16.56 40.31 A18 18 240 0 1 6.3 26.14 L2.03 26.75 L4.74 16.64 L13.73 23 L11.17 23.78 A11 11 240 0 0 18.34 34.2 Z"/>
    <path d="M16.56 40.31 A18 18 240 0 1 6.3 26.14 L2.03 26.75 L4.74 16.64 L13.73 23 L11.17 23.78 A11 11 240 0 0 18.34 34.2 Z"/>
    </g>
    <g data-part="hub">
    <path class="gap" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    <path d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    </g>`,
  line: `
    <g data-part="ring">
    <path class="s" d="M13.6 9.4 A18 18 0 0 1 31 7.6 L32.6 3.6 L40 11 L30 15.6 L30.6 13 A11 11 0 0 0 18 14 Z"/>
    <path class="s" d="M41.84 22.29 A18 18 120 0 1 34.7 38.26 L37.37 41.65 L27.26 44.36 L28.27 33.4 L30.23 35.22 A11 11 120 0 0 35.66 23.8 Z"/>
    <path class="s" d="M16.56 40.31 A18 18 240 0 1 6.3 26.14 L2.03 26.75 L4.74 16.64 L13.73 23 L11.17 23.78 A11 11 240 0 0 18.34 34.2 Z"/>
    </g>
    <g data-part="hub">
    <path class="s ac" d="M18.6 24 A5.4 5.4 0 1 0 29.4 24 A5.4 5.4 0 1 0 18.6 24 Z"/>
    </g>`,
  parts: { ring: null, hub: null },
  motion: [
    { verb: "spin", part: "ring", pivot: [24, 24], turns: 1, duration: 800, sfx: "motor" },
  ],
};
