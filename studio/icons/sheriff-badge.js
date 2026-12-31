// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sheriff-badge", label: "Sheriff badge", group: "Play & wonders", story: "New in town", color: "#FFBE2E", accent: "#FF8A3D",
  body: "metal", size: 0.2,
  glass: { front: ["star"], back: [], top: ["seal"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="star">
    <path class="sh" d="M24 4.6 L30 16.75 L43.4 18.7 L33.7 28.15 L35.99 41.5 L24 35.2 L12.01 41.5 L14.3 28.15 L4.6 18.7 L18 16.75 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 4.6 L30 16.75 L43.4 18.7 L33.7 28.15 L35.99 41.5 L24 35.2 L12.01 41.5 L14.3 28.15 L4.6 18.7 L18 16.75 Z" fill="#FFBE2E"/>
    <path class="sh" d="M20.4 5.6 A3.6 3.6 0 1 0 27.6 5.6 A3.6 3.6 0 1 0 20.4 5.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.4 5.6 A3.6 3.6 0 1 0 27.6 5.6 A3.6 3.6 0 1 0 20.4 5.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M38.85 19.01 A3.6 3.6 0 1 0 46.05 19.01 A3.6 3.6 0 1 0 38.85 19.01 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38.85 19.01 A3.6 3.6 0 1 0 46.05 19.01 A3.6 3.6 0 1 0 38.85 19.01 Z" fill="#FFBE2E"/>
    <path class="sh" d="M31.8 40.69 A3.6 3.6 0 1 0 39 40.69 A3.6 3.6 0 1 0 31.8 40.69 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M31.8 40.69 A3.6 3.6 0 1 0 39 40.69 A3.6 3.6 0 1 0 31.8 40.69 Z" fill="#FFBE2E"/>
    <path class="sh" d="M9 40.69 A3.6 3.6 0 1 0 16.2 40.69 A3.6 3.6 0 1 0 9 40.69 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M9 40.69 A3.6 3.6 0 1 0 16.2 40.69 A3.6 3.6 0 1 0 9 40.69 Z" fill="#FFBE2E"/>
    <path class="sh" d="M1.95 19.01 A3.6 3.6 0 1 0 9.15 19.01 A3.6 3.6 0 1 0 1.95 19.01 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M1.95 19.01 A3.6 3.6 0 1 0 9.15 19.01 A3.6 3.6 0 1 0 1.95 19.01 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="seal">
    <path class="sh" d="M17.6 25 A6.4 6.4 0 1 0 30.4 25 A6.4 6.4 0 1 0 17.6 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17.6 25 A6.4 6.4 0 1 0 30.4 25 A6.4 6.4 0 1 0 17.6 25 Z" fill="#FF8A3D"/>
    <path d="M21.4 25 L23.4 27 L27 23" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="star">
    <path class="gap" d="M24 4.6 L30 16.75 L43.4 18.7 L33.7 28.15 L35.99 41.5 L24 35.2 L12.01 41.5 L14.3 28.15 L4.6 18.7 L18 16.75 Z"/>
    <path d="M24 4.6 L30 16.75 L43.4 18.7 L33.7 28.15 L35.99 41.5 L24 35.2 L12.01 41.5 L14.3 28.15 L4.6 18.7 L18 16.75 Z"/>
    <path class="gap" d="M20.4 5.6 A3.6 3.6 0 1 0 27.6 5.6 A3.6 3.6 0 1 0 20.4 5.6 Z"/>
    <path d="M20.4 5.6 A3.6 3.6 0 1 0 27.6 5.6 A3.6 3.6 0 1 0 20.4 5.6 Z"/>
    <path class="gap" d="M38.85 19.01 A3.6 3.6 0 1 0 46.05 19.01 A3.6 3.6 0 1 0 38.85 19.01 Z"/>
    <path d="M38.85 19.01 A3.6 3.6 0 1 0 46.05 19.01 A3.6 3.6 0 1 0 38.85 19.01 Z"/>
    <path class="gap" d="M31.8 40.69 A3.6 3.6 0 1 0 39 40.69 A3.6 3.6 0 1 0 31.8 40.69 Z"/>
    <path d="M31.8 40.69 A3.6 3.6 0 1 0 39 40.69 A3.6 3.6 0 1 0 31.8 40.69 Z"/>
    <path class="gap" d="M9 40.69 A3.6 3.6 0 1 0 16.2 40.69 A3.6 3.6 0 1 0 9 40.69 Z"/>
    <path d="M9 40.69 A3.6 3.6 0 1 0 16.2 40.69 A3.6 3.6 0 1 0 9 40.69 Z"/>
    <path class="gap" d="M1.95 19.01 A3.6 3.6 0 1 0 9.15 19.01 A3.6 3.6 0 1 0 1.95 19.01 Z"/>
    <path d="M1.95 19.01 A3.6 3.6 0 1 0 9.15 19.01 A3.6 3.6 0 1 0 1.95 19.01 Z"/>
    </g>
    <g data-part="seal">
    <path class="gap" d="M17.6 25 A6.4 6.4 0 1 0 30.4 25 A6.4 6.4 0 1 0 17.6 25 Z"/>
    <path d="M17.6 25 A6.4 6.4 0 1 0 30.4 25 A6.4 6.4 0 1 0 17.6 25 Z"/>
    <path class="ko" d="M21.33 25.07 Q20.41 25.99 21.33 26.91 L22.89 28.47 Q23.45 29.04 23.99 28.44 L27.17 24.91 Q28.04 23.94 27.08 23.07 L26.92 22.93 Q25.96 22.06 25.09 23.03 L23.8 24.46 Q23.35 24.96 22.87 24.48 L22.87 24.48 Q22.39 24.01 21.92 24.48 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="star">
    <path class="s" d="M24 4.6 L30 16.75 L43.4 18.7 L33.7 28.15 L35.99 41.5 L24 35.2 L12.01 41.5 L14.3 28.15 L4.6 18.7 L18 16.75 Z"/>
    <path class="s" d="M20.4 5.6 A3.6 3.6 0 1 0 27.6 5.6 A3.6 3.6 0 1 0 20.4 5.6 Z"/>
    <path class="s" d="M38.85 19.01 A3.6 3.6 0 1 0 46.05 19.01 A3.6 3.6 0 1 0 38.85 19.01 Z"/>
    <path class="s" d="M31.8 40.69 A3.6 3.6 0 1 0 39 40.69 A3.6 3.6 0 1 0 31.8 40.69 Z"/>
    <path class="s" d="M9 40.69 A3.6 3.6 0 1 0 16.2 40.69 A3.6 3.6 0 1 0 9 40.69 Z"/>
    <path class="s" d="M1.95 19.01 A3.6 3.6 0 1 0 9.15 19.01 A3.6 3.6 0 1 0 1.95 19.01 Z"/>
    </g>
    <g data-part="seal">
    <path class="s ac" d="M17.6 25 A6.4 6.4 0 1 0 30.4 25 A6.4 6.4 0 1 0 17.6 25 Z"/>
    <path d="M21.4 25 L23.4 27 L27 23"/>
    </g>
    </g>`,
  pen: { 6: [13.4, 6.2] },
  parts: { all: null, star: "all", seal: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.2, sfx: "clasp" },
  ],
};
