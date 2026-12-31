// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "french-press", label: "French press", group: "Kitchen things", story: "Push it down slowly", color: "#16B8C4", accent: "#FF8A3D",
  body: "glass", size: 0.8,
  glass: { front: ["jar", "handle"], back: ["plunger"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plunger">
    <path class="sh" d="M19.2 5 A1.8 1.8 0 0 1 22.8 5 L22.8 18 A1.8 1.8 0 0 1 19.2 18 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19.2 5 A1.8 1.8 0 0 1 22.8 5 L22.8 18 A1.8 1.8 0 0 1 19.2 18 Z" fill="#FF8A3D"/>
    <path class="sh" d="M17.6 4.6 A3.4 3.4 0 1 0 24.4 4.6 A3.4 3.4 0 1 0 17.6 4.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17.6 4.6 A3.4 3.4 0 1 0 24.4 4.6 A3.4 3.4 0 1 0 17.6 4.6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M11 10 H31 A2 2 0 0 1 33 12 V13.4 A2 2 0 0 1 31 15.4 H11 A2 2 0 0 1 9 13.4 V12 A2 2 0 0 1 11 10 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11 10 H31 A2 2 0 0 1 33 12 V13.4 A2 2 0 0 1 31 15.4 H11 A2 2 0 0 1 9 13.4 V12 A2 2 0 0 1 11 10 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="jar">
    <path class="sh" d="M10 17 H32 V40.4 A4 4 0 0 1 28 44.4 H14 A4 4 0 0 1 10 40.4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 17 H32 V40.4 A4 4 0 0 1 28 44.4 H14 A4 4 0 0 1 10 40.4 Z" fill="#16B8C4"/>
    <path d="M13.6 26 H28.4 V39 A1.8 1.8 0 0 1 26.6 40.8 H15.4 A1.8 1.8 0 0 1 13.6 39 Z" fill="#cceff2"/>
    </g>
    <g data-part="handle">
    <path class="sh" d="M32 22.3 Q32 23.3 33 23.3 L35.35 23.3 Q38.7 23.3 38.7 26.65 L38.7 29.35 Q38.7 32.7 35.35 32.7 L33 32.7 Q32 32.7 32 33.7 L32 36.3 Q32 37.3 33 37.3 L39.3 37.3 Q43.3 37.3 43.3 33.3 L43.3 22.7 Q43.3 18.7 39.3 18.7 L33 18.7 Q32 18.7 32 19.7 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M32 22.3 Q32 23.3 33 23.3 L35.35 23.3 Q38.7 23.3 38.7 26.65 L38.7 29.35 Q38.7 32.7 35.35 32.7 L33 32.7 Q32 32.7 32 33.7 L32 36.3 Q32 37.3 33 37.3 L39.3 37.3 Q43.3 37.3 43.3 33.3 L43.3 22.7 Q43.3 18.7 39.3 18.7 L33 18.7 Q32 18.7 32 19.7 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plunger">
    <path class="gap" d="M19.2 5 A1.8 1.8 0 0 1 22.8 5 L22.8 18 A1.8 1.8 0 0 1 19.2 18 Z"/>
    <path d="M19.2 5 A1.8 1.8 0 0 1 22.8 5 L22.8 18 A1.8 1.8 0 0 1 19.2 18 Z"/>
    <path class="gap" d="M17.6 4.6 A3.4 3.4 0 1 0 24.4 4.6 A3.4 3.4 0 1 0 17.6 4.6 Z"/>
    <path d="M17.6 4.6 A3.4 3.4 0 1 0 24.4 4.6 A3.4 3.4 0 1 0 17.6 4.6 Z"/>
    <path class="gap" d="M11 10 H31 A2 2 0 0 1 33 12 V13.4 A2 2 0 0 1 31 15.4 H11 A2 2 0 0 1 9 13.4 V12 A2 2 0 0 1 11 10 Z"/>
    <path d="M11 10 H31 A2 2 0 0 1 33 12 V13.4 A2 2 0 0 1 31 15.4 H11 A2 2 0 0 1 9 13.4 V12 A2 2 0 0 1 11 10 Z"/>
    </g>
    <g data-part="jar">
    <path class="gap" d="M10 17 H32 V40.4 A4 4 0 0 1 28 44.4 H14 A4 4 0 0 1 10 40.4 Z"/>
    <path d="M10 17 H32 V40.4 A4 4 0 0 1 28 44.4 H14 A4 4 0 0 1 10 40.4 Z"/>
    <path class="ko" d="M13.6 26 H28.4 V39 A1.8 1.8 0 0 1 26.6 40.8 H15.4 A1.8 1.8 0 0 1 13.6 39 Z"/>
    </g>
    <g data-part="handle">
    <path class="gap" d="M32 22.3 Q32 23.3 33 23.3 L35.35 23.3 Q38.7 23.3 38.7 26.65 L38.7 29.35 Q38.7 32.7 35.35 32.7 L33 32.7 Q32 32.7 32 33.7 L32 36.3 Q32 37.3 33 37.3 L39.3 37.3 Q43.3 37.3 43.3 33.3 L43.3 22.7 Q43.3 18.7 39.3 18.7 L33 18.7 Q32 18.7 32 19.7 Z"/>
    <path d="M32 22.3 Q32 23.3 33 23.3 L35.35 23.3 Q38.7 23.3 38.7 26.65 L38.7 29.35 Q38.7 32.7 35.35 32.7 L33 32.7 Q32 32.7 32 33.7 L32 36.3 Q32 37.3 33 37.3 L39.3 37.3 Q43.3 37.3 43.3 33.3 L43.3 22.7 Q43.3 18.7 39.3 18.7 L33 18.7 Q32 18.7 32 19.7 Z"/>
    </g>`,
  line: `
    <g data-part="plunger">
    <path class="s ac" d="M19.2 5 A1.8 1.8 0 0 1 22.8 5 L22.8 18 A1.8 1.8 0 0 1 19.2 18 Z"/>
    <path class="s ac" d="M17.6 4.6 A3.4 3.4 0 1 0 24.4 4.6 A3.4 3.4 0 1 0 17.6 4.6 Z"/>
    <path class="s ac" d="M11 10 H31 A2 2 0 0 1 33 12 V13.4 A2 2 0 0 1 31 15.4 H11 A2 2 0 0 1 9 13.4 V12 A2 2 0 0 1 11 10 Z"/>
    </g>
    <g data-part="jar">
    <path class="s" d="M10 17 H32 V40.4 A4 4 0 0 1 28 44.4 H14 A4 4 0 0 1 10 40.4 Z"/>
    <path class="s lt" d="M13.6 26 H28.4 V39 A1.8 1.8 0 0 1 26.6 40.8 H15.4 A1.8 1.8 0 0 1 13.6 39 Z"/>
    </g>
    <g data-part="handle">
    <path class="s" d="M32 22.3 Q32 23.3 33 23.3 L35.35 23.3 Q38.7 23.3 38.7 26.65 L38.7 29.35 Q38.7 32.7 35.35 32.7 L33 32.7 Q32 32.7 32 33.7 L32 36.3 Q32 37.3 33 37.3 L39.3 37.3 Q43.3 37.3 43.3 33.3 L43.3 22.7 Q43.3 18.7 39.3 18.7 L33 18.7 Q32 18.7 32 19.7 Z"/>
    </g>`,
  pen: { 0: "M21 4.7 L21 18.3", 2: "M10.3 12.7 L31.7 12.7", 3: [86.6, 6.8], 5: "M32 21 L36.5 21 Q41 21 41 25.5 L41 30.5 Q41 35 36.5 35 L32 35" },
  parts: { plunger: null, jar: null, handle: null },
  motion: [
    { verb: "slide", part: "plunger", by: [0, 3.4], hold: 160, sfx: "squish" },
  ],
};
