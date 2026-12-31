// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smartphone-user", label: "Smartphone user", group: "Screens", story: "Phone buzzes, face nods", color: "#0EA5E9", accent: "#20C997",
  body: "glass", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="waveL" opacity="0" fill="none" stroke="#0B7CB0" stroke-width="2.4" stroke-linecap="round">
    <path d="M9.43 29.30 A15.5 15.5 0 0 1 9.43 18.70"/>
    <path d="M4.74 31.01 A20.5 20.5 0 0 1 4.74 16.99"/>
    </g>
    <g data-part="waveR" opacity="0" fill="none" stroke="#0B7CB0" stroke-width="2.4" stroke-linecap="round">
    <path d="M38.57 18.70 A15.5 15.5 0 0 1 38.57 29.30"/>
    <path d="M43.26 16.99 A20.5 20.5 0 0 1 43.26 31.01"/>
    </g>
    <g data-part="phone">
    <path class="sh" d="M18 4 H30 A5 5 0 0 1 35 9 V39 A5 5 0 0 1 30 44 H18 A5 5 0 0 1 13 39 V9 A5 5 0 0 1 18 4 Z" fill="#0B7CB0" transform="translate(0 2)"/>
    <path d="M18 4 H30 A5 5 0 0 1 35 9 V39 A5 5 0 0 1 30 44 H18 A5 5 0 0 1 13 39 V9 A5 5 0 0 1 18 4 Z" fill="#0EA5E9"/>
    <rect x="16" y="8" width="16" height="29" rx="3" fill="#CDEFFC"/>
    <rect class="dt" x="21" y="5.6" width="6" height="1.2" rx=".6" fill="#0B7CB0"/>
    <rect class="dt" x="20.5" y="40" width="7" height="1.6" rx=".8" fill="#CDEFFC"/>
    <g data-part="glow" opacity="0">
    <rect x="16" y="8" width="16" height="29" rx="3" fill="#fff"/>
    <rect x="18" y="12" width="12" height="6.5" rx="3" fill="#FFC940"/>
    <rect class="dt" x="18" y="21.5" width="9" height="1.8" rx=".9" fill="#CDEFFC"/>
    <rect class="dt" x="18" y="25" width="12" height="1.8" rx=".9" fill="#CDEFFC"/>
    </g>
    <rect class="hl" x="17.5" y="9.5" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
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
    <g data-part="waveL" opacity="0">
    <path d="M8.31 29.71 A16.7 16.7 0 0 1 8.31 18.29 L10.56 19.11 A14.3 14.3 0 0 0 10.56 28.89 Z"/>
    <path d="M3.61 31.42 A21.7 21.7 0 0 1 3.61 16.58 L5.86 17.40 A19.3 19.3 0 0 0 5.86 30.60 Z"/>
    </g>
    <g data-part="waveR" opacity="0">
    <path d="M39.69 18.29 A16.7 16.7 0 0 1 39.69 29.71 L37.44 28.89 A14.3 14.3 0 0 0 37.44 19.11 Z"/>
    <path d="M44.39 16.58 A21.7 21.7 0 0 1 44.39 31.42 L42.14 30.60 A19.3 19.3 0 0 0 42.14 17.40 Z"/>
    </g>
    <g data-part="phone">
    <path d="M18 4 H30 A5 5 0 0 1 35 9 V39 A5 5 0 0 1 30 44 H18 A5 5 0 0 1 13 39 V9 A5 5 0 0 1 18 4 Z"/>
    <rect class="ko" x="16" y="8" width="16" height="29" rx="3"/>
    <rect class="ko dt" x="20.5" y="40" width="7" height="1.8" rx=".9"/>
    <g data-part="glow" opacity="0">
    <rect x="18" y="12" width="12" height="6.5" rx="3"/>
    <rect class="dt" x="18" y="22" width="10" height="2" rx="1"/>
    </g>
    </g>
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
    <g data-part="waveL" opacity="0">
    <path d="M9.43 29.30 A15.5 15.5 0 0 1 9.43 18.70"/>
    <path d="M4.74 31.01 A20.5 20.5 0 0 1 4.74 16.99"/>
    </g>
    <g data-part="waveR" opacity="0">
    <path d="M38.57 18.70 A15.5 15.5 0 0 1 38.57 29.30"/>
    <path d="M43.26 16.99 A20.5 20.5 0 0 1 43.26 31.01"/>
    </g>
    <g data-part="phone">
    <path class="s" d="M18 4 H30 A5 5 0 0 1 35 9 V39 A5 5 0 0 1 30 44 H18 A5 5 0 0 1 13 39 V9 A5 5 0 0 1 18 4 Z"/>
    <rect class="s lt" x="16" y="8" width="16" height="29" rx="3"/>
    <path class="dt" d="M21.5 40.5 H26.5"/>
    <g data-part="glow" opacity="0">
    <rect class="s" x="18" y="12" width="12" height="6.5" rx="3"/>
    <path class="dt" d="M19 23 H27"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 4: [3.2, 7.4] },
  parts: { base: null, waveL: "base", waveR: "base", phone: "base", glow: "phone", mark: null, face: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
