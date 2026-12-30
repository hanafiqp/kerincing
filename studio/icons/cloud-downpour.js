// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-downpour", label: "Cloud downpour", group: "Weather", story: "It pours", color: "#6C7BA8", accent: "#2F7BFF",
  body: "water", size: 1.6,
  glass: { front: ["cloud"], back: ["drops"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z" fill="#6C7BA8"/>
    </g>
    <g data-part="drops">
    <path class="sh" d="M12.57 32.18 A1.9 1.9 0 0 1 15.99 33.82 L12.63 40.82 A1.9 1.9 0 0 1 9.21 39.18 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M12.57 32.18 A1.9 1.9 0 0 1 15.99 33.82 L12.63 40.82 A1.9 1.9 0 0 1 9.21 39.18 Z" fill="#2F7BFF"/>
    <path class="sh" d="M20.37 35.18 A1.9 1.9 0 0 1 23.79 36.82 L20.43 43.82 A1.9 1.9 0 0 1 17.01 42.18 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M20.37 35.18 A1.9 1.9 0 0 1 23.79 36.82 L20.43 43.82 A1.9 1.9 0 0 1 17.01 42.18 Z" fill="#2F7BFF"/>
    <path class="sh" d="M28.37 32.18 A1.9 1.9 0 0 1 31.79 33.82 L28.43 40.82 A1.9 1.9 0 0 1 25.01 39.18 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M28.37 32.18 A1.9 1.9 0 0 1 31.79 33.82 L28.43 40.82 A1.9 1.9 0 0 1 25.01 39.18 Z" fill="#2F7BFF"/>
    <path class="sh" d="M36.17 35.18 A1.9 1.9 0 0 1 39.59 36.82 L36.23 43.82 A1.9 1.9 0 0 1 32.81 42.18 Z" fill="#2760c9" transform="translate(0 1.6)"/>
    <path d="M36.17 35.18 A1.9 1.9 0 0 1 39.59 36.82 L36.23 43.82 A1.9 1.9 0 0 1 32.81 42.18 Z" fill="#2F7BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path class="gap" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    <path d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="drops">
    <path class="gap" d="M12.57 32.18 A1.9 1.9 0 0 1 15.99 33.82 L12.63 40.82 A1.9 1.9 0 0 1 9.21 39.18 Z"/>
    <path d="M12.57 32.18 A1.9 1.9 0 0 1 15.99 33.82 L12.63 40.82 A1.9 1.9 0 0 1 9.21 39.18 Z"/>
    <path class="gap" d="M20.37 35.18 A1.9 1.9 0 0 1 23.79 36.82 L20.43 43.82 A1.9 1.9 0 0 1 17.01 42.18 Z"/>
    <path d="M20.37 35.18 A1.9 1.9 0 0 1 23.79 36.82 L20.43 43.82 A1.9 1.9 0 0 1 17.01 42.18 Z"/>
    <path class="gap" d="M28.37 32.18 A1.9 1.9 0 0 1 31.79 33.82 L28.43 40.82 A1.9 1.9 0 0 1 25.01 39.18 Z"/>
    <path d="M28.37 32.18 A1.9 1.9 0 0 1 31.79 33.82 L28.43 40.82 A1.9 1.9 0 0 1 25.01 39.18 Z"/>
    <path class="gap" d="M36.17 35.18 A1.9 1.9 0 0 1 39.59 36.82 L36.23 43.82 A1.9 1.9 0 0 1 32.81 42.18 Z"/>
    <path d="M36.17 35.18 A1.9 1.9 0 0 1 39.59 36.82 L36.23 43.82 A1.9 1.9 0 0 1 32.81 42.18 Z"/>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M7.88 30 A9.92 9.92 0 0 1 7.39 10.17 A12.4 12.4 0 0 1 31.31 6.08 A12.4 12.4 0 1 1 35.9 30 Z"/>
    </g>
    <g data-part="drops">
    <path class="s ac" d="M12.57 32.18 A1.9 1.9 0 0 1 15.99 33.82 L12.63 40.82 A1.9 1.9 0 0 1 9.21 39.18 Z"/>
    <path class="s ac" d="M20.37 35.18 A1.9 1.9 0 0 1 23.79 36.82 L20.43 43.82 A1.9 1.9 0 0 1 17.01 42.18 Z"/>
    <path class="s ac" d="M28.37 32.18 A1.9 1.9 0 0 1 31.79 33.82 L28.43 40.82 A1.9 1.9 0 0 1 25.01 39.18 Z"/>
    <path class="s ac" d="M36.17 35.18 A1.9 1.9 0 0 1 39.59 36.82 L36.23 43.82 A1.9 1.9 0 0 1 32.81 42.18 Z"/>
    </g>`,
  pen: { 0: [70.4, 7.4], 1: "M14.45 32.64 L10.75 40.36", 2: "M22.25 35.64 L18.55 43.36", 3: "M30.25 32.64 L26.55 40.36", 4: "M38.05 35.64 L34.35 43.36" },
  parts: { cloud: null, drops: null },
  motion: [
    { verb: "ring", part: "cloud", pivot: [24, 24], style: "rattle", amp: 2.4, cycles: 3, tone: "none", sfx: "rain" },
    { verb: "slide", part: "drops", by: [-0.8, 3.4], hold: 60, sfx: "none" },
  ],
};
