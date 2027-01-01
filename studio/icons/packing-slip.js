// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "packing-slip", label: "Packing slip", group: "Business papers", story: "Everything is in the box", color: "#C98A3A", accent: "#FF8A3D",
  body: "paper", size: 0.5,
  glass: { front: ["parcel"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#C98A3A"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="parcel">
    <path class="sh" d="M23.6 24 H41.4 A3.6 3.6 0 0 1 45 27.6 V41 A3.6 3.6 0 0 1 41.4 44.6 H23.6 A3.6 3.6 0 0 1 20 41 V27.6 A3.6 3.6 0 0 1 23.6 24 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M23.6 24 H41.4 A3.6 3.6 0 0 1 45 27.6 V41 A3.6 3.6 0 0 1 41.4 44.6 H23.6 A3.6 3.6 0 0 1 20 41 V27.6 A3.6 3.6 0 0 1 23.6 24 Z" fill="#FF8A3D"/>
    <path d="M32.5 25 L32.5 31.6 M26 38.6 L32 38.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    </g>
    <g data-part="parcel">
    <path class="gap" d="M23.6 24 H41.4 A3.6 3.6 0 0 1 45 27.6 V41 A3.6 3.6 0 0 1 41.4 44.6 H23.6 A3.6 3.6 0 0 1 20 41 V27.6 A3.6 3.6 0 0 1 23.6 24 Z"/>
    <path d="M23.6 24 H41.4 A3.6 3.6 0 0 1 45 27.6 V41 A3.6 3.6 0 0 1 41.4 44.6 H23.6 A3.6 3.6 0 0 1 20 41 V27.6 A3.6 3.6 0 0 1 23.6 24 Z"/>
    <path class="ko" d="M32.38 25 Q30.88 25 30.88 26.5 L30.88 30.1 Q30.88 31.6 32.38 31.6 L32.62 31.6 Q34.12 31.6 34.12 30.1 L34.12 26.5 Q34.12 25 32.62 25 Z"/>
    <path class="ko" d="M26 38.72 Q26 40.22 27.5 40.22 L30.5 40.22 Q32 40.22 32 38.72 L32 38.48 Q32 36.98 30.5 36.98 L27.5 36.98 Q26 36.98 26 38.48 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6"/>
    </g>
    <g data-part="parcel">
    <path class="s ac" d="M23.6 24 H41.4 A3.6 3.6 0 0 1 45 27.6 V41 A3.6 3.6 0 0 1 41.4 44.6 H23.6 A3.6 3.6 0 0 1 20 41 V27.6 A3.6 3.6 0 0 1 23.6 24 Z"/>
    <path d="M32.5 25 L32.5 31.6 M26 38.6 L32 38.6"/>
    </g>`,
  pen: { 0: [29.6, 7.4], 2: [24.8, 6.3] },
  parts: { page: null, parcel: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "parcel", scale: 1.14, sfx: "latch", delay: 130 },
  ],
};
