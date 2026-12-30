// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "feather-duster", label: "Feather duster", group: "Home & furniture", story: "Tickles the shelf", color: "#8B5CF6", accent: "#C98A3A",
  body: "cloth", size: 0.3,
  glass: { front: ["fluff"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M23.85 23.87 L24.15 24.13 A2.8 2.8 40 0 1 24.5 28.07 L14.6 39.87 A2.8 2.8 40 0 1 10.65 40.22 L10.35 39.96 A2.8 2.8 40 0 1 10 36.01 L19.9 24.22 A2.8 2.8 40 0 1 23.85 23.87 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M23.85 23.87 L24.15 24.13 A2.8 2.8 40 0 1 24.5 28.07 L14.6 39.87 A2.8 2.8 40 0 1 10.65 40.22 L10.35 39.96 A2.8 2.8 40 0 1 10 36.01 L19.9 24.22 A2.8 2.8 40 0 1 23.85 23.87 Z" fill="#C98A3A"/>
    </g>
    <g data-part="fluff">
    <path class="sh" d="M16.22 16.16 A6 6 40 0 1 20.45 5.58 A6.4 6.4 40 0 1 32.76 4.54 A6.6 6.6 40 0 1 41.65 11.99 A6.4 6.4 40 0 1 42.76 24.3 A6 6 40 0 1 33.07 30.3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M16.22 16.16 A6 6 40 0 1 20.45 5.58 A6.4 6.4 40 0 1 32.76 4.54 A6.6 6.6 40 0 1 41.65 11.99 A6.4 6.4 40 0 1 42.76 24.3 A6 6 40 0 1 33.07 30.3 Z" fill="#8B5CF6"/>
    <path d="M29.17 10.06 L25.56 17.48 M36.83 16.49 L30.15 21.33" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M23.85 23.87 L24.15 24.13 A2.8 2.8 40 0 1 24.5 28.07 L14.6 39.87 A2.8 2.8 40 0 1 10.65 40.22 L10.35 39.96 A2.8 2.8 40 0 1 10 36.01 L19.9 24.22 A2.8 2.8 40 0 1 23.85 23.87 Z"/>
    <path d="M23.85 23.87 L24.15 24.13 A2.8 2.8 40 0 1 24.5 28.07 L14.6 39.87 A2.8 2.8 40 0 1 10.65 40.22 L10.35 39.96 A2.8 2.8 40 0 1 10 36.01 L19.9 24.22 A2.8 2.8 40 0 1 23.85 23.87 Z"/>
    </g>
    <g data-part="fluff">
    <path class="gap" d="M16.22 16.16 A6 6 40 0 1 20.45 5.58 A6.4 6.4 40 0 1 32.76 4.54 A6.6 6.6 40 0 1 41.65 11.99 A6.4 6.4 40 0 1 42.76 24.3 A6 6 40 0 1 33.07 30.3 Z"/>
    <path d="M16.22 16.16 A6 6 40 0 1 20.45 5.58 A6.4 6.4 40 0 1 32.76 4.54 A6.6 6.6 40 0 1 41.65 11.99 A6.4 6.4 40 0 1 42.76 24.3 A6 6 40 0 1 33.07 30.3 Z"/>
    <path class="ko" d="M29.08 10.02 Q27.91 9.45 27.34 10.62 L24.87 15.69 Q24.3 16.86 25.47 17.43 L25.65 17.52 Q26.82 18.09 27.39 16.92 L29.86 11.84 Q30.43 10.68 29.26 10.11 Z"/>
    <path class="ko" d="M36.77 16.41 Q36 15.35 34.95 16.12 L30.38 19.43 Q29.33 20.2 30.09 21.25 L30.22 21.42 Q30.98 22.47 32.03 21.71 L36.6 18.39 Q37.65 17.63 36.89 16.57 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M23.85 23.87 L24.15 24.13 A2.8 2.8 40 0 1 24.5 28.07 L14.6 39.87 A2.8 2.8 40 0 1 10.65 40.22 L10.35 39.96 A2.8 2.8 40 0 1 10 36.01 L19.9 24.22 A2.8 2.8 40 0 1 23.85 23.87 Z"/>
    </g>
    <g data-part="fluff">
    <path class="s" d="M16.22 16.16 A6 6 40 0 1 20.45 5.58 A6.4 6.4 40 0 1 32.76 4.54 A6.6 6.6 40 0 1 41.65 11.99 A6.4 6.4 40 0 1 42.76 24.3 A6 6 40 0 1 33.07 30.3 Z"/>
    <path d="M29.17 10.06 L25.56 17.48 M36.83 16.49 L30.15 21.33"/>
    </g>
    </g>`,
  pen: { 0: "M23.17 24.99 L11.33 39.09", 1: [74, 7] },
  parts: { all: null, handle: "all", fluff: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [12, 42], amp: 13, cycles: 3, tone: "none", sfx: "rustle" },
  ],
};
