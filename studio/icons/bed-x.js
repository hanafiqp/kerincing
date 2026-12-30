// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bed-x", label: "Bed x", group: "Travel actions", story: "Springs give, x shakes no", color: "#D6336C", accent: "#FFC83D",
  body: "wood", size: 2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M8 33 H40 V37.5 H8 Z" fill="#C47A00"/>
    <path class="sh" d="M11 26 H37 A2 2 0 0 1 39 28 V33.5 H9 V28 A2 2 0 0 1 11 26 Z" fill="#E9C6D4" transform="translate(0 1)"/>
    <path d="M11 26 H37 A2 2 0 0 1 39 28 V33.5 H9 V28 A2 2 0 0 1 11 26 Z" fill="#FFF6F9"/>
    <path class="sh" d="M13 19.5 H17.5 A3.5 3.5 0 0 1 21 23 V23.5 A3 3 0 0 1 18 26.5 H12.5 A3 3 0 0 1 9.5 23.5 V23 A3.5 3.5 0 0 1 13 19.5 Z" fill="#E9C6D4" transform="translate(0 1.2)"/>
    <path d="M13 19.5 H17.5 A3.5 3.5 0 0 1 21 23 V23.5 A3 3 0 0 1 18 26.5 H12.5 A3 3 0 0 1 9.5 23.5 V23 A3.5 3.5 0 0 1 13 19.5 Z" fill="#fff"/>
    <path class="sh" d="M6.5 9 A2.5 2.5 0 0 1 9 11.5 V41 A1.5 1.5 0 0 1 7.5 42.5 H5.5 A1.5 1.5 0 0 1 4 41 V11.5 A2.5 2.5 0 0 1 6.5 9 Z" fill="#C47A00" transform="translate(0 1.2)"/>
    <path d="M6.5 9 A2.5 2.5 0 0 1 9 11.5 V41 A1.5 1.5 0 0 1 7.5 42.5 H5.5 A1.5 1.5 0 0 1 4 41 V11.5 A2.5 2.5 0 0 1 6.5 9 Z" fill="#F59F00"/>
    <path class="sh" d="M41.5 22 A2.5 2.5 0 0 1 44 24.5 V41 A1.5 1.5 0 0 1 42.5 42.5 H40.5 A1.5 1.5 0 0 1 39 41 V24.5 A2.5 2.5 0 0 1 41.5 22 Z" fill="#C47A00" transform="translate(0 1.2)"/>
    <path d="M41.5 22 A2.5 2.5 0 0 1 44 24.5 V41 A1.5 1.5 0 0 1 42.5 42.5 H40.5 A1.5 1.5 0 0 1 39 41 V24.5 A2.5 2.5 0 0 1 41.5 22 Z" fill="#F59F00"/>
    <rect class="dt" x="5.5" y="14" width="2" height="8" rx="1" fill="#fff" opacity=".4"/>
    <path class="sh" d="M28 23 H36 A3 3 0 0 1 39 26 V34.5 H28 Z" fill="#A61E4D" transform="translate(0 1.2)"/>
    <path d="M28 23 H36 A3 3 0 0 1 39 26 V34.5 H28 Z" fill="#D6336C"/>
    <rect class="dt" x="28" y="29" width="11" height="1.6" fill="#FFDEEB" opacity=".6"/>
    <g data-part="flap">
    <path d="M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z" fill="#D6336C"/>
    <rect class="dt" x="19" y="29" width="9" height="1.6" fill="#FFDEEB" opacity=".6"/>
    <rect class="hl" x="21" y="24.6" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="flapBack" opacity="0">
    <path d="M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z" fill="#FFDEEB"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8 33 H40 V37.5 H8 Z"/>
    <path class="gap" d="M11 26 H37 A2 2 0 0 1 39 28 V33.5 H9 V28 A2 2 0 0 1 11 26 Z"/>
    <path d="M11 26 H37 A2 2 0 0 1 39 28 V33.5 H9 V28 A2 2 0 0 1 11 26 Z"/>
    <path class="gap" d="M13 19.5 H17.5 A3.5 3.5 0 0 1 21 23 V23.5 A3 3 0 0 1 18 26.5 H12.5 A3 3 0 0 1 9.5 23.5 V23 A3.5 3.5 0 0 1 13 19.5 Z"/>
    <path class="ko" d="M13 19.5 H17.5 A3.5 3.5 0 0 1 21 23 V23.5 A3 3 0 0 1 18 26.5 H12.5 A3 3 0 0 1 9.5 23.5 V23 A3.5 3.5 0 0 1 13 19.5 Z"/>
    <rect class="ko" x="19.5" y="28" width="8.5" height="5.5"/>
    <path class="gap" d="M6.5 9 A2.5 2.5 0 0 1 9 11.5 V41 A1.5 1.5 0 0 1 7.5 42.5 H5.5 A1.5 1.5 0 0 1 4 41 V11.5 A2.5 2.5 0 0 1 6.5 9 Z"/>
    <path d="M6.5 9 A2.5 2.5 0 0 1 9 11.5 V41 A1.5 1.5 0 0 1 7.5 42.5 H5.5 A1.5 1.5 0 0 1 4 41 V11.5 A2.5 2.5 0 0 1 6.5 9 Z"/>
    <path class="gap" d="M41.5 22 A2.5 2.5 0 0 1 44 24.5 V41 A1.5 1.5 0 0 1 42.5 42.5 H40.5 A1.5 1.5 0 0 1 39 41 V24.5 A2.5 2.5 0 0 1 41.5 22 Z"/>
    <path d="M41.5 22 A2.5 2.5 0 0 1 44 24.5 V41 A1.5 1.5 0 0 1 42.5 42.5 H40.5 A1.5 1.5 0 0 1 39 41 V24.5 A2.5 2.5 0 0 1 41.5 22 Z"/>
    <path class="gap" d="M28 23 H36 A3 3 0 0 1 39 26 V34.5 H28 Z"/>
    <path d="M28 23 H36 A3 3 0 0 1 39 26 V34.5 H28 Z"/>
    <g data-part="flap">
    <path class="gap" d="M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z"/>
    <path d="M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z"/>
    </g>
    <g data-part="flapBack" opacity="0">
    <path class="gap" d="M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z"/>
    <path class="t2" d="M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M7 9 A3 3 0 0 1 10 12 V32 H38 V24 A3 3 0 0 1 44 24 V41 A1.5 1.5 0 0 1 42.5 42.5 H39.5 A1.5 1.5 0 0 1 38 41 V38 H10 V41 A1.5 1.5 0 0 1 8.5 42.5 H5.5 A1.5 1.5 0 0 1 4 41 V12 A3 3 0 0 1 7 9 Z"/>
    <path class="s lt" d="M12 26 H36 A2 2 0 0 1 38 28 V33.5 H10 V28 A2 2 0 0 1 12 26 Z"/>
    <path class="s lt" d="M13 19.5 H17.5 A3.5 3.5 0 0 1 21 23 V23.5 A3 3 0 0 1 18 26.5 H12.5 A3 3 0 0 1 9.5 23.5 V23 A3.5 3.5 0 0 1 13 19.5 Z"/>
    <path class="s" d="M28 23 H36 A3 3 0 0 1 39 26 V34.5 H28 Z"/>
    <g data-part="flap">
    <path class="s" d="M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z"/>
    </g>
    <g data-part="flapBack" opacity="0">
    <path class="s lt" d="M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: "M6.99 35 L41.02 35 M6.98 41.13 L7.03 10.31 M40.96 22.31 L41.04 41.13", 1: "M36.7 29.75 L11.3 29.75", 6: [13.4, 6.2] },
  parts: { base: null, flap: "base", flapBack: "base", mark: null },
  motion: [
    { verb: "press", depth: 2, sfx: "boing", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
