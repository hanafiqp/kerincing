// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "prism", label: "Prism", group: "Science", story: "Splits light into colors", color: "#46B8FF", accent: "#FF8A2B",
  body: "glass", size: 0.6,
  glass: { front: ["tri"], back: ["ray", "out"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ray">
    <path class="sh" d="M4.27 31.69 A1.9 1.9 0 0 1 2.53 28.31 L16.13 21.31 A1.9 1.9 0 0 1 17.87 24.69 Z" fill="#c16b2c" transform="translate(0 1.6)"/>
    <path d="M4.27 31.69 A1.9 1.9 0 0 1 2.53 28.31 L16.13 21.31 A1.9 1.9 0 0 1 17.87 24.69 Z" fill="#FF8A2B"/>
    </g>
    <g data-part="tri">
    <path class="sh" d="M22.37 7.98 Q24 5 25.63 7.98 L40.37 35.02 Q42 38 38.6 38 L9.4 38 Q6 38 7.63 35.02 Z" fill="#388dc9" transform="translate(0 1.6)"/>
    <path d="M22.37 7.98 Q24 5 25.63 7.98 L40.37 35.02 Q42 38 38.6 38 L9.4 38 Q6 38 7.63 35.02 Z" fill="#46B8FF"/>
    <path d="M23.26 17.02 Q24 15.6 24.74 17.02 L31.86 30.58 Q32.6 32 31 32 L17 32 Q15.4 32 16.14 30.58 Z" fill="#d6efff"/>
    </g>
    <g data-part="out">
    <path class="sh" d="M33.54 21.61 A1.7 1.7 0 0 1 32.46 18.39 L44.46 14.39 A1.7 1.7 0 0 1 45.54 17.61 Z" fill="#c16b2c" transform="translate(0 1.6)"/>
    <path d="M33.54 21.61 A1.7 1.7 0 0 1 32.46 18.39 L44.46 14.39 A1.7 1.7 0 0 1 45.54 17.61 Z" fill="#FF8A2B"/>
    <path class="sh" d="M35 27.1 A1.7 1.7 0 0 1 35 23.7 L45.4 23.7 A1.7 1.7 0 0 1 45.4 27.1 Z" fill="#c16b2c" transform="translate(0 1.6)"/>
    <path d="M35 27.1 A1.7 1.7 0 0 1 35 23.7 L45.4 23.7 A1.7 1.7 0 0 1 45.4 27.1 Z" fill="#FF8A2B"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ray">
    <path class="gap" d="M4.27 31.69 A1.9 1.9 0 0 1 2.53 28.31 L16.13 21.31 A1.9 1.9 0 0 1 17.87 24.69 Z"/>
    <path d="M4.27 31.69 A1.9 1.9 0 0 1 2.53 28.31 L16.13 21.31 A1.9 1.9 0 0 1 17.87 24.69 Z"/>
    </g>
    <g data-part="tri">
    <path class="gap" d="M22.37 7.98 Q24 5 25.63 7.98 L40.37 35.02 Q42 38 38.6 38 L9.4 38 Q6 38 7.63 35.02 Z"/>
    <path d="M22.37 7.98 Q24 5 25.63 7.98 L40.37 35.02 Q42 38 38.6 38 L9.4 38 Q6 38 7.63 35.02 Z"/>
    <path class="ko" d="M23.26 17.02 Q24 15.6 24.74 17.02 L31.86 30.58 Q32.6 32 31 32 L17 32 Q15.4 32 16.14 30.58 Z"/>
    </g>
    <g data-part="out">
    <path class="gap" d="M33.54 21.61 A1.7 1.7 0 0 1 32.46 18.39 L44.46 14.39 A1.7 1.7 0 0 1 45.54 17.61 Z"/>
    <path d="M33.54 21.61 A1.7 1.7 0 0 1 32.46 18.39 L44.46 14.39 A1.7 1.7 0 0 1 45.54 17.61 Z"/>
    <path class="gap" d="M35 27.1 A1.7 1.7 0 0 1 35 23.7 L45.4 23.7 A1.7 1.7 0 0 1 45.4 27.1 Z"/>
    <path d="M35 27.1 A1.7 1.7 0 0 1 35 23.7 L45.4 23.7 A1.7 1.7 0 0 1 45.4 27.1 Z"/>
    </g>`,
  line: `
    <g data-part="ray">
    <path class="s ac" d="M4.27 31.69 A1.9 1.9 0 0 1 2.53 28.31 L16.13 21.31 A1.9 1.9 0 0 1 17.87 24.69 Z"/>
    </g>
    <g data-part="tri">
    <path class="s" d="M22.37 7.98 Q24 5 25.63 7.98 L40.37 35.02 Q42 38 38.6 38 L9.4 38 Q6 38 7.63 35.02 Z"/>
    <path class="s lt" d="M23.26 17.02 Q24 15.6 24.74 17.02 L31.86 30.58 Q32.6 32 31 32 L17 32 Q15.4 32 16.14 30.58 Z"/>
    </g>
    <g data-part="out">
    <path class="s ac" d="M33.54 21.61 A1.7 1.7 0 0 1 32.46 18.39 L44.46 14.39 A1.7 1.7 0 0 1 45.54 17.61 Z"/>
    <path class="s ac" d="M35 27.1 A1.7 1.7 0 0 1 35 23.7 L45.4 23.7 A1.7 1.7 0 0 1 45.4 27.1 Z"/>
    </g>`,
  pen: { 0: "M3.04 30.18 L17.36 22.82", 1: [5.6, 7.2], 3: "M32.81 20.06 L45.19 15.94", 4: "M34.8 25.4 L45.6 25.4" },
  parts: { ray: null, tri: null, out: null },
  motion: [
    { verb: "pop", part: "tri", scale: 1.08, sfx: "sparkle" },
    { verb: "slide", part: "out", by: [3, 0], hold: 120, sfx: "none", delay: 140 },
  ],
};
