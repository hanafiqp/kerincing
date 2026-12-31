// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "camera-sun", label: "Camera sun", group: "Photo & film actions", story: "Shutter snaps, rays turn", color: "#9B5DE5", accent: "#FFC83D",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="rays" opacity="0" fill="none" stroke="#7438BD" stroke-width="2.2" stroke-linecap="round">
    <path d="M42.5 12 L44.5 9"/>
    <path d="M44.8 18.5 H47"/>
    <path d="M38.5 11.5 V9"/>
    </g>
    <rect data-part="shutter" x="32" y="9.5" width="7" height="5" rx="1.5" fill="#7438BD"/>
    <path class="sh" d="M7 13 H12 L13.5 9.8 A1.5 1.5 0 0 1 14.9 9 H21.1 A1.5 1.5 0 0 1 22.5 9.8 L24 13 H41 A3 3 0 0 1 44 16 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V16 A3 3 0 0 1 7 13 Z" fill="#7438BD" transform="translate(0 1.6)"/>
    <path d="M7 13 H12 L13.5 9.8 A1.5 1.5 0 0 1 14.9 9 H21.1 A1.5 1.5 0 0 1 22.5 9.8 L24 13 H41 A3 3 0 0 1 44 16 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V16 A3 3 0 0 1 7 13 Z" fill="#9B5DE5"/>
    <rect class="dt" x="4" y="22" width="5" height="12" rx="1.5" fill="#7438BD"/>
    <rect class="hl" x="27" y="15.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <circle cx="24" cy="26.5" r="9" fill="#3A2E52"/>
    <circle cx="24" cy="26.5" r="5" fill="#A9B8FF"/>
    <path class="hl" d="M21.3 24.5 A3 3 0 0 1 23.5 22.8" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="36" y="16.5" width="5" height="4" rx="1.2" fill="#E6D4FF"/>
    <rect data-part="flashGlow" x="36" y="16.5" width="5" height="4" rx="1.2" fill="#FFF6D8" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M36.06 31 Q36.41 31 36.41 30.65 L36.41 30.65 Q36.41 30.3 36.06 30.3 L35.14 30.3 Q34.79 30.3 34.79 30.65 L34.79 30.65 Q34.79 31 35.14 31 Z" fill="#fff"/>
    <path d="M38.47 32.38 Q38.72 32.63 38.97 32.38 L38.97 32.38 Q39.21 32.13 38.97 31.89 L38.31 31.23 Q38.07 30.99 37.82 31.23 L37.82 31.23 Q37.57 31.48 37.82 31.73 Z" fill="#fff"/>
    <path d="M39.2 35.06 Q39.2 35.41 39.55 35.41 L39.55 35.41 Q39.9 35.41 39.9 35.06 L39.9 34.14 Q39.9 33.79 39.55 33.79 L39.55 33.79 Q39.2 33.79 39.2 34.14 Z" fill="#fff"/>
    <path d="M37.82 37.47 Q37.57 37.72 37.82 37.97 L37.82 37.97 Q38.07 38.21 38.31 37.97 L38.97 37.31 Q39.21 37.07 38.97 36.82 L38.97 36.82 Q38.72 36.57 38.47 36.82 Z" fill="#fff"/>
    <path d="M35.14 38.2 Q34.79 38.2 34.79 38.55 L34.79 38.55 Q34.79 38.9 35.14 38.9 L36.06 38.9 Q36.41 38.9 36.41 38.55 L36.41 38.55 Q36.41 38.2 36.06 38.2 Z" fill="#fff"/>
    <path d="M32.73 36.82 Q32.48 36.57 32.23 36.82 L32.23 36.82 Q31.99 37.07 32.23 37.31 L32.89 37.97 Q33.13 38.21 33.38 37.97 L33.38 37.97 Q33.63 37.72 33.38 37.47 Z" fill="#fff"/>
    <path d="M32 34.14 Q32 33.79 31.65 33.79 L31.65 33.79 Q31.3 33.79 31.3 34.14 L31.3 35.06 Q31.3 35.41 31.65 35.41 L31.65 35.41 Q32 35.41 32 35.06 Z" fill="#fff"/>
    <path d="M33.38 31.73 Q33.63 31.48 33.38 31.23 L33.38 31.23 Q33.13 30.99 32.89 31.23 L32.23 31.89 Q31.99 32.13 32.23 32.38 L32.23 32.38 Q32.48 32.63 32.73 32.38 Z" fill="#fff"/>
    <path d="M33.7 34.6 A1.9 1.9 0 1 0 37.5 34.6 A1.9 1.9 0 1 0 33.7 34.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="rays" opacity="0">
    <rect x="41.19743758102334" y="9.9" width="6.105124837953328" height="2.2" rx="1.1" transform="rotate(-50.19 44.25 11)"/>
    <rect x="43.9" y="17.4" width="4.7" height="2.2" rx="1.1" transform="rotate(0.00 46.25 18.5)"/>
    <rect x="41.38223304703363" y="23.65" width="5.735533905932738" height="2.2" rx="1.1" transform="rotate(45.00 44.25 24.75)"/>
    </g>
    <rect data-part="shutter" x="32" y="9.5" width="7" height="5" rx="2.5"/>
    <path class="gap" d="M7 13 H12 L13.5 9.8 A1.5 1.5 0 0 1 14.9 9 H21.1 A1.5 1.5 0 0 1 22.5 9.8 L24 13 H41 A3 3 0 0 1 44 16 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V16 A3 3 0 0 1 7 13 Z"/>
    <path d="M7 13 H12 L13.5 9.8 A1.5 1.5 0 0 1 14.9 9 H21.1 A1.5 1.5 0 0 1 22.5 9.8 L24 13 H41 A3 3 0 0 1 44 16 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V16 A3 3 0 0 1 7 13 Z"/>
    <rect class="ko dt" x="4" y="22" width="3" height="12" rx="1.5"/>
    <circle class="ko" cx="24" cy="26.5" r="9"/>
    <circle cx="24" cy="26.5" r="5.5"/>
    <circle class="ko dt" cx="22.5" cy="25" r="1.2"/>
    <rect class="ko" x="36" y="16.5" width="5" height="4" rx="1.2"/>
    <rect data-part="flashGlow" x="35" y="15.5" width="7" height="6" rx="1.6" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M36.06 31 Q36.41 31 36.41 30.65 L36.41 30.65 Q36.41 30.3 36.06 30.3 L35.14 30.3 Q34.79 30.3 34.79 30.65 L34.79 30.65 Q34.79 31 35.14 31 Z"/>
    <path class="ko" d="M38.47 32.38 Q38.72 32.63 38.97 32.38 L38.97 32.38 Q39.21 32.13 38.97 31.89 L38.31 31.23 Q38.07 30.99 37.82 31.23 L37.82 31.23 Q37.57 31.48 37.82 31.73 Z"/>
    <path class="ko" d="M39.2 35.06 Q39.2 35.41 39.55 35.41 L39.55 35.41 Q39.9 35.41 39.9 35.06 L39.9 34.14 Q39.9 33.79 39.55 33.79 L39.55 33.79 Q39.2 33.79 39.2 34.14 Z"/>
    <path class="ko" d="M37.82 37.47 Q37.57 37.72 37.82 37.97 L37.82 37.97 Q38.07 38.21 38.31 37.97 L38.97 37.31 Q39.21 37.07 38.97 36.82 L38.97 36.82 Q38.72 36.57 38.47 36.82 Z"/>
    <path class="ko" d="M35.14 38.2 Q34.79 38.2 34.79 38.55 L34.79 38.55 Q34.79 38.9 35.14 38.9 L36.06 38.9 Q36.41 38.9 36.41 38.55 L36.41 38.55 Q36.41 38.2 36.06 38.2 Z"/>
    <path class="ko" d="M32.73 36.82 Q32.48 36.57 32.23 36.82 L32.23 36.82 Q31.99 37.07 32.23 37.31 L32.89 37.97 Q33.13 38.21 33.38 37.97 L33.38 37.97 Q33.63 37.72 33.38 37.47 Z"/>
    <path class="ko" d="M32 34.14 Q32 33.79 31.65 33.79 L31.65 33.79 Q31.3 33.79 31.3 34.14 L31.3 35.06 Q31.3 35.41 31.65 35.41 L31.65 35.41 Q32 35.41 32 35.06 Z"/>
    <path class="ko" d="M33.38 31.73 Q33.63 31.48 33.38 31.23 L33.38 31.23 Q33.13 30.99 32.89 31.23 L32.23 31.89 Q31.99 32.13 32.23 32.38 L32.23 32.38 Q32.48 32.63 32.73 32.38 Z"/>
    <path class="ko" d="M33.7 34.6 A1.9 1.9 0 1 0 37.5 34.6 A1.9 1.9 0 1 0 33.7 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="rays" opacity="0">
    <path d="M43 12.5 L45.5 9.5 M45 18.5 H47.5 M43 23.5 L45.5 26"/>
    </g>
    <rect data-part="shutter" class="s" x="32" y="9.5" width="7" height="5" rx="2.5"/>
    <path class="s" d="M7 13 H12 L13.5 9.8 A1.5 1.5 0 0 1 14.9 9 H21.1 A1.5 1.5 0 0 1 22.5 9.8 L24 13 H41 A3 3 0 0 1 44 16 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V16 A3 3 0 0 1 7 13 Z"/>
    <circle class="s lt" cx="24" cy="26.5" r="9"/>
    <circle class="s" cx="24" cy="26.5" r="5"/>
    <rect class="s lt" x="36" y="16.5" width="5" height="4" rx="2"/>
    <rect data-part="flashGlow" class="lit" x="36" y="16.5" width="5" height="4" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 31 L35.6 30.3 M38.15 32.05 L38.64 31.56 M39.2 34.6 L39.9 34.6 M38.15 37.15 L38.64 37.64 M35.6 38.2 L35.6 38.9 M33.05 37.15 L32.56 37.64 M32 34.6 L31.3 34.6 M33.05 32.05 L32.56 31.56"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="1.71"/>
    </g>`,
  pen: { 2: [117.8, 7.4] },
  parts: { base: null, rays: "base", shutter: "base", flashGlow: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "shutter", part: "base" },
    { part: "mark", verb: "spin", pivot: [35.6, 34.6], turns: 1, duration: 400, sfx: "sparkle", delay: 150 },
  ],
};
