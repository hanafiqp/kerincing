// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-moon-rain", label: "Cloud moon rain", group: "Weather", story: "Night rain", color: "#6C7BFF", accent: "#FFD35C",
  body: "water", size: 1.2,
  glass: { front: ["cloud", "drops"], back: ["moon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="moon">
    <path class="sh" d="M15.15 5.05 A10 10 0 1 0 25.8 17 A8 8 0 0 1 15.15 5.05 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M15.15 5.05 A10 10 0 1 0 25.8 17 A8 8 0 0 1 15.15 5.05 Z" fill="#FFD35C"/>
    </g>
    <g data-part="cloud">
    <path class="sh" d="M14.26 35 A7.84 7.84 0 0 1 13.88 19.33 A9.8 9.8 0 0 1 32.78 16.1 A9.8 9.8 0 1 1 36.41 35 Z" fill="#5460c9" transform="translate(0 1.6)"/>
    <path d="M14.26 35 A7.84 7.84 0 0 1 13.88 19.33 A9.8 9.8 0 0 1 32.78 16.1 A9.8 9.8 0 1 1 36.41 35 Z" fill="#6C7BFF"/>
    </g>
    <g data-part="drops">
    <path class="sh" d="M17.49 37.58 A1.9 1.9 0 0 1 20.91 39.22 L18.51 44.22 A1.9 1.9 0 0 1 15.09 42.58 Z" fill="#5460c9" transform="translate(0 1.6)"/>
    <path d="M17.49 37.58 A1.9 1.9 0 0 1 20.91 39.22 L18.51 44.22 A1.9 1.9 0 0 1 15.09 42.58 Z" fill="#6C7BFF"/>
    <path class="sh" d="M26.49 39.18 A1.9 1.9 0 0 1 29.91 40.82 L27.51 45.82 A1.9 1.9 0 0 1 24.09 44.18 Z" fill="#5460c9" transform="translate(0 1.6)"/>
    <path d="M26.49 39.18 A1.9 1.9 0 0 1 29.91 40.82 L27.51 45.82 A1.9 1.9 0 0 1 24.09 44.18 Z" fill="#6C7BFF"/>
    <path class="sh" d="M35.49 37.58 A1.9 1.9 0 0 1 38.91 39.22 L36.51 44.22 A1.9 1.9 0 0 1 33.09 42.58 Z" fill="#5460c9" transform="translate(0 1.6)"/>
    <path d="M35.49 37.58 A1.9 1.9 0 0 1 38.91 39.22 L36.51 44.22 A1.9 1.9 0 0 1 33.09 42.58 Z" fill="#6C7BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="moon">
    <path class="gap" d="M15.15 5.05 A10 10 0 1 0 25.8 17 A8 8 0 0 1 15.15 5.05 Z"/>
    <path d="M15.15 5.05 A10 10 0 1 0 25.8 17 A8 8 0 0 1 15.15 5.05 Z"/>
    </g>
    <g data-part="cloud">
    <path class="gap" d="M14.26 35 A7.84 7.84 0 0 1 13.88 19.33 A9.8 9.8 0 0 1 32.78 16.1 A9.8 9.8 0 1 1 36.41 35 Z"/>
    <path d="M14.26 35 A7.84 7.84 0 0 1 13.88 19.33 A9.8 9.8 0 0 1 32.78 16.1 A9.8 9.8 0 1 1 36.41 35 Z"/>
    </g>
    <g data-part="drops">
    <path class="gap" d="M17.49 37.58 A1.9 1.9 0 0 1 20.91 39.22 L18.51 44.22 A1.9 1.9 0 0 1 15.09 42.58 Z"/>
    <path d="M17.49 37.58 A1.9 1.9 0 0 1 20.91 39.22 L18.51 44.22 A1.9 1.9 0 0 1 15.09 42.58 Z"/>
    <path class="gap" d="M26.49 39.18 A1.9 1.9 0 0 1 29.91 40.82 L27.51 45.82 A1.9 1.9 0 0 1 24.09 44.18 Z"/>
    <path d="M26.49 39.18 A1.9 1.9 0 0 1 29.91 40.82 L27.51 45.82 A1.9 1.9 0 0 1 24.09 44.18 Z"/>
    <path class="gap" d="M35.49 37.58 A1.9 1.9 0 0 1 38.91 39.22 L36.51 44.22 A1.9 1.9 0 0 1 33.09 42.58 Z"/>
    <path d="M35.49 37.58 A1.9 1.9 0 0 1 38.91 39.22 L36.51 44.22 A1.9 1.9 0 0 1 33.09 42.58 Z"/>
    </g>`,
  line: `
    <g data-part="moon">
    <path class="s ac" d="M15.15 5.05 A10 10 0 1 0 25.8 17 A8 8 0 0 1 15.15 5.05 Z"/>
    </g>
    <g data-part="cloud">
    <path class="s" d="M14.26 35 A7.84 7.84 0 0 1 13.88 19.33 A9.8 9.8 0 0 1 32.78 16.1 A9.8 9.8 0 1 1 36.41 35 Z"/>
    </g>
    <g data-part="drops">
    <path class="s" d="M17.49 37.58 A1.9 1.9 0 0 1 20.91 39.22 L18.51 44.22 A1.9 1.9 0 0 1 15.09 42.58 Z"/>
    <path class="s" d="M26.49 39.18 A1.9 1.9 0 0 1 29.91 40.82 L27.51 45.82 A1.9 1.9 0 0 1 24.09 44.18 Z"/>
    <path class="s" d="M35.49 37.58 A1.9 1.9 0 0 1 38.91 39.22 L36.51 44.22 A1.9 1.9 0 0 1 33.09 42.58 Z"/>
    </g>`,
  pen: { 1: [54.8, 7.4], 2: "M19.37 38.04 L16.63 43.76", 3: "M28.37 39.64 L25.63 45.36", 4: "M37.37 38.04 L34.63 43.76" },
  parts: { moon: null, cloud: null, drops: null },
  motion: [
    { verb: "ring", part: "moon", pivot: [16, 15], amp: 10, cycles: 2, tone: "none", sfx: "none" },
    { verb: "slide", part: "drops", by: [-0.8, 3.4], hold: 60, sfx: "rain" },
  ],
};
