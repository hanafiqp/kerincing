// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "botanical-dome", label: "Botanical dome", group: "Sights", story: "Warm and green inside", color: "#2FC274", accent: "#FF8A3D",
  body: "glass", size: 5,
  glass: { front: ["dome"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dome">
    <path class="sh" d="M4 36 A20 25 0 0 1 44 36 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4 36 A20 25 0 0 1 44 36 Z" fill="#2FC274"/>
    <path d="M24 12 L24 35 M13 19 L16 35 M35 19 L32 35 M8 25 L40 25" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="base">
    <path class="sh" d="M6 36 H42 A2.6 2.6 0 0 1 44.6 38.6 V41.4 A2.6 2.6 0 0 1 42 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V38.6 A2.6 2.6 0 0 1 6 36 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6 36 H42 A2.6 2.6 0 0 1 44.6 38.6 V41.4 A2.6 2.6 0 0 1 42 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V38.6 A2.6 2.6 0 0 1 6 36 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dome">
    <path class="gap" d="M4 36 A20 25 0 0 1 44 36 Z"/>
    <path d="M4 36 A20 25 0 0 1 44 36 Z"/>
    <path class="ko" d="M23.9 12 Q22.6 12 22.6 13.3 L22.6 33.7 Q22.6 35 23.9 35 L24.1 35 Q25.4 35 25.4 33.7 L25.4 13.3 Q25.4 12 24.1 12 Z"/>
    <path class="ko" d="M12.9 19.02 Q11.62 19.26 11.86 20.54 L14.38 33.98 Q14.62 35.26 15.9 35.02 L16.1 34.98 Q17.38 34.74 17.14 33.46 L14.62 20.02 Q14.38 18.74 13.1 18.98 Z"/>
    <path class="ko" d="M34.9 18.98 Q33.62 18.74 33.38 20.02 L30.86 33.46 Q30.62 34.74 31.9 34.98 L32.1 35.02 Q33.38 35.26 33.62 33.98 L36.14 20.54 Q36.38 19.26 35.1 19.02 Z"/>
    <path class="ko" d="M8 25.1 Q8 26.4 9.3 26.4 L38.7 26.4 Q40 26.4 40 25.1 L40 24.9 Q40 23.6 38.7 23.6 L9.3 23.6 Q8 23.6 8 24.9 Z"/>
    </g>
    <g data-part="base">
    <path class="gap" d="M6 36 H42 A2.6 2.6 0 0 1 44.6 38.6 V41.4 A2.6 2.6 0 0 1 42 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V38.6 A2.6 2.6 0 0 1 6 36 Z"/>
    <path d="M6 36 H42 A2.6 2.6 0 0 1 44.6 38.6 V41.4 A2.6 2.6 0 0 1 42 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V38.6 A2.6 2.6 0 0 1 6 36 Z"/>
    </g>`,
  line: `
    <g data-part="dome">
    <path class="s" d="M4 36 A20 25 0 0 1 44 36 Z"/>
    <path d="M24 12 L24 35 M13 19 L16 35 M35 19 L32 35 M8 25 L40 25"/>
    </g>
    <g data-part="base">
    <path class="s ac" d="M6 36 H42 A2.6 2.6 0 0 1 44.6 38.6 V41.4 A2.6 2.6 0 0 1 42 44 H6 A2.6 2.6 0 0 1 3.4 41.4 V38.6 A2.6 2.6 0 0 1 6 36 Z"/>
    </g>`,
  pen: { 2: [48.8, 6.7] },
  parts: { dome: null, base: null },
  motion: [
    { verb: "press", part: "dome", depth: 1.4, sfx: "drip" },
  ],
};
