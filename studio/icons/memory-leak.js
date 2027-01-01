// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "memory-leak", label: "Memory leak", group: "Program flow", story: "A few bytes are missing", color: "#8B5CF6", accent: "#4A90FF",
  body: "ui", size: 0.5,
  glass: { front: ["chip", "drops"], back: ["pins"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pins">
    <path class="sh" d="M10 24 A2 2 0 0 1 14 24 L14 31 A2 2 0 0 1 10 31 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 24 A2 2 0 0 1 14 24 L14 31 A2 2 0 0 1 10 31 Z" fill="#7C8DB5"/>
    <path class="sh" d="M34 24 A2 2 0 0 1 38 24 L38 31 A2 2 0 0 1 34 31 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M34 24 A2 2 0 0 1 38 24 L38 31 A2 2 0 0 1 34 31 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="chip">
    <path class="sh" d="M8.4 5 H39.6 A4.4 4.4 0 0 1 44 9.4 V22.6 A4.4 4.4 0 0 1 39.6 27 H8.4 A4.4 4.4 0 0 1 4 22.6 V9.4 A4.4 4.4 0 0 1 8.4 5 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8.4 5 H39.6 A4.4 4.4 0 0 1 44 9.4 V22.6 A4.4 4.4 0 0 1 39.6 27 H8.4 A4.4 4.4 0 0 1 4 22.6 V9.4 A4.4 4.4 0 0 1 8.4 5 Z" fill="#8B5CF6"/>
    <path d="M13 12 L13 20 M24 12 L24 20 M35 12 L35 20" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="drops">
    <path class="sh" d="M24 29 C27.6 33 28 35 28 35.8 A4 4 0 0 1 20 35.8 C20 35 20.4 33 24 29 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 29 C27.6 33 28 35 28 35.8 A4 4 0 0 1 20 35.8 C20 35 20.4 33 24 29 Z" fill="#4A90FF"/>
    <path class="sh" d="M33 36.8 C35.52 39.6 35.8 41 35.8 41.56 A2.8 2.8 0 0 1 30.2 41.56 C30.2 41 30.48 39.6 33 36.8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M33 36.8 C35.52 39.6 35.8 41 35.8 41.56 A2.8 2.8 0 0 1 30.2 41.56 C30.2 41 30.48 39.6 33 36.8 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pins">
    <path class="gap" d="M10 24 A2 2 0 0 1 14 24 L14 31 A2 2 0 0 1 10 31 Z"/>
    <path d="M10 24 A2 2 0 0 1 14 24 L14 31 A2 2 0 0 1 10 31 Z"/>
    <path class="gap" d="M34 24 A2 2 0 0 1 38 24 L38 31 A2 2 0 0 1 34 31 Z"/>
    <path d="M34 24 A2 2 0 0 1 38 24 L38 31 A2 2 0 0 1 34 31 Z"/>
    </g>
    <g data-part="chip">
    <path class="gap" d="M8.4 5 H39.6 A4.4 4.4 0 0 1 44 9.4 V22.6 A4.4 4.4 0 0 1 39.6 27 H8.4 A4.4 4.4 0 0 1 4 22.6 V9.4 A4.4 4.4 0 0 1 8.4 5 Z"/>
    <path d="M8.4 5 H39.6 A4.4 4.4 0 0 1 44 9.4 V22.6 A4.4 4.4 0 0 1 39.6 27 H8.4 A4.4 4.4 0 0 1 4 22.6 V9.4 A4.4 4.4 0 0 1 8.4 5 Z"/>
    <path class="ko" d="M12.86 12 Q11.16 12 11.16 13.7 L11.16 18.3 Q11.16 20 12.86 20 L13.14 20 Q14.84 20 14.84 18.3 L14.84 13.7 Q14.84 12 13.14 12 Z"/>
    <path class="ko" d="M23.86 12 Q22.16 12 22.16 13.7 L22.16 18.3 Q22.16 20 23.86 20 L24.14 20 Q25.84 20 25.84 18.3 L25.84 13.7 Q25.84 12 24.14 12 Z"/>
    <path class="ko" d="M34.86 12 Q33.16 12 33.16 13.7 L33.16 18.3 Q33.16 20 34.86 20 L35.14 20 Q36.84 20 36.84 18.3 L36.84 13.7 Q36.84 12 35.14 12 Z"/>
    </g>
    <g data-part="drops">
    <path class="gap" d="M24 29 C27.6 33 28 35 28 35.8 A4 4 0 0 1 20 35.8 C20 35 20.4 33 24 29 Z"/>
    <path d="M24 29 C27.6 33 28 35 28 35.8 A4 4 0 0 1 20 35.8 C20 35 20.4 33 24 29 Z"/>
    <path class="gap" d="M33 36.8 C35.52 39.6 35.8 41 35.8 41.56 A2.8 2.8 0 0 1 30.2 41.56 C30.2 41 30.48 39.6 33 36.8 Z"/>
    <path d="M33 36.8 C35.52 39.6 35.8 41 35.8 41.56 A2.8 2.8 0 0 1 30.2 41.56 C30.2 41 30.48 39.6 33 36.8 Z"/>
    </g>`,
  line: `
    <g data-part="pins">
    <path class="s ac" d="M10 24 A2 2 0 0 1 14 24 L14 31 A2 2 0 0 1 10 31 Z"/>
    <path class="s ac" d="M34 24 A2 2 0 0 1 38 24 L38 31 A2 2 0 0 1 34 31 Z"/>
    </g>
    <g data-part="chip">
    <path class="s" d="M8.4 5 H39.6 A4.4 4.4 0 0 1 44 9.4 V22.6 A4.4 4.4 0 0 1 39.6 27 H8.4 A4.4 4.4 0 0 1 4 22.6 V9.4 A4.4 4.4 0 0 1 8.4 5 Z"/>
    <path d="M13 12 L13 20 M24 12 L24 20 M35 12 L35 20"/>
    </g>
    <g data-part="drops">
    <path class="s ac" d="M24 29 C27.6 33 28 35 28 35.8 A4 4 0 0 1 20 35.8 C20 35 20.4 33 24 29 Z"/>
    <path class="s ac" d="M33 36.8 C35.52 39.6 35.8 41 35.8 41.56 A2.8 2.8 0 0 1 30.2 41.56 C30.2 41 30.48 39.6 33 36.8 Z"/>
    </g>`,
  pen: { 0: "M12 23.5 L12 31.5", 1: "M36 23.5 L36 31.5", 2: [39.2, 7.4] },
  parts: { pins: null, chip: null, drops: null },
  motion: [
    { verb: "slide", part: "drops", by: [0, 4], hold: 50, sfx: "drip" },
  ],
};
