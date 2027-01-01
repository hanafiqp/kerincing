// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "seed-packet", label: "Seed packet", group: "Plants", story: "Carrots by summer", color: "#FF8A3D", accent: "#2FC274",
  body: "paper", size: 0.4,
  glass: { front: ["packet"], back: [], top: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="packet">
    <path class="sh" d="M11 3 H37 A4 4 0 0 1 41 7 V41 A4 4 0 0 1 37 45 H11 A4 4 0 0 1 7 41 V7 A4 4 0 0 1 11 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11 3 H37 A4 4 0 0 1 41 7 V41 A4 4 0 0 1 37 45 H11 A4 4 0 0 1 7 41 V7 A4 4 0 0 1 11 3 Z" fill="#FF8A3D"/>
    <path d="M8.4 11 L39.6 11" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="leaf">
    <path class="sh" d="M22.2 25 A1.8 1.8 0 0 1 25.8 25 L25.8 38 A1.8 1.8 0 0 1 22.2 38 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22.2 25 A1.8 1.8 0 0 1 25.8 25 L25.8 38 A1.8 1.8 0 0 1 22.2 38 Z" fill="#2FC274"/>
    <path class="sh" d="M24 29 C17 29 13 25 13 18 C20 18 24 22 24 29 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 29 C17 29 13 25 13 18 C20 18 24 22 24 29 Z" fill="#2FC274"/>
    <path class="sh" d="M24 26 C24 20 28 16 35 16 C35 23 31 26.6 24 26.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 26 C24 20 28 16 35 16 C35 23 31 26.6 24 26.6 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="packet">
    <path class="gap" d="M11 3 H37 A4 4 0 0 1 41 7 V41 A4 4 0 0 1 37 45 H11 A4 4 0 0 1 7 41 V7 A4 4 0 0 1 11 3 Z"/>
    <path d="M11 3 H37 A4 4 0 0 1 41 7 V41 A4 4 0 0 1 37 45 H11 A4 4 0 0 1 7 41 V7 A4 4 0 0 1 11 3 Z"/>
    <path class="ko" d="M8.4 11.11 Q8.4 12.51 9.8 12.51 L38.2 12.51 Q39.6 12.51 39.6 11.11 L39.6 10.89 Q39.6 9.49 38.2 9.49 L9.8 9.49 Q8.4 9.49 8.4 10.89 Z"/>
    </g>
    <g data-part="leaf">
    <path class="gap" d="M22.2 25 A1.8 1.8 0 0 1 25.8 25 L25.8 38 A1.8 1.8 0 0 1 22.2 38 Z"/>
    <path d="M22.2 25 A1.8 1.8 0 0 1 25.8 25 L25.8 38 A1.8 1.8 0 0 1 22.2 38 Z"/>
    <path class="gap" d="M24 29 C17 29 13 25 13 18 C20 18 24 22 24 29 Z"/>
    <path d="M24 29 C17 29 13 25 13 18 C20 18 24 22 24 29 Z"/>
    <path class="gap" d="M24 26 C24 20 28 16 35 16 C35 23 31 26.6 24 26.6 Z"/>
    <path d="M24 26 C24 20 28 16 35 16 C35 23 31 26.6 24 26.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="packet">
    <path class="s" d="M11 3 H37 A4 4 0 0 1 41 7 V41 A4 4 0 0 1 37 45 H11 A4 4 0 0 1 7 41 V7 A4 4 0 0 1 11 3 Z"/>
    <path d="M8.4 11 L39.6 11"/>
    </g>
    <g data-part="leaf">
    <path class="s ac" d="M22.2 25 A1.8 1.8 0 0 1 25.8 25 L25.8 38 A1.8 1.8 0 0 1 22.2 38 Z"/>
    <path class="s ac" d="M24 29 C17 29 13 25 13 18 C20 18 24 22 24 29 Z"/>
    <path class="s ac" d="M24 26 C24 20 28 16 35 16 C35 23 31 26.6 24 26.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [44, 7.4], 2: "M24 24.7 L24 38.3", 3: "M23.67 27.25 L18.5 23.5 L14.75 18.33", 4: "M25.78 26.3 L29.34 21.49 L34.66 17.79" },
  parts: { all: null, packet: "all", leaf: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "rattle" },
  ],
};
