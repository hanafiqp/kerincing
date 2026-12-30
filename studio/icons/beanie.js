// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "beanie", label: "Beanie", group: "Clothing", story: "Pom-pom wobbles", color: "#16B8C4", accent: "#FF8A3D",
  body: "cloth", size: 0.2,
  glass: { front: ["hat"], back: ["pom", "cuff"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pom">
    <path class="sh" d="M18.4 8 A5.6 5.6 0 1 0 29.6 8 A5.6 5.6 0 1 0 18.4 8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18.4 8 A5.6 5.6 0 1 0 29.6 8 A5.6 5.6 0 1 0 18.4 8 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="hat">
    <path class="sh" d="M7 31 C7 19 14 13 24 13 C34 13 41 19 41 31 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M7 31 C7 19 14 13 24 13 C34 13 41 19 41 31 Z" fill="#16B8C4"/>
    <path d="M17 18 L15 29 M24 16.4 L24 29 M31 18 L33 29" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="cuff">
    <path class="sh" d="M8.4 31 H39.6 A4.4 4.4 0 0 1 44 35.4 V38 A4.4 4.4 0 0 1 39.6 42.4 H8.4 A4.4 4.4 0 0 1 4 38 V35.4 A4.4 4.4 0 0 1 8.4 31 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8.4 31 H39.6 A4.4 4.4 0 0 1 44 35.4 V38 A4.4 4.4 0 0 1 39.6 42.4 H8.4 A4.4 4.4 0 0 1 4 38 V35.4 A4.4 4.4 0 0 1 8.4 31 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pom">
    <path class="gap" d="M18.4 8 A5.6 5.6 0 1 0 29.6 8 A5.6 5.6 0 1 0 18.4 8 Z"/>
    <path d="M18.4 8 A5.6 5.6 0 1 0 29.6 8 A5.6 5.6 0 1 0 18.4 8 Z"/>
    </g>
    <g data-part="hat">
    <path class="gap" d="M7 31 C7 19 14 13 24 13 C34 13 41 19 41 31 Z"/>
    <path d="M7 31 C7 19 14 13 24 13 C34 13 41 19 41 31 Z"/>
    <path class="ko" d="M16.9 17.98 Q15.62 17.75 15.39 19.03 L13.85 27.47 Q13.62 28.75 14.9 28.98 L15.1 29.02 Q16.38 29.25 16.61 27.97 L18.15 19.53 Q18.38 18.25 17.1 18.02 Z"/>
    <path class="ko" d="M23.9 16.4 Q22.6 16.4 22.6 17.7 L22.6 27.7 Q22.6 29 23.9 29 L24.1 29 Q25.4 29 25.4 27.7 L25.4 17.7 Q25.4 16.4 24.1 16.4 Z"/>
    <path class="ko" d="M30.9 18.02 Q29.62 18.25 29.85 19.53 L31.39 27.97 Q31.62 29.25 32.9 29.02 L33.1 28.98 Q34.38 28.75 34.15 27.47 L32.61 19.03 Q32.38 17.75 31.1 17.98 Z"/>
    </g>
    <g data-part="cuff">
    <path class="gap" d="M8.4 31 H39.6 A4.4 4.4 0 0 1 44 35.4 V38 A4.4 4.4 0 0 1 39.6 42.4 H8.4 A4.4 4.4 0 0 1 4 38 V35.4 A4.4 4.4 0 0 1 8.4 31 Z"/>
    <path d="M8.4 31 H39.6 A4.4 4.4 0 0 1 44 35.4 V38 A4.4 4.4 0 0 1 39.6 42.4 H8.4 A4.4 4.4 0 0 1 4 38 V35.4 A4.4 4.4 0 0 1 8.4 31 Z"/>
    </g>`,
  line: `
    <g data-part="pom">
    <path class="s ac" d="M18.4 8 A5.6 5.6 0 1 0 29.6 8 A5.6 5.6 0 1 0 18.4 8 Z"/>
    </g>
    <g data-part="hat">
    <path class="s" d="M7 31 C7 19 14 13 24 13 C34 13 41 19 41 31 Z"/>
    <path d="M17 18 L15 29 M24 16.4 L24 29 M31 18 L33 29"/>
    </g>
    <g data-part="cuff">
    <path class="s ac" d="M8.4 31 H39.6 A4.4 4.4 0 0 1 44 35.4 V38 A4.4 4.4 0 0 1 39.6 42.4 H8.4 A4.4 4.4 0 0 1 4 38 V35.4 A4.4 4.4 0 0 1 8.4 31 Z"/>
    </g>`,
  pen: { 1: [38, 6.5], 3: [49.4, 6.8] },
  parts: { pom: null, hat: null, cuff: null },
  motion: [
    { verb: "ring", part: "pom", pivot: [24, 13], style: "rattle", amp: 12, cycles: 3, tone: "none", sfx: "rustle" },
    { verb: "press", part: "hat", depth: 1, sfx: "none" },
  ],
};
