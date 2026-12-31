// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "alarm-sun", label: "Alarm sun", group: "Clocks & alarms", story: "Alarm rattles, rays turn", color: "#FF6B6B", accent: "#FFC83D",
  body: "metal", size: 0.7,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="waveL" opacity="0" fill="none" stroke="#D94848" stroke-width="2.4" stroke-linecap="round">
    <path d="M6.15 34.50 A19 19 0 0 1 6.15 21.50"/>
    <path d="M1.92 36.04 A23.5 23.5 0 0 1 1.92 19.96"/>
    </g>
    <g data-part="waveR" opacity="0" fill="none" stroke="#D94848" stroke-width="2.4" stroke-linecap="round">
    <path d="M41.85 21.50 A19 19 0 0 1 41.85 34.50"/>
    <path d="M46.08 19.96 A23.5 23.5 0 0 1 46.08 36.04"/>
    </g>
    <g data-part="clock">
    <g transform="translate(24 26) scale(1.1) translate(-24 -26)">
    <path d="M14.6 34.4 L18.6 36.8 L15.2 42.6 A1.6 1.6 0 0 1 12.4 41.2 Z M33.4 34.4 L29.4 36.8 L32.8 42.6 A1.6 1.6 0 0 0 35.6 41.2 Z" fill="#D94848"/>
    <path class="dt" d="M24 11.5 V8.5 M21 8 H27" fill="none" stroke="#D94848" stroke-width="2" stroke-linecap="round"/>
    <g transform="translate(15.4 14.6) rotate(-38)">
    <path class="sh" d="M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z" fill="#D94848" transform="translate(0 1.2)"/>
    <path d="M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z" fill="#FF6B6B"/>
    </g>
    <g transform="translate(32.6 14.6) rotate(38)">
    <path class="sh" d="M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z" fill="#D94848" transform="translate(0 1.2)"/>
    <path d="M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z" fill="#FF6B6B"/>
    </g>
    <path class="sh" d="M10 25.5 A14 14 0 1 0 38 25.5 A14 14 0 1 0 10 25.5 Z" fill="#D94848" transform="translate(0 2)"/>
    <path d="M10 25.5 A14 14 0 1 0 38 25.5 A14 14 0 1 0 10 25.5 Z" fill="#FF6B6B"/>
    <path d="M13.5 25.5 A10.5 10.5 0 1 0 34.5 25.5 A10.5 10.5 0 1 0 13.5 25.5 Z" fill="#FFE6E1"/>
    <path d="M22.8 25.5 V18.8 A1.2 1.2 0 0 1 25.2 18.8 V24.3 H29 A1.2 1.2 0 0 1 29 26.7 H24 A1.2 1.2 0 0 1 22.8 25.5 Z" fill="#7A1E1E"/>
    <path class="hl" d="M13.8 22 A10.5 10.5 0 0 1 19 15.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    </g>
    </g>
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
    <g data-part="waveL" opacity="0">
    <path d="M5.02 34.91 A20.2 20.2 0 0 1 5.02 21.09 L7.27 21.91 A17.8 17.8 0 0 0 7.27 34.09 Z"/>
    <path d="M0.79 36.45 A24.7 24.7 0 0 1 0.79 19.55 L3.04 20.37 A22.3 22.3 0 0 0 3.04 35.63 Z"/>
    </g>
    <g data-part="waveR" opacity="0">
    <path d="M42.98 21.09 A20.2 20.2 0 0 1 42.98 34.91 L40.73 34.09 A17.8 17.8 0 0 0 40.73 21.91 Z"/>
    <path d="M47.21 19.55 A24.7 24.7 0 0 1 47.21 36.45 L44.96 35.63 A22.3 22.3 0 0 0 44.96 20.37 Z"/>
    </g>
    <g data-part="clock">
    <g transform="translate(24 26) scale(1.1) translate(-24 -26)">
    <path d="M14.6 34.4 L18.6 36.8 L15.2 42.6 A1.6 1.6 0 0 1 12.4 41.2 Z M33.4 34.4 L29.4 36.8 L32.8 42.6 A1.6 1.6 0 0 0 35.6 41.2 Z"/>
    <rect class="dt" x="20.5" y="7.5" width="7" height="2" rx="1"/>
    <rect class="dt" x="23" y="8" width="2" height="4" rx="1"/>
    <g transform="translate(15.4 14.6) rotate(-38)">
    <path d="M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z"/>
    </g>
    <g transform="translate(32.6 14.6) rotate(38)">
    <path d="M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z"/>
    </g>
    <path class="gap" d="M10 25.5 A14 14 0 1 0 38 25.5 A14 14 0 1 0 10 25.5 Z"/>
    <path d="M10 25.5 A14 14 0 1 0 38 25.5 A14 14 0 1 0 10 25.5 Z"/>
    <path class="ko" d="M13.5 25.5 A10.5 10.5 0 1 0 34.5 25.5 A10.5 10.5 0 1 0 13.5 25.5 Z"/>
    <path d="M22.8 25.5 V18.8 A1.2 1.2 0 0 1 25.2 18.8 V24.3 H29 A1.2 1.2 0 0 1 29 26.7 H24 A1.2 1.2 0 0 1 22.8 25.5 Z"/>
    </g>
    </g>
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
    <g data-part="waveL" opacity="0">
    <path d="M6.15 34.50 A19 19 0 0 1 6.15 21.50"/>
    <path d="M1.92 36.04 A23.5 23.5 0 0 1 1.92 19.96"/>
    </g>
    <g data-part="waveR" opacity="0">
    <path d="M41.85 21.50 A19 19 0 0 1 41.85 34.50"/>
    <path d="M46.08 19.96 A23.5 23.5 0 0 1 46.08 36.04"/>
    </g>
    <g data-part="clock">
    <g transform="translate(24 26) scale(1.1) translate(-24 -26)">
    <path d="M15.8 37 L13.6 41.6 M32.2 37 L34.4 41.6"/>
    <path class="dt" d="M24 11 V8.5 M21.5 8.5 H26.5"/>
    <g transform="translate(15.4 14.6) rotate(-38)">
    <path class="s" d="M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z"/>
    </g>
    <g transform="translate(32.6 14.6) rotate(38)">
    <path class="s" d="M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z"/>
    </g>
    <path class="s" d="M10 25.5 A14 14 0 1 0 38 25.5 A14 14 0 1 0 10 25.5 Z"/>
    <path class="s lt" d="M13.5 25.5 A10.5 10.5 0 1 0 34.5 25.5 A10.5 10.5 0 1 0 13.5 25.5 Z"/>
    <path d="M24 19.5 V25.5 H28.5"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 31 L35.6 30.3 M38.15 32.05 L38.64 31.56 M39.2 34.6 L39.9 34.6 M38.15 37.15 L38.64 37.64 M35.6 38.2 L35.6 38.9 M33.05 37.15 L32.56 37.64 M32 34.6 L31.3 34.6 M33.05 32.05 L32.56 31.56"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="1.71"/>
    </g>`,
  pen: { 8: [0.2, 6.4], 9: 0 },
  parts: { base: null, waveL: "base", waveR: "base", clock: "base", mark: null },
  motion: [
    { verb: "ring", part: "clock", pivot: [24, 44], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "bike-bell" },
    { part: "mark", verb: "spin", pivot: [35.6, 34.6], turns: 1, duration: 400, sfx: "sparkle", delay: 150 },
  ],
};
