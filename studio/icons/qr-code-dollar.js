// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "qr-code-dollar", label: "QR code dollar", group: "Checkout actions", story: "Code scans, dollar chimes", color: "#10B981", accent: "#FFC83D",
  body: "ui", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z" fill="#0B8A60" transform="translate(0 2)"/>
    <path d="M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z" fill="#10B981"/>
    <rect x="9.5" y="9.5" width="29" height="29" rx="2.5" fill="#D1FAE5"/>
    <rect x="12" y="12" width="9" height="9" rx="2" fill="#10B981"/>
    <rect x="14.5" y="14.5" width="4" height="4" rx="1" fill="#D1FAE5"/>
    <rect data-part="f1" x="14.5" y="14.5" width="4" height="4" rx="1" fill="#FFD23F" opacity="0"/>
    <rect x="27" y="12" width="9" height="9" rx="2" fill="#10B981"/>
    <rect x="29.5" y="14.5" width="4" height="4" rx="1" fill="#D1FAE5"/>
    <rect data-part="f2" x="29.5" y="14.5" width="4" height="4" rx="1" fill="#FFD23F" opacity="0"/>
    <rect x="12" y="27" width="9" height="9" rx="2" fill="#10B981"/>
    <rect x="14.5" y="29.5" width="4" height="4" rx="1" fill="#D1FAE5"/>
    <rect data-part="f3" x="14.5" y="29.5" width="4" height="4" rx="1" fill="#FFD23F" opacity="0"/>
    <rect class="dt" x="28" y="28" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="32.5" y="28" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="28" y="32.5" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="32.5" y="32.5" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="23" y="13" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="23" y="18" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="13" y="23" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="18" y="23" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="23" y="23" width="3" height="3" rx=".8" fill="#10B981"/>
    <g data-part="beam">
    <rect data-part="beamGlow" x="8" y="10.5" width="32" height="2.4" rx="1.2" fill="#FF4D6D" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M37.88 31.57 Q38.32 31.26 38 30.82 L38 30.82 Q37.68 30.39 37.21 30.13 L37.1 30.06 Q36.51 29.74 35.84 29.69 L35.84 29.69 Q35.17 29.63 34.54 29.86 L34.54 29.86 Q33.91 30.09 33.44 30.56 L33.44 30.56 Q32.96 31.04 32.72 31.66 L32.72 31.66 Q32.49 32.29 32.53 32.96 L32.53 32.96 Q32.58 33.63 32.9 34.22 L32.9 34.22 Q33.22 34.81 33.75 35.21 L33.83 35.27 Q34.29 35.61 34.85 35.73 L35.15 35.8 Q35.41 35.86 35.68 35.88 L35.84 35.9 Q35.95 35.91 36.04 35.97 L36.04 35.97 Q36.13 36.04 36.19 36.14 L36.2 36.17 Q36.28 36.3 36.29 36.45 L36.29 36.45 Q36.3 36.6 36.24 36.74 L36.24 36.74 Q36.19 36.88 36.08 36.99 L36.08 36.99 Q35.98 37.09 35.84 37.15 L35.84 37.15 Q35.7 37.2 35.55 37.19 L35.55 37.19 Q35.4 37.17 35.27 37.1 L35.27 37.1 Q35.13 37.03 35.05 36.91 L34.97 36.8 Q34.8 36.57 34.57 36.74 L33.28 37.69 Q32.84 38.01 33.16 38.46 L33.16 38.46 Q33.49 38.9 33.97 39.16 L34.08 39.23 Q34.68 39.56 35.35 39.61 L35.35 39.61 Q36.03 39.67 36.67 39.43 L36.67 39.43 Q37.31 39.2 37.8 38.72 L37.8 38.72 Q38.28 38.24 38.52 37.6 L38.52 37.6 Q38.76 36.97 38.72 36.29 L38.72 36.29 Q38.67 35.61 38.34 35.01 L38.34 35.01 Q38.02 34.41 37.48 34 L37.3 33.87 Q36.87 33.55 36.33 33.5 L36.02 33.47 Q35.79 33.44 35.56 33.39 L35.46 33.37 Q35.33 33.34 35.22 33.26 L35.22 33.26 Q35.11 33.18 35.04 33.05 L35.04 33.05 Q34.97 32.93 34.96 32.79 L34.96 32.79 Q34.95 32.65 35 32.52 L35 32.52 Q35.05 32.39 35.15 32.3 L35.15 32.3 Q35.25 32.2 35.38 32.15 L35.38 32.15 Q35.51 32.1 35.65 32.11 L35.65 32.11 Q35.79 32.12 35.91 32.19 L35.91 32.19 Q36.03 32.26 36.11 32.37 L36.19 32.48 Q36.35 32.7 36.57 32.54 Z" fill="#fff"/>
    <path d="M34.88 29.6 Q34.38 29.6 34.38 30.1 L34.38 30.1 Q34.38 30.6 34.88 30.6 L36.32 30.6 Q36.82 30.6 36.82 30.1 L36.82 30.1 Q36.82 29.6 36.32 29.6 Z" fill="#fff"/>
    <path d="M34.88 38.6 Q34.38 38.6 34.38 39.1 L34.38 39.1 Q34.38 39.6 34.88 39.6 L36.32 39.6 Q36.82 39.6 36.82 39.1 L36.82 39.1 Q36.82 38.6 36.32 38.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z"/>
    <rect class="ko" x="9.5" y="9.5" width="29" height="29" rx="2.5"/>
    <rect x="12" y="12" width="9" height="9" rx="2"/>
    <rect class="ko" x="14.5" y="14.5" width="4" height="4" rx="1"/>
    <rect data-part="f1" x="14.5" y="14.5" width="4" height="4" rx="1" opacity="0"/>
    <rect x="27" y="12" width="9" height="9" rx="2"/>
    <rect class="ko" x="29.5" y="14.5" width="4" height="4" rx="1"/>
    <rect data-part="f2" x="29.5" y="14.5" width="4" height="4" rx="1" opacity="0"/>
    <rect x="12" y="27" width="9" height="9" rx="2"/>
    <rect class="ko" x="14.5" y="29.5" width="4" height="4" rx="1"/>
    <rect data-part="f3" x="14.5" y="29.5" width="4" height="4" rx="1" opacity="0"/>
    <rect class="dt" x="28" y="28" width="3" height="3" rx=".8"/>
    <rect class="dt" x="32.5" y="28" width="3" height="3" rx=".8"/>
    <rect class="dt" x="28" y="32.5" width="3" height="3" rx=".8"/>
    <rect class="dt" x="32.5" y="32.5" width="3" height="3" rx=".8"/>
    <rect class="dt" x="23" y="13" width="3" height="3" rx=".8"/>
    <rect class="dt" x="23" y="18" width="3" height="3" rx=".8"/>
    <rect class="dt" x="13" y="23" width="3" height="3" rx=".8"/>
    <rect class="dt" x="18" y="23" width="3" height="3" rx=".8"/>
    <rect class="dt" x="23" y="23" width="3" height="3" rx=".8"/>
    <g data-part="beam">
    <rect data-part="beamGlow" x="8" y="10.5" width="32" height="2.4" rx="1.2" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M37.88 31.57 Q38.32 31.26 38 30.82 L38 30.82 Q37.68 30.39 37.21 30.13 L37.1 30.06 Q36.51 29.74 35.84 29.69 L35.84 29.69 Q35.17 29.63 34.54 29.86 L34.54 29.86 Q33.91 30.09 33.44 30.56 L33.44 30.56 Q32.96 31.04 32.72 31.66 L32.72 31.66 Q32.49 32.29 32.53 32.96 L32.53 32.96 Q32.58 33.63 32.9 34.22 L32.9 34.22 Q33.22 34.81 33.75 35.21 L33.83 35.27 Q34.29 35.61 34.85 35.73 L35.15 35.8 Q35.41 35.86 35.68 35.88 L35.84 35.9 Q35.95 35.91 36.04 35.97 L36.04 35.97 Q36.13 36.04 36.19 36.14 L36.2 36.17 Q36.28 36.3 36.29 36.45 L36.29 36.45 Q36.3 36.6 36.24 36.74 L36.24 36.74 Q36.19 36.88 36.08 36.99 L36.08 36.99 Q35.98 37.09 35.84 37.15 L35.84 37.15 Q35.7 37.2 35.55 37.19 L35.55 37.19 Q35.4 37.17 35.27 37.1 L35.27 37.1 Q35.13 37.03 35.05 36.91 L34.97 36.8 Q34.8 36.57 34.57 36.74 L33.28 37.69 Q32.84 38.01 33.16 38.46 L33.16 38.46 Q33.49 38.9 33.97 39.16 L34.08 39.23 Q34.68 39.56 35.35 39.61 L35.35 39.61 Q36.03 39.67 36.67 39.43 L36.67 39.43 Q37.31 39.2 37.8 38.72 L37.8 38.72 Q38.28 38.24 38.52 37.6 L38.52 37.6 Q38.76 36.97 38.72 36.29 L38.72 36.29 Q38.67 35.61 38.34 35.01 L38.34 35.01 Q38.02 34.41 37.48 34 L37.3 33.87 Q36.87 33.55 36.33 33.5 L36.02 33.47 Q35.79 33.44 35.56 33.39 L35.46 33.37 Q35.33 33.34 35.22 33.26 L35.22 33.26 Q35.11 33.18 35.04 33.05 L35.04 33.05 Q34.97 32.93 34.96 32.79 L34.96 32.79 Q34.95 32.65 35 32.52 L35 32.52 Q35.05 32.39 35.15 32.3 L35.15 32.3 Q35.25 32.2 35.38 32.15 L35.38 32.15 Q35.51 32.1 35.65 32.11 L35.65 32.11 Q35.79 32.12 35.91 32.19 L35.91 32.19 Q36.03 32.26 36.11 32.37 L36.19 32.48 Q36.35 32.7 36.57 32.54 Z"/>
    <path class="ko" d="M34.88 29.6 Q34.38 29.6 34.38 30.1 L34.38 30.1 Q34.38 30.6 34.88 30.6 L36.32 30.6 Q36.82 30.6 36.82 30.1 L36.82 30.1 Q36.82 29.6 36.32 29.6 Z"/>
    <path class="ko" d="M34.88 38.6 Q34.38 38.6 34.38 39.1 L34.38 39.1 Q34.38 39.6 34.88 39.6 L36.32 39.6 Q36.82 39.6 36.82 39.1 L36.82 39.1 Q36.82 38.6 36.32 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s lt" d="M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z"/>
    <rect class="s" x="12" y="12" width="9" height="9" rx="2"/>
    <rect data-part="f1" class="lit" x="14.2" y="14.2" width="4.6" height="4.6" rx="1" opacity="0"/>
    <rect class="s" x="27" y="12" width="9" height="9" rx="2"/>
    <rect data-part="f2" class="lit" x="29.2" y="14.2" width="4.6" height="4.6" rx="1" opacity="0"/>
    <rect class="s" x="12" y="27" width="9" height="9" rx="2"/>
    <rect data-part="f3" class="lit" x="14.2" y="29.2" width="4.6" height="4.6" rx="1" opacity="0"/>
    <path class="dt" d="M29 29.5 H35 M29 34.5 H31 M23.5 14 V19.5 M14 24 H24"/>
    <g data-part="beam">
    <rect data-part="beamGlow" class="lit" x="8" y="10.5" width="32" height="2.4" rx="1.2" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M37.34 31.98 L36.86 31.32 L36.15 30.93 L35.34 30.87 L34.58 31.15 L34.01 31.72 L33.72 32.47 L33.78 33.28 L34.16 33.99 L34.81 34.48 L35.6 34.65 L36.41 34.73 L37.08 35.23 L37.47 35.96 L37.53 36.78 L37.24 37.56 L36.64 38.15 L35.86 38.43 L35.04 38.37 L34.31 37.96 L33.82 37.29 M35.6 29.6 L35.6 30.6 M35.6 38.6 L35.6 39.6"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { base: null, f1: "base", f2: "base", f3: "base", beam: "base", beamGlow: "beam", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "beep", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "coin", delay: 150 },
  ],
};
