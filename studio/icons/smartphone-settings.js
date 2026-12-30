// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smartphone-settings", label: "Smartphone settings", group: "Basic devices", story: "Phone buzzes, gear turns", color: "#0EA5E9", accent: "#B98CFF",
  body: "plastic", size: 0.5,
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
    <path class="sh" d="M42.1 32.92 L44.49 33.14 L44.49 36.06 L42.1 36.28 L41.21 38.43 L42.74 40.28 L40.68 42.34 L38.83 40.81 L36.68 41.7 L36.46 44.09 L33.54 44.09 L33.32 41.7 L31.17 40.81 L29.32 42.34 L27.26 40.28 L28.79 38.43 L27.9 36.28 L25.51 36.06 L25.51 33.14 L27.9 32.92 L28.79 30.77 L27.26 28.92 L29.32 26.86 L31.17 28.39 L33.32 27.5 L33.54 25.11 L36.46 25.11 L36.68 27.5 L38.83 28.39 L40.68 26.86 L42.74 28.92 L41.21 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.1 32.92 L44.49 33.14 L44.49 36.06 L42.1 36.28 L41.21 38.43 L42.74 40.28 L40.68 42.34 L38.83 40.81 L36.68 41.7 L36.46 44.09 L33.54 44.09 L33.32 41.7 L31.17 40.81 L29.32 42.34 L27.26 40.28 L28.79 38.43 L27.9 36.28 L25.51 36.06 L25.51 33.14 L27.9 32.92 L28.79 30.77 L27.26 28.92 L29.32 26.86 L31.17 28.39 L33.32 27.5 L33.54 25.11 L36.46 25.11 L36.68 27.5 L38.83 28.39 L40.68 26.86 L42.74 28.92 L41.21 30.77 Z" fill="#B98CFF"/>
    <path d="M31.93 34.6 A3.07 3.07 0 1 0 38.07 34.6 A3.07 3.07 0 1 0 31.93 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.1 32.92 L44.49 33.14 L44.49 36.06 L42.1 36.28 L41.21 38.43 L42.74 40.28 L40.68 42.34 L38.83 40.81 L36.68 41.7 L36.46 44.09 L33.54 44.09 L33.32 41.7 L31.17 40.81 L29.32 42.34 L27.26 40.28 L28.79 38.43 L27.9 36.28 L25.51 36.06 L25.51 33.14 L27.9 32.92 L28.79 30.77 L27.26 28.92 L29.32 26.86 L31.17 28.39 L33.32 27.5 L33.54 25.11 L36.46 25.11 L36.68 27.5 L38.83 28.39 L40.68 26.86 L42.74 28.92 L41.21 30.77 Z"/>
    <path d="M42.1 32.92 L44.49 33.14 L44.49 36.06 L42.1 36.28 L41.21 38.43 L42.74 40.28 L40.68 42.34 L38.83 40.81 L36.68 41.7 L36.46 44.09 L33.54 44.09 L33.32 41.7 L31.17 40.81 L29.32 42.34 L27.26 40.28 L28.79 38.43 L27.9 36.28 L25.51 36.06 L25.51 33.14 L27.9 32.92 L28.79 30.77 L27.26 28.92 L29.32 26.86 L31.17 28.39 L33.32 27.5 L33.54 25.11 L36.46 25.11 L36.68 27.5 L38.83 28.39 L40.68 26.86 L42.74 28.92 L41.21 30.77 Z"/>
    <path class="ko" d="M31.93 34.6 A3.07 3.07 0 1 0 38.07 34.6 A3.07 3.07 0 1 0 31.93 34.6 Z"/>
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
    <path class="s ac" d="M42.1 32.92 L44.49 33.14 L44.49 36.06 L42.1 36.28 L41.21 38.43 L42.74 40.28 L40.68 42.34 L38.83 40.81 L36.68 41.7 L36.46 44.09 L33.54 44.09 L33.32 41.7 L31.17 40.81 L29.32 42.34 L27.26 40.28 L28.79 38.43 L27.9 36.28 L25.51 36.06 L25.51 33.14 L27.9 32.92 L28.79 30.77 L27.26 28.92 L29.32 26.86 L31.17 28.39 L33.32 27.5 L33.54 25.11 L36.46 25.11 L36.68 27.5 L38.83 28.39 L40.68 26.86 L42.74 28.92 L41.21 30.77 Z"/>
    <circle class="s lt" cx="35" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 4: [3.2, 7.4] },
  parts: { base: null, waveL: "base", waveR: "base", phone: "base", glow: "phone", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", style: "rattle", part: "base" },
    { verb: "spin", part: "mark", pivot: [35, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
