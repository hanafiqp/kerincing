// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "construction-crane", label: "Construction crane", group: "More buildings", story: "Swings a load over", color: "#FFBE2E", accent: "#FF8A3D",
  body: "metal", size: 8,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M15.4 11 H19.6 A1.4 1.4 0 0 1 21 12.4 V43 A1.4 1.4 0 0 1 19.6 44.4 H15.4 A1.4 1.4 0 0 1 14 43 V12.4 A1.4 1.4 0 0 1 15.4 11 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M15.4 11 H19.6 A1.4 1.4 0 0 1 21 12.4 V43 A1.4 1.4 0 0 1 19.6 44.4 H15.4 A1.4 1.4 0 0 1 14 43 V12.4 A1.4 1.4 0 0 1 15.4 11 Z" fill="#FFBE2E"/>
    <path class="sh" d="M5.4 9 H42.8 A1.8 1.8 0 0 1 44.6 10.8 V13.6 A1.8 1.8 0 0 1 42.8 15.4 H5.4 A1.8 1.8 0 0 1 3.6 13.6 V10.8 A1.8 1.8 0 0 1 5.4 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M5.4 9 H42.8 A1.8 1.8 0 0 1 44.6 10.8 V13.6 A1.8 1.8 0 0 1 42.8 15.4 H5.4 A1.8 1.8 0 0 1 3.6 13.6 V10.8 A1.8 1.8 0 0 1 5.4 9 Z" fill="#FFBE2E"/>
    <path class="sh" d="M8.8 39.4 H26.2 A1.8 1.8 0 0 1 28 41.2 V42.6 A1.8 1.8 0 0 1 26.2 44.4 H8.8 A1.8 1.8 0 0 1 7 42.6 V41.2 A1.8 1.8 0 0 1 8.8 39.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8.8 39.4 H26.2 A1.8 1.8 0 0 1 28 41.2 V42.6 A1.8 1.8 0 0 1 26.2 44.4 H8.8 A1.8 1.8 0 0 1 7 42.6 V41.2 A1.8 1.8 0 0 1 8.8 39.4 Z" fill="#FFBE2E"/>
    <path d="M14.6 24 L20.4 18 M14.6 34 L20.4 28" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M34.3 16 A1.7 1.7 0 0 1 37.7 16 L37.7 26 A1.7 1.7 0 0 1 34.3 26 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M34.3 16 A1.7 1.7 0 0 1 37.7 16 L37.7 26 A1.7 1.7 0 0 1 34.3 26 Z" fill="#FF8A3D"/>
    <path class="sh" d="M32.6 25.6 H39.4 A2 2 0 0 1 41.4 27.6 V32.6 A2 2 0 0 1 39.4 34.6 H32.6 A2 2 0 0 1 30.6 32.6 V27.6 A2 2 0 0 1 32.6 25.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M32.6 25.6 H39.4 A2 2 0 0 1 41.4 27.6 V32.6 A2 2 0 0 1 39.4 34.6 H32.6 A2 2 0 0 1 30.6 32.6 V27.6 A2 2 0 0 1 32.6 25.6 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M15.4 11 H19.6 A1.4 1.4 0 0 1 21 12.4 V43 A1.4 1.4 0 0 1 19.6 44.4 H15.4 A1.4 1.4 0 0 1 14 43 V12.4 A1.4 1.4 0 0 1 15.4 11 Z"/>
    <path d="M15.4 11 H19.6 A1.4 1.4 0 0 1 21 12.4 V43 A1.4 1.4 0 0 1 19.6 44.4 H15.4 A1.4 1.4 0 0 1 14 43 V12.4 A1.4 1.4 0 0 1 15.4 11 Z"/>
    <path class="gap" d="M5.4 9 H42.8 A1.8 1.8 0 0 1 44.6 10.8 V13.6 A1.8 1.8 0 0 1 42.8 15.4 H5.4 A1.8 1.8 0 0 1 3.6 13.6 V10.8 A1.8 1.8 0 0 1 5.4 9 Z"/>
    <path d="M5.4 9 H42.8 A1.8 1.8 0 0 1 44.6 10.8 V13.6 A1.8 1.8 0 0 1 42.8 15.4 H5.4 A1.8 1.8 0 0 1 3.6 13.6 V10.8 A1.8 1.8 0 0 1 5.4 9 Z"/>
    <path class="gap" d="M8.8 39.4 H26.2 A1.8 1.8 0 0 1 28 41.2 V42.6 A1.8 1.8 0 0 1 26.2 44.4 H8.8 A1.8 1.8 0 0 1 7 42.6 V41.2 A1.8 1.8 0 0 1 8.8 39.4 Z"/>
    <path d="M8.8 39.4 H26.2 A1.8 1.8 0 0 1 28 41.2 V42.6 A1.8 1.8 0 0 1 26.2 44.4 H8.8 A1.8 1.8 0 0 1 7 42.6 V41.2 A1.8 1.8 0 0 1 8.8 39.4 Z"/>
    <path class="ko" d="M14.67 24.07 Q15.61 24.98 16.51 24.04 L20.51 19.91 Q21.41 18.98 20.47 18.07 L20.33 17.93 Q19.39 17.02 18.49 17.96 L14.49 22.09 Q13.59 23.02 14.53 23.93 Z"/>
    <path class="ko" d="M14.67 34.07 Q15.61 34.98 16.51 34.04 L20.51 29.91 Q21.41 28.98 20.47 28.07 L20.33 27.93 Q19.39 27.02 18.49 27.96 L14.49 32.09 Q13.59 33.02 14.53 33.93 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M34.3 16 A1.7 1.7 0 0 1 37.7 16 L37.7 26 A1.7 1.7 0 0 1 34.3 26 Z"/>
    <path d="M34.3 16 A1.7 1.7 0 0 1 37.7 16 L37.7 26 A1.7 1.7 0 0 1 34.3 26 Z"/>
    <path class="gap" d="M32.6 25.6 H39.4 A2 2 0 0 1 41.4 27.6 V32.6 A2 2 0 0 1 39.4 34.6 H32.6 A2 2 0 0 1 30.6 32.6 V27.6 A2 2 0 0 1 32.6 25.6 Z"/>
    <path d="M32.6 25.6 H39.4 A2 2 0 0 1 41.4 27.6 V32.6 A2 2 0 0 1 39.4 34.6 H32.6 A2 2 0 0 1 30.6 32.6 V27.6 A2 2 0 0 1 32.6 25.6 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M15.4 11 H19.6 A1.4 1.4 0 0 1 21 12.4 V43 A1.4 1.4 0 0 1 19.6 44.4 H15.4 A1.4 1.4 0 0 1 14 43 V12.4 A1.4 1.4 0 0 1 15.4 11 Z"/>
    <path class="s" d="M5.4 9 H42.8 A1.8 1.8 0 0 1 44.6 10.8 V13.6 A1.8 1.8 0 0 1 42.8 15.4 H5.4 A1.8 1.8 0 0 1 3.6 13.6 V10.8 A1.8 1.8 0 0 1 5.4 9 Z"/>
    <path class="s" d="M8.8 39.4 H26.2 A1.8 1.8 0 0 1 28 41.2 V42.6 A1.8 1.8 0 0 1 26.2 44.4 H8.8 A1.8 1.8 0 0 1 7 42.6 V41.2 A1.8 1.8 0 0 1 8.8 39.4 Z"/>
    <path d="M14.6 24 L20.4 18 M14.6 34 L20.4 28"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M34.3 16 A1.7 1.7 0 0 1 37.7 16 L37.7 26 A1.7 1.7 0 0 1 34.3 26 Z"/>
    <path class="s ac" d="M32.6 25.6 H39.4 A2 2 0 0 1 41.4 27.6 V32.6 A2 2 0 0 1 39.4 34.6 H32.6 A2 2 0 0 1 30.6 32.6 V27.6 A2 2 0 0 1 32.6 25.6 Z"/>
    </g>`,
  parts: { body: null, top: null },
  motion: [
    { verb: "ring", part: "top", pivot: [36, 15], amp: 11, cycles: 2, tone: "none", sfx: "motor" },
  ],
};
