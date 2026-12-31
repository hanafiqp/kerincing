// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "street-clock", label: "Street clock", group: "Street", story: "Meet under the clock", color: "#2FC274", accent: "#7C8DB5",
  body: "metal", size: 3,
  glass: { front: ["face"], back: ["pole"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 42 A2.5 2.5 0 0 1 21.5 42 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 42 A2.5 2.5 0 0 1 21.5 42 Z" fill="#7C8DB5"/>
    <path class="sh" d="M14 45.9 A2.3 2.3 0 0 1 14 41.3 L34 41.3 A2.3 2.3 0 0 1 34 45.9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14 45.9 A2.3 2.3 0 0 1 14 41.3 L34 41.3 A2.3 2.3 0 0 1 34 45.9 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="face">
    <path class="sh" d="M11.2 16 A12.8 12.8 0 1 0 36.8 16 A12.8 12.8 0 1 0 11.2 16 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11.2 16 A12.8 12.8 0 1 0 36.8 16 A12.8 12.8 0 1 0 11.2 16 Z" fill="#2FC274"/>
    <path d="M15.2 16 A8.8 8.8 0 1 0 32.8 16 A8.8 8.8 0 1 0 15.2 16 Z" fill="#d1f2e0"/>
    <path d="M24 10.6 L24 16 L28 18" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 42 A2.5 2.5 0 0 1 21.5 42 Z"/>
    <path d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 42 A2.5 2.5 0 0 1 21.5 42 Z"/>
    <path class="gap" d="M14 45.9 A2.3 2.3 0 0 1 14 41.3 L34 41.3 A2.3 2.3 0 0 1 34 45.9 Z"/>
    <path d="M14 45.9 A2.3 2.3 0 0 1 14 41.3 L34 41.3 A2.3 2.3 0 0 1 34 45.9 Z"/>
    </g>
    <g data-part="face">
    <path class="gap" d="M11.2 16 A12.8 12.8 0 1 0 36.8 16 A12.8 12.8 0 1 0 11.2 16 Z"/>
    <path d="M11.2 16 A12.8 12.8 0 1 0 36.8 16 A12.8 12.8 0 1 0 11.2 16 Z"/>
    <path class="ko" d="M15.2 16 A8.8 8.8 0 1 0 32.8 16 A8.8 8.8 0 1 0 15.2 16 Z"/>
    <path class="ko" d="M23.9 10.6 Q22.6 10.6 22.6 11.9 L22.6 16.07 Q22.6 16.87 23.31 17.23 L26.21 18.67 Q27.37 19.26 27.95 18.09 L28.05 17.91 Q28.63 16.74 27.47 16.16 L26.12 15.49 Q25.4 15.13 25.4 14.33 L25.4 11.9 Q25.4 10.6 24.1 10.6 Z"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M21.5 26 A2.5 2.5 0 0 1 26.5 26 L26.5 42 A2.5 2.5 0 0 1 21.5 42 Z"/>
    <path class="s ac" d="M14 45.9 A2.3 2.3 0 0 1 14 41.3 L34 41.3 A2.3 2.3 0 0 1 34 45.9 Z"/>
    </g>
    <g data-part="face">
    <path class="s" d="M11.2 16 A12.8 12.8 0 1 0 36.8 16 A12.8 12.8 0 1 0 11.2 16 Z"/>
    <path class="s lt" d="M15.2 16 A8.8 8.8 0 1 0 32.8 16 A8.8 8.8 0 1 0 15.2 16 Z"/>
    <path d="M24 10.6 L24 16 L28 18"/>
    </g>`,
  pen: { 0: "M24 25 L24 43", 1: "M13.2 43.6 L34.8 43.6", 2: [44.6, 6.2], 3: 0 },
  parts: { pole: null, face: null },
  motion: [
    { verb: "ring", part: "face", pivot: [24, 30], amp: 6, cycles: 2, tone: "none", sfx: "tram-bell" },
  ],
};
