// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stopwatch-lap", label: "Stopwatch lap", group: "Sports", story: "Marks the lap", color: "#2FC274", accent: "#FF8A3D",
  body: "metal", size: 0.2,
  glass: { front: ["dial"], back: ["knob"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="knob">
    <path class="sh" d="M21.6 2.6 H26.4 A2 2 0 0 1 28.4 4.6 V7.6 A2 2 0 0 1 26.4 9.6 H21.6 A2 2 0 0 1 19.6 7.6 V4.6 A2 2 0 0 1 21.6 2.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M21.6 2.6 H26.4 A2 2 0 0 1 28.4 4.6 V7.6 A2 2 0 0 1 26.4 9.6 H21.6 A2 2 0 0 1 19.6 7.6 V4.6 A2 2 0 0 1 21.6 2.6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M41.13 9.89 L43.11 11.87 A1.6 1.6 45 0 1 43.11 14.13 L41.13 16.11 A1.6 1.6 45 0 1 38.87 16.11 L36.89 14.13 A1.6 1.6 45 0 1 36.89 11.87 L38.87 9.89 A1.6 1.6 45 0 1 41.13 9.89 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M41.13 9.89 L43.11 11.87 A1.6 1.6 45 0 1 43.11 14.13 L41.13 16.11 A1.6 1.6 45 0 1 38.87 16.11 L36.89 14.13 A1.6 1.6 45 0 1 36.89 11.87 L38.87 9.89 A1.6 1.6 45 0 1 41.13 9.89 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="dial">
    <path class="sh" d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z" fill="#2FC274"/>
    <path d="M17 27 L22.4 32 L31.4 22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="knob">
    <path class="gap" d="M21.6 2.6 H26.4 A2 2 0 0 1 28.4 4.6 V7.6 A2 2 0 0 1 26.4 9.6 H21.6 A2 2 0 0 1 19.6 7.6 V4.6 A2 2 0 0 1 21.6 2.6 Z"/>
    <path d="M21.6 2.6 H26.4 A2 2 0 0 1 28.4 4.6 V7.6 A2 2 0 0 1 26.4 9.6 H21.6 A2 2 0 0 1 19.6 7.6 V4.6 A2 2 0 0 1 21.6 2.6 Z"/>
    <path class="gap" d="M41.13 9.89 L43.11 11.87 A1.6 1.6 45 0 1 43.11 14.13 L41.13 16.11 A1.6 1.6 45 0 1 38.87 16.11 L36.89 14.13 A1.6 1.6 45 0 1 36.89 11.87 L38.87 9.89 A1.6 1.6 45 0 1 41.13 9.89 Z"/>
    <path d="M41.13 9.89 L43.11 11.87 A1.6 1.6 45 0 1 43.11 14.13 L41.13 16.11 A1.6 1.6 45 0 1 38.87 16.11 L36.89 14.13 A1.6 1.6 45 0 1 36.89 11.87 L38.87 9.89 A1.6 1.6 45 0 1 41.13 9.89 Z"/>
    </g>
    <g data-part="dial">
    <path class="gap" d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z"/>
    <path d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z"/>
    <path class="ko" d="M16.89 27.12 Q15.53 28.58 17 29.94 L21.95 34.53 Q22.54 35.07 23.08 34.48 L31.67 24.93 Q33.01 23.44 31.52 22.11 L31.28 21.89 Q29.79 20.56 28.46 22.04 L22.8 28.33 Q22.26 28.93 21.67 28.38 L19.94 26.77 Q18.47 25.42 17.11 26.88 Z"/>
    </g>`,
  line: `
    <g data-part="knob">
    <path class="s ac" d="M21.6 2.6 H26.4 A2 2 0 0 1 28.4 4.6 V7.6 A2 2 0 0 1 26.4 9.6 H21.6 A2 2 0 0 1 19.6 7.6 V4.6 A2 2 0 0 1 21.6 2.6 Z"/>
    <path class="s ac" d="M41.13 9.89 L43.11 11.87 A1.6 1.6 45 0 1 43.11 14.13 L41.13 16.11 A1.6 1.6 45 0 1 38.87 16.11 L36.89 14.13 A1.6 1.6 45 0 1 36.89 11.87 L38.87 9.89 A1.6 1.6 45 0 1 41.13 9.89 Z"/>
    </g>
    <g data-part="dial">
    <path class="s" d="M6.6 27 A17.4 17.4 0 1 0 41.4 27 A17.4 17.4 0 1 0 6.6 27 Z"/>
    <path d="M17 27 L22.4 32 L31.4 22"/>
    </g>`,
  pen: { 2: [50.6, 7.4] },
  parts: { knob: null, dial: null },
  motion: [
    { verb: "press", part: "knob", depth: 2, sfx: "click" },
    { verb: "ring", part: "dial", pivot: [24, 27], amp: 5, cycles: 2, tone: "none", sfx: "none" },
  ],
};
