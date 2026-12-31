// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "camera-user", label: "Camera user", group: "Photo & film actions", story: "Shutter snaps, face nods", color: "#9B5DE5", accent: "#20C997",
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 2: [50.6, 7.4] },
  parts: { base: null, rays: "base", shutter: "base", flashGlow: "base", mark: null, face: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "shutter", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
