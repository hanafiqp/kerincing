// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "broom-user", label: "Broom user", group: "Laundry & cleaning actions", story: "Broom sweeps, face nods", color: "#F59F00", accent: "#20C997",
  body: "wood", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="dustL" opacity="0" fill="#C9C2B6">
    <path d="M2.9 42 A2 2 0 0 1 3.7 38.8 A2.7 2.7 0 0 1 8.9 38.6 A2 2 0 0 1 10.1 42 Z"/>
    </g>
    <g data-part="dustR" opacity="0" fill="#C9C2B6">
    <path d="M37.9 42 A2 2 0 0 1 38.7 38.8 A2.7 2.7 0 0 1 43.9 38.6 A2 2 0 0 1 45.1 42 Z"/>
    </g>
    <g data-part="broom">
    <path d="M24 4 A1.6 1.6 0 0 1 25.6 5.6 V24 H22.4 V5.6 A1.6 1.6 0 0 1 24 4 Z" fill="#E8504F"/>
    <path class="sh" d="M18 28 H30 L37.6 39.4 A2.8 2.8 0 0 1 35.3 43.5 H12.7 A2.8 2.8 0 0 1 10.4 39.4 Z" fill="#C47A00" transform="translate(0 1.4)"/>
    <path d="M18 28 H30 L37.6 39.4 A2.8 2.8 0 0 1 35.3 43.5 H12.7 A2.8 2.8 0 0 1 10.4 39.4 Z" fill="#F59F00"/>
    <path class="dt" d="M20 31 L17 41 M24 31 V41 M28 31 L31 41" fill="none" stroke="#C47A00" stroke-width="1.6" stroke-linecap="round"/>
    <path class="sh" d="M19 23 H29 A2.5 2.5 0 0 1 31.5 25.5 V26.5 A2.5 2.5 0 0 1 29 29 H19 A2.5 2.5 0 0 1 16.5 26.5 V25.5 A2.5 2.5 0 0 1 19 23 Z" fill="#B8363A" transform="translate(0 1.2)"/>
    <path d="M19 23 H29 A2.5 2.5 0 0 1 31.5 25.5 V26.5 A2.5 2.5 0 0 1 29 29 H19 A2.5 2.5 0 0 1 16.5 26.5 V25.5 A2.5 2.5 0 0 1 19 23 Z" fill="#E8504F"/>
    <rect class="hl" x="19" y="24.2" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="dustL" opacity="0">
    <path d="M2.9 42 A2 2 0 0 1 3.7 38.8 A2.7 2.7 0 0 1 8.9 38.6 A2 2 0 0 1 10.1 42 Z"/>
    </g>
    <g data-part="dustR" opacity="0">
    <path d="M37.9 42 A2 2 0 0 1 38.7 38.8 A2.7 2.7 0 0 1 43.9 38.6 A2 2 0 0 1 45.1 42 Z"/>
    </g>
    <g data-part="broom">
    <path d="M24 4 A1.6 1.6 0 0 1 25.6 5.6 V24 H22.4 V5.6 A1.6 1.6 0 0 1 24 4 Z"/>
    <path d="M18 28 H30 L37.6 39.4 A2.8 2.8 0 0 1 35.3 43.5 H12.7 A2.8 2.8 0 0 1 10.4 39.4 Z"/>
    <path class="ko dt" d="M20.6 31 L17.6 41 L16.4 40.6 L19.4 30.6 Z M23.4 31 H24.6 V41 H23.4 Z M27.4 31 L30.4 41 L31.6 40.6 L28.6 30.6 Z"/>
    <path class="gap" d="M19 23 H29 A2.5 2.5 0 0 1 31.5 25.5 V26.5 A2.5 2.5 0 0 1 29 29 H19 A2.5 2.5 0 0 1 16.5 26.5 V25.5 A2.5 2.5 0 0 1 19 23 Z"/>
    <path d="M19 23 H29 A2.5 2.5 0 0 1 31.5 25.5 V26.5 A2.5 2.5 0 0 1 29 29 H19 A2.5 2.5 0 0 1 16.5 26.5 V25.5 A2.5 2.5 0 0 1 19 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="dustL" opacity="0">
    <path class="s lt" d="M2.9 42 A2 2 0 0 1 3.7 38.8 A2.7 2.7 0 0 1 8.9 38.6 A2 2 0 0 1 10.1 42 Z"/>
    </g>
    <g data-part="dustR" opacity="0">
    <path class="s lt" d="M37.9 42 A2 2 0 0 1 38.7 38.8 A2.7 2.7 0 0 1 43.9 38.6 A2 2 0 0 1 45.1 42 Z"/>
    </g>
    <g data-part="broom">
    <path d="M24 5 V23"/>
    <path class="s" d="M18 28 H30 L37.6 39.4 A2.8 2.8 0 0 1 35.3 43.5 H12.7 A2.8 2.8 0 0 1 10.4 39.4 Z"/>
    <path class="s" d="M19 23 H29 A2.5 2.5 0 0 1 31.5 25.5 V26.5 A2.5 2.5 0 0 1 29 29 H19 A2.5 2.5 0 0 1 16.5 26.5 V25.5 A2.5 2.5 0 0 1 19 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 3: [61.4, 6.2], 4: "M30.2 26 L17.8 26" },
  parts: { base: null, dustL: "base", dustR: "base", broom: "base", mark: null, face: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "swoosh", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
