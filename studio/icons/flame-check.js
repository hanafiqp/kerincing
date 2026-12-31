// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flame-check", label: "Flame check", group: "Everyday actions", story: "Flame licks, check lands", color: "#FF8A3D", accent: "#2FC274", accent2: "#FFBE2E",
  body: "glass", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="out">
    <path class="sh" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="in">
    <path class="sh" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z" fill="#FFBE2E"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="out">
    <path class="gap" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    <path d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    </g>
    <g data-part="in">
    <path class="gap" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    <path d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="out">
    <path class="s" d="M26 2.6 C29 12 41 17 41 29 C41 38.6 33.6 45 24 45 C14.4 45 7 38.6 7 30 C7 23 11 19 14 15 C15 20 17 22 20 22 C23 15 20 8 26 2.6 Z"/>
    </g>
    <g data-part="in">
    <path class="s a2" d="M25 23 C27 28 32 30 32 35.6 C32 40 28.6 42.6 24 42.6 C19.4 42.6 16 40 16 35.6 C16 32 18 30 19.4 28.6 C20.4 30.4 22 30.6 23 30 C24 28 23.6 25.4 25 23 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 0: [11, 7.4] },
  parts: { base: null, out: "base", in: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "fire", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
