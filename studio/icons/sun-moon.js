// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sun-moon", label: "Sun moon", group: "Weather", story: "Day turns into night", color: "#6C7BFF", accent: "#FFBE1F",
  body: "ui", size: 0.9,
  glass: { front: ["moon"], back: ["sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sun">
    <path class="sh" d="M22 8.6 A15.4 15.4 0 0 0 22 39.4 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M22 8.6 A15.4 15.4 0 0 0 22 39.4 Z" fill="#FFBE1F"/>
    <path class="sh" d="M13.62 41.17 A2 2 0 0 1 17.38 42.54 L16.56 44.79 A2 2 0 0 1 12.8 43.43 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M13.62 41.17 A2 2 0 0 1 17.38 42.54 L16.56 44.79 A2 2 0 0 1 12.8 43.43 Z" fill="#FFBE1F"/>
    <path class="sh" d="M5.29 33.26 A2 2 0 0 1 7.58 36.54 L5.62 37.91 A2 2 0 0 1 3.32 34.64 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M5.29 33.26 A2 2 0 0 1 7.58 36.54 L5.62 37.91 A2 2 0 0 1 3.32 34.64 Z" fill="#FFBE1F"/>
    <path class="sh" d="M3 22 A2 2 0 0 1 3 26 L.6 26 A2 2 0 0 1 .6 22 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M3 22 A2 2 0 0 1 3 26 L.6 26 A2 2 0 0 1 .6 22 Z" fill="#FFBE1F"/>
    <path class="sh" d="M7.58 11.46 A2 2 0 0 1 5.29 14.74 L3.32 13.36 A2 2 0 0 1 5.62 10.09 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M7.58 11.46 A2 2 0 0 1 5.29 14.74 L3.32 13.36 A2 2 0 0 1 5.62 10.09 Z" fill="#FFBE1F"/>
    <path class="sh" d="M17.38 5.46 A2 2 0 0 1 13.62 6.83 L12.8 4.57 A2 2 0 0 1 16.56 3.21 Z" fill="#c19223" transform="translate(0 1.6)"/>
    <path d="M17.38 5.46 A2 2 0 0 1 13.62 6.83 L12.8 4.57 A2 2 0 0 1 16.56 3.21 Z" fill="#FFBE1F"/>
    </g>
    <g data-part="moon">
    <path class="sh" d="M26 4 A20 20 0 0 1 26 44 A24 24 0 0 0 26 4 Z" fill="#5460c9" transform="translate(0 1.6)"/>
    <path d="M26 4 A20 20 0 0 1 26 44 A24 24 0 0 0 26 4 Z" fill="#6C7BFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sun">
    <path class="gap" d="M22 8.6 A15.4 15.4 0 0 0 22 39.4 Z"/>
    <path d="M22 8.6 A15.4 15.4 0 0 0 22 39.4 Z"/>
    <path class="gap" d="M13.62 41.17 A2 2 0 0 1 17.38 42.54 L16.56 44.79 A2 2 0 0 1 12.8 43.43 Z"/>
    <path d="M13.62 41.17 A2 2 0 0 1 17.38 42.54 L16.56 44.79 A2 2 0 0 1 12.8 43.43 Z"/>
    <path class="gap" d="M5.29 33.26 A2 2 0 0 1 7.58 36.54 L5.62 37.91 A2 2 0 0 1 3.32 34.64 Z"/>
    <path d="M5.29 33.26 A2 2 0 0 1 7.58 36.54 L5.62 37.91 A2 2 0 0 1 3.32 34.64 Z"/>
    <path class="gap" d="M3 22 A2 2 0 0 1 3 26 L.6 26 A2 2 0 0 1 .6 22 Z"/>
    <path d="M3 22 A2 2 0 0 1 3 26 L.6 26 A2 2 0 0 1 .6 22 Z"/>
    <path class="gap" d="M7.58 11.46 A2 2 0 0 1 5.29 14.74 L3.32 13.36 A2 2 0 0 1 5.62 10.09 Z"/>
    <path d="M7.58 11.46 A2 2 0 0 1 5.29 14.74 L3.32 13.36 A2 2 0 0 1 5.62 10.09 Z"/>
    <path class="gap" d="M17.38 5.46 A2 2 0 0 1 13.62 6.83 L12.8 4.57 A2 2 0 0 1 16.56 3.21 Z"/>
    <path d="M17.38 5.46 A2 2 0 0 1 13.62 6.83 L12.8 4.57 A2 2 0 0 1 16.56 3.21 Z"/>
    </g>
    <g data-part="moon">
    <path class="gap" d="M26 4 A20 20 0 0 1 26 44 A24 24 0 0 0 26 4 Z"/>
    <path d="M26 4 A20 20 0 0 1 26 44 A24 24 0 0 0 26 4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sun">
    <path class="s ac" d="M22 8.6 A15.4 15.4 0 0 0 22 39.4 Z"/>
    <path class="s ac" d="M13.62 41.17 A2 2 0 0 1 17.38 42.54 L16.56 44.79 A2 2 0 0 1 12.8 43.43 Z"/>
    <path class="s ac" d="M5.29 33.26 A2 2 0 0 1 7.58 36.54 L5.62 37.91 A2 2 0 0 1 3.32 34.64 Z"/>
    <path class="s ac" d="M3 22 A2 2 0 0 1 3 26 L.6 26 A2 2 0 0 1 .6 22 Z"/>
    <path class="s ac" d="M7.58 11.46 A2 2 0 0 1 5.29 14.74 L3.32 13.36 A2 2 0 0 1 5.62 10.09 Z"/>
    <path class="s ac" d="M17.38 5.46 A2 2 0 0 1 13.62 6.83 L12.8 4.57 A2 2 0 0 1 16.56 3.21 Z"/>
    </g>
    <g data-part="moon">
    <path class="s" d="M26 4 A20 20 0 0 1 26 44 A24 24 0 0 0 26 4 Z"/>
    </g>
    </g>`,
  pen: { 0: [71, 6.2], 1: "M15.67 41.38 L14.51 44.58", 2: "M6.85 34.61 L4.06 36.56", 3: "M3.5 24 L.1 24", 4: "M6.85 13.39 L4.06 11.44", 5: "M15.67 6.62 L14.51 3.42", 6: [17, 7.4] },
  parts: { all: null, sun: "all", moon: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 900, sfx: "whistle" },
  ],
};
