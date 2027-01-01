// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "toolbox-search", label: "Toolbox search", group: "Tool actions", story: "Tools rattle, lens looks round", color: "#F2453D", accent: "#46C8FF", accent2: "#FFC93C",
  body: "metal", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tools">
    <path d="M9 36 V28 C7 27 6.8 24.5 6.8 23.5 V20 H9.8 V23.5 H13 V20 H16 V23.5 C16 24.5 15.8 27 13.8 28 V36 Z" fill="#B4C3D8"/>
    <path d="M18 36 V22 A3 3 0 0 1 21 19 H22 A3 3 0 0 1 25 22 V36 Z" fill="#FFC93C"/>
    </g>
    <path class="sh" d="M5 23 H43 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 Z" fill="#C42C25" transform="translate(0 1.4)"/>
    <path d="M5 23 H43 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 Z" fill="#F2453D"/>
    <rect class="dt" x="5" y="32" width="38" height="1.6" fill="#C42C25"/>
    <g data-part="lid">
    <path d="M14 16 V11.5 A4.5 4.5 0 0 1 18.5 7 H29.5 A4.5 4.5 0 0 1 34 11.5 V16 H29 V12 H19 V16 Z" fill="#3D4A66"/>
    <path d="M5 24 V19 A4 4 0 0 1 9 15 H39 A4 4 0 0 1 43 19 V24 Z" fill="#F2453D"/>
    <path class="sh" d="M5 22.4 H43 V24 H5 Z" fill="#C42C25"/>
    <rect class="hl" x="10" y="16.6" width="28" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path data-part="latchL" d="M10 20.5 H16 V26.5 A1.5 1.5 0 0 1 14.5 28 H11.5 A1.5 1.5 0 0 1 10 26.5 Z" fill="#FFDCD9"/>
    <path data-part="latchR" d="M32 20.5 H38 V26.5 A1.5 1.5 0 0 1 36.5 28 H33.5 A1.5 1.5 0 0 1 32 26.5 Z" fill="#FFDCD9"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="tools">
    <path d="M9 36 V28 C7 27 6.8 24.5 6.8 23.5 V20 H9.8 V23.5 H13 V20 H16 V23.5 C16 24.5 15.8 27 13.8 28 V36 Z"/>
    <path d="M18 36 V22 A3 3 0 0 1 21 19 H22 A3 3 0 0 1 25 22 V36 Z"/>
    </g>
    <path class="gap" d="M5 23 H43 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 Z"/>
    <path d="M5 23 H43 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 Z"/>
    <g data-part="lid">
    <path d="M14 16 V11.5 A4.5 4.5 0 0 1 18.5 7 H29.5 A4.5 4.5 0 0 1 34 11.5 V16 H29 V12 H19 V16 Z"/>
    <path class="gap" d="M5 24 V19 A4 4 0 0 1 9 15 H39 A4 4 0 0 1 43 19 V24 Z"/>
    <path d="M5 24 V19 A4 4 0 0 1 9 15 H39 A4 4 0 0 1 43 19 V24 Z"/>
    <path data-part="latchL" class="ko" d="M10 20.5 H16 V26.5 A1.5 1.5 0 0 1 14.5 28 H11.5 A1.5 1.5 0 0 1 10 26.5 Z"/>
    <path data-part="latchR" class="ko" d="M32 20.5 H38 V26.5 A1.5 1.5 0 0 1 36.5 28 H33.5 A1.5 1.5 0 0 1 32 26.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="tools">
    <path class="s lt" d="M9 36 V28 C7 27 6.8 24.5 6.8 23.5 V20 H9.8 V23.5 H13 V20 H16 V23.5 C16 24.5 15.8 27 13.8 28 V36 Z"/>
    <path class="s a2" d="M18 36 V22 A3 3 0 0 1 21 19 H22 A3 3 0 0 1 25 22 V36 Z"/>
    </g>
    <path class="s" d="M5 23 H43 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 Z"/>
    <g data-part="lid">
    <path class="s" d="M14 16 V11.5 A4.5 4.5 0 0 1 18.5 7 H29.5 A4.5 4.5 0 0 1 34 11.5 V16 H29 V12 H19 V16 Z"/>
    <path class="s" d="M5 24 V19 A4 4 0 0 1 9 15 H39 A4 4 0 0 1 43 19 V24 Z"/>
    <path data-part="latchL" class="s lt" d="M10 20.5 H16 V26.5 A1.5 1.5 0 0 1 14.5 28 H11.5 A1.5 1.5 0 0 1 10 26.5 Z"/>
    <path data-part="latchR" class="s lt" d="M32 20.5 H38 V26.5 A1.5 1.5 0 0 1 36.5 28 H33.5 A1.5 1.5 0 0 1 32 26.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 2: [75.2, 7.4], 3: "M31.51 14.74 L31.47 12.17 Q31.45 11.44 31.13 10.79 L30.81 10.13 L29.61 9.82 Q28.41 9.5 27.17 9.5 L19.22 9.53 Q18.5 9.54 17.84 9.84 Q17.19 10.13 16.87 10.78 Q16.55 11.44 16.53 12.17 L16.49 14.74", 4: [7.4, 6.5], 7: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, tools: "base", lid: "base", latchL: "lid", latchR: "lid", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "rattle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
