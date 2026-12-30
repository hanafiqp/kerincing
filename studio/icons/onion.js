// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "onion", label: "Onion", group: "Fruits & vegetables", story: "Peels a layer", color: "#8B5CF6", accent: "#2FC274",
  body: "food", size: 0.3,
  glass: { front: ["bulb"], back: ["tip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tip">
    <path class="sh" d="M24 13 C22 9 17.6 7 15.6 3.4 C20 3.6 23 5 24 8 C25 5 28 3.6 32.4 3.4 C30.4 7 26 9 24 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 13 C22 9 17.6 7 15.6 3.4 C20 3.6 23 5 24 8 C25 5 28 3.6 32.4 3.4 C30.4 7 26 9 24 13 Z" fill="#2FC274"/>
    </g>
    <g data-part="bulb">
    <path class="sh" d="M24 11 C28 16 42 18.4 42 29.4 C42 38 34.4 43.4 24 43.4 C13.6 43.4 6 38 6 29.4 C6 18.4 20 16 24 11 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 11 C28 16 42 18.4 42 29.4 C42 38 34.4 43.4 24 43.4 C13.6 43.4 6 38 6 29.4 C6 18.4 20 16 24 11 Z" fill="#8B5CF6"/>
    <path d="M24 18 L24 38 M19 20 L14.4 28.6 L16.6 36.4 M29 20 L33.6 28.6 L31.4 36.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tip">
    <path class="gap" d="M24 13 C22 9 17.6 7 15.6 3.4 C20 3.6 23 5 24 8 C25 5 28 3.6 32.4 3.4 C30.4 7 26 9 24 13 Z"/>
    <path d="M24 13 C22 9 17.6 7 15.6 3.4 C20 3.6 23 5 24 8 C25 5 28 3.6 32.4 3.4 C30.4 7 26 9 24 13 Z"/>
    </g>
    <g data-part="bulb">
    <path class="gap" d="M24 11 C28 16 42 18.4 42 29.4 C42 38 34.4 43.4 24 43.4 C13.6 43.4 6 38 6 29.4 C6 18.4 20 16 24 11 Z"/>
    <path d="M24 11 C28 16 42 18.4 42 29.4 C42 38 34.4 43.4 24 43.4 C13.6 43.4 6 38 6 29.4 C6 18.4 20 16 24 11 Z"/>
    <path class="ko" d="M23.9 18 Q22.6 18 22.6 19.3 L22.6 36.7 Q22.6 38 23.9 38 L24.1 38 Q25.4 38 25.4 36.7 L25.4 19.3 Q25.4 18 24.1 18 Z"/>
    <path class="ko" d="M18.91 19.95 Q17.76 19.34 17.15 20.48 L13.27 27.73 Q12.9 28.44 13.11 29.21 L14.9 35.53 Q15.25 36.78 16.5 36.43 L16.7 36.37 Q17.95 36.02 17.6 34.77 L16.12 29.53 Q15.9 28.76 16.28 28.06 L19.62 21.81 Q20.24 20.66 19.09 20.05 Z"/>
    <path class="ko" d="M28.91 20.05 Q27.76 20.66 28.38 21.81 L31.72 28.06 Q32.1 28.76 31.88 29.53 L30.4 34.77 Q30.05 36.02 31.3 36.37 L31.5 36.43 Q32.75 36.78 33.1 35.53 L34.89 29.21 Q35.1 28.44 34.73 27.73 L30.85 20.48 Q30.24 19.34 29.09 19.95 Z"/>
    </g>`,
  line: `
    <g data-part="tip">
    <path class="s ac" d="M24 13 C22 9 17.6 7 15.6 3.4 C20 3.6 23 5 24 8 C25 5 28 3.6 32.4 3.4 C30.4 7 26 9 24 13 Z"/>
    </g>
    <g data-part="bulb">
    <path class="s" d="M24 11 C28 16 42 18.4 42 29.4 C42 38 34.4 43.4 24 43.4 C13.6 43.4 6 38 6 29.4 C6 18.4 20 16 24 11 Z"/>
    <path d="M24 18 L24 38 M19 20 L14.4 28.6 L16.6 36.4 M29 20 L33.6 28.6 L31.4 36.4"/>
    </g>`,
  pen: { 0: "M17.21 3.53 L24 9.49 L30.79 3.53", 1: [11.6, 7.3] },
  parts: { tip: null, bulb: null },
  motion: [
    { verb: "pop", part: "bulb", scale: 1.08, sfx: "rustle" },
  ],
};
