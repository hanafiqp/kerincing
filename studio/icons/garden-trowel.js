// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "garden-trowel", label: "Garden trowel", group: "Tools", story: "Digs a small hole", color: "#2FC274", accent: "#FF8A3D",
  body: "metal", size: 0.4,
  glass: { front: ["blade"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M36.7 6.77 L37.65 7.51 A4.4 4.4 38 0 1 38.41 13.68 L32.74 20.93 A4.4 4.4 38 0 1 26.57 21.69 L25.62 20.95 A4.4 4.4 38 0 1 24.86 14.78 L30.53 7.53 A4.4 4.4 38 0 1 36.7 6.77 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M36.7 6.77 L37.65 7.51 A4.4 4.4 38 0 1 38.41 13.68 L32.74 20.93 A4.4 4.4 38 0 1 26.57 21.69 L25.62 20.95 A4.4 4.4 38 0 1 24.86 14.78 L30.53 7.53 A4.4 4.4 38 0 1 36.7 6.77 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="blade">
    <path class="sh" d="M24.89 19.62 L28.04 22.08 L25.58 25.23 L31.09 29.54 C28.22 37.45 19.67 40.92 10.7 41.02 C8.63 32.3 9.93 23.16 16.91 18.46 L22.42 22.77 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24.89 19.62 L28.04 22.08 L25.58 25.23 L31.09 29.54 C28.22 37.45 19.67 40.92 10.7 41.02 C8.63 32.3 9.93 23.16 16.91 18.46 L22.42 22.77 Z" fill="#2FC274"/>
    <path d="M21.54 27.15 L16 34.24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M36.7 6.77 L37.65 7.51 A4.4 4.4 38 0 1 38.41 13.68 L32.74 20.93 A4.4 4.4 38 0 1 26.57 21.69 L25.62 20.95 A4.4 4.4 38 0 1 24.86 14.78 L30.53 7.53 A4.4 4.4 38 0 1 36.7 6.77 Z"/>
    <path d="M36.7 6.77 L37.65 7.51 A4.4 4.4 38 0 1 38.41 13.68 L32.74 20.93 A4.4 4.4 38 0 1 26.57 21.69 L25.62 20.95 A4.4 4.4 38 0 1 24.86 14.78 L30.53 7.53 A4.4 4.4 38 0 1 36.7 6.77 Z"/>
    </g>
    <g data-part="blade">
    <path class="gap" d="M24.89 19.62 L28.04 22.08 L25.58 25.23 L31.09 29.54 C28.22 37.45 19.67 40.92 10.7 41.02 C8.63 32.3 9.93 23.16 16.91 18.46 L22.42 22.77 Z"/>
    <path d="M24.89 19.62 L28.04 22.08 L25.58 25.23 L31.09 29.54 C28.22 37.45 19.67 40.92 10.7 41.02 C8.63 32.3 9.93 23.16 16.91 18.46 L22.42 22.77 Z"/>
    <path class="ko" d="M21.46 27.09 Q20.43 26.29 19.63 27.31 L15.69 32.36 Q14.89 33.38 15.91 34.18 L16.08 34.31 Q17.1 35.11 17.9 34.08 L21.84 29.04 Q22.64 28.02 21.62 27.22 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M36.7 6.77 L37.65 7.51 A4.4 4.4 38 0 1 38.41 13.68 L32.74 20.93 A4.4 4.4 38 0 1 26.57 21.69 L25.62 20.95 A4.4 4.4 38 0 1 24.86 14.78 L30.53 7.53 A4.4 4.4 38 0 1 36.7 6.77 Z"/>
    </g>
    <g data-part="blade">
    <path class="s" d="M24.89 19.62 L28.04 22.08 L25.58 25.23 L31.09 29.54 C28.22 37.45 19.67 40.92 10.7 41.02 C8.63 32.3 9.93 23.16 16.91 18.46 L22.42 22.77 Z"/>
    <path d="M21.54 27.15 L16 34.24"/>
    </g>
    </g>`,
  pen: { 0: [5.6, 6.2], 1: [17, 6.2] },
  parts: { all: null, handle: "all", blade: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-2.6, 3.2], hold: 50, sfx: "crunch" },
  ],
};
