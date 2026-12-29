// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-arrow", label: "Heart arrow", group: "Holidays", story: "Struck by love", color: "#FF5C93", accent: "#FFBE2E",
  body: "creature", size: 0.2,
  glass: { front: ["heart"], back: ["arrow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M7.37 42.45 A2 2 0 0 1 4.63 39.55 L40.63 5.55 A2 2 0 0 1 43.37 8.45 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7.37 42.45 A2 2 0 0 1 4.63 39.55 L40.63 5.55 A2 2 0 0 1 43.37 8.45 Z" fill="#FFBE2E"/>
    <path class="sh" d="M44.01 3.17 Q45 3 44.86 3.99 L43.54 13.01 Q43.4 14 42.71 13.28 L35.29 5.52 Q34.6 4.8 35.59 4.63 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M44.01 3.17 Q45 3 44.86 3.99 L43.54 13.01 Q43.4 14 42.71 13.28 L35.29 5.52 Q34.6 4.8 35.59 4.63 Z" fill="#FFBE2E"/>
    <path class="sh" d="M3.36 37.35 Q2.6 38 3.27 38.74 L8.33 44.26 Q9 45 9.71 44.29 L13.29 40.71 Q14 40 13.33 39.26 L8.67 34.14 Q8 33.4 7.24 34.05 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.36 37.35 Q2.6 38 3.27 38.74 L8.33 44.26 Q9 45 9.71 44.29 L13.29 40.71 Q14 40 13.33 39.26 L8.67 34.14 Q8 33.4 7.24 34.05 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="heart">
    <path class="sh" d="M24 38.8 C16.18 33.28 7.9 26.84 7.9 19.48 C7.9 9.82 19.86 7.98 24 16.72 C28.14 7.98 40.1 9.82 40.1 19.48 C40.1 26.84 31.82 33.28 24 38.8 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 38.8 C16.18 33.28 7.9 26.84 7.9 19.48 C7.9 9.82 19.86 7.98 24 16.72 C28.14 7.98 40.1 9.82 40.1 19.48 C40.1 26.84 31.82 33.28 24 38.8 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M7.37 42.45 A2 2 0 0 1 4.63 39.55 L40.63 5.55 A2 2 0 0 1 43.37 8.45 Z"/>
    <path d="M7.37 42.45 A2 2 0 0 1 4.63 39.55 L40.63 5.55 A2 2 0 0 1 43.37 8.45 Z"/>
    <path class="gap" d="M44.01 3.17 Q45 3 44.86 3.99 L43.54 13.01 Q43.4 14 42.71 13.28 L35.29 5.52 Q34.6 4.8 35.59 4.63 Z"/>
    <path d="M44.01 3.17 Q45 3 44.86 3.99 L43.54 13.01 Q43.4 14 42.71 13.28 L35.29 5.52 Q34.6 4.8 35.59 4.63 Z"/>
    <path class="gap" d="M3.36 37.35 Q2.6 38 3.27 38.74 L8.33 44.26 Q9 45 9.71 44.29 L13.29 40.71 Q14 40 13.33 39.26 L8.67 34.14 Q8 33.4 7.24 34.05 Z"/>
    <path d="M3.36 37.35 Q2.6 38 3.27 38.74 L8.33 44.26 Q9 45 9.71 44.29 L13.29 40.71 Q14 40 13.33 39.26 L8.67 34.14 Q8 33.4 7.24 34.05 Z"/>
    </g>
    <g data-part="heart">
    <path class="gap" d="M24 38.8 C16.18 33.28 7.9 26.84 7.9 19.48 C7.9 9.82 19.86 7.98 24 16.72 C28.14 7.98 40.1 9.82 40.1 19.48 C40.1 26.84 31.82 33.28 24 38.8 Z"/>
    <path d="M24 38.8 C16.18 33.28 7.9 26.84 7.9 19.48 C7.9 9.82 19.86 7.98 24 16.72 C28.14 7.98 40.1 9.82 40.1 19.48 C40.1 26.84 31.82 33.28 24 38.8 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s ac" d="M7.37 42.45 A2 2 0 0 1 4.63 39.55 L40.63 5.55 A2 2 0 0 1 43.37 8.45 Z"/>
    <path class="s ac" d="M44.01 3.17 Q45 3 44.86 3.99 L43.54 13.01 Q43.4 14 42.71 13.28 L35.29 5.52 Q34.6 4.8 35.59 4.63 Z"/>
    <path class="s ac" d="M3.36 37.35 Q2.6 38 3.27 38.74 L8.33 44.26 Q9 45 9.71 44.29 L13.29 40.71 Q14 40 13.33 39.26 L8.67 34.14 Q8 33.4 7.24 34.05 Z"/>
    </g>
    <g data-part="heart">
    <path class="s" d="M24 38.8 C16.18 33.28 7.9 26.84 7.9 19.48 C7.9 9.82 19.86 7.98 24 16.72 C28.14 7.98 40.1 9.82 40.1 19.48 C40.1 26.84 31.82 33.28 24 38.8 Z"/>
    </g>`,
  parts: { arrow: null, heart: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.14, sfx: "heartbeat", beats: 2 },
    { verb: "slide", part: "arrow", by: [1.6, -1.6], hold: 50, sfx: "none" },
  ],
};
