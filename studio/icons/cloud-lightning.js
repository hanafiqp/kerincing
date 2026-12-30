// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-lightning", label: "Cloud lightning", group: "Weather", story: "Lightning strikes", color: "#6C7BA8", accent: "#FFBE1F",
  body: "water", size: 2,
  glass: { front: ["cloud"], back: ["drops"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#6C7BA8"/>
    </g>
    <g data-part="drops">
    <path class="sh" d="M26.76 27.79 Q27.12 26.4 26.18 27.49 L17.74 37.31 Q16.8 38.4 18.24 38.51 L22.88 38.85 Q23.28 38.88 23.17 39.27 L21.5 45.41 Q21.12 46.8 22.05 45.7 L30.75 35.42 Q31.68 34.32 30.24 34.21 L25.6 33.87 Q25.2 33.84 25.3 33.45 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M26.76 27.79 Q27.12 26.4 26.18 27.49 L17.74 37.31 Q16.8 38.4 18.24 38.51 L22.88 38.85 Q23.28 38.88 23.17 39.27 L21.5 45.41 Q21.12 46.8 22.05 45.7 L30.75 35.42 Q31.68 34.32 30.24 34.21 L25.6 33.87 Q25.2 33.84 25.3 33.45 Z" fill="#FFBE1F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path class="gap" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="drops">
    <path class="gap" d="M26.76 27.79 Q27.12 26.4 26.18 27.49 L17.74 37.31 Q16.8 38.4 18.24 38.51 L22.88 38.85 Q23.28 38.88 23.17 39.27 L21.5 45.41 Q21.12 46.8 22.05 45.7 L30.75 35.42 Q31.68 34.32 30.24 34.21 L25.6 33.87 Q25.2 33.84 25.3 33.45 Z"/>
    <path d="M26.76 27.79 Q27.12 26.4 26.18 27.49 L17.74 37.31 Q16.8 38.4 18.24 38.51 L22.88 38.85 Q23.28 38.88 23.17 39.27 L21.5 45.41 Q21.12 46.8 22.05 45.7 L30.75 35.42 Q31.68 34.32 30.24 34.21 L25.6 33.87 Q25.2 33.84 25.3 33.45 Z"/>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="drops">
    <path class="s ac" d="M26.76 27.79 Q27.12 26.4 26.18 27.49 L17.74 37.31 Q16.8 38.4 18.24 38.51 L22.88 38.85 Q23.28 38.88 23.17 39.27 L21.5 45.41 Q21.12 46.8 22.05 45.7 L30.75 35.42 Q31.68 34.32 30.24 34.21 L25.6 33.87 Q25.2 33.84 25.3 33.45 Z"/>
    </g>`,
  pen: { 0: [70.4, 7.4] },
  parts: { cloud: null, drops: null },
  motion: [
    { verb: "ring", part: "cloud", pivot: [24, 24], style: "rattle", amp: 2, cycles: 3, tone: "none", sfx: "thunder", delay: 140 },
    { verb: "pop", part: "drops", scale: 1.24, sfx: "none" },
  ],
};
