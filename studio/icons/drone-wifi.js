// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "drone-wifi", label: "Drone wifi", group: "Device states", story: "Rotors spin up, waves pulse", color: "#3B82F6", accent: "#FFC83D", accent2: "#FFC940",
  body: "plastic", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="drone">
    <rect x="7" y="20.75" width="34" height="6.5" rx="3.25" transform="rotate(45 24 24)" fill="#2563C9"/>
    <rect x="7" y="20.75" width="34" height="6.5" rx="3.25" transform="rotate(-45 24 24)" fill="#2563C9"/>
    <rect class="sh" x="14.5" y="14.5" width="19" height="19" rx="5.5" fill="#2563C9" transform="translate(0 1.6)"/>
    <rect x="14.5" y="14.5" width="19" height="19" rx="5.5" fill="#3B82F6"/>
    <circle cx="24" cy="24" r="4" fill="#DCEAFF"/>
    <rect class="hl" x="18" y="16.6" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="prop1">
    <ellipse cx="12" cy="12" rx="8.5" ry="3" fill="#FFC940" transform="rotate(-45 12 12)"/>
    <circle class="dt" cx="12" cy="12" r="1.8" fill="#D99A1A"/>
    </g>
    <g data-part="prop2">
    <ellipse cx="36" cy="12" rx="8.5" ry="3" fill="#FFC940" transform="rotate(45 36 12)"/>
    <circle class="dt" cx="36" cy="12" r="1.8" fill="#D99A1A"/>
    </g>
    <g data-part="prop3">
    <ellipse cx="12" cy="36" rx="8.5" ry="3" fill="#FFC940" transform="rotate(45 12 36)"/>
    <circle class="dt" cx="12" cy="36" r="1.8" fill="#D99A1A"/>
    </g>
    <g data-part="prop4">
    <ellipse cx="36" cy="36" rx="8.5" ry="3" fill="#FFC940" transform="rotate(-45 36 36)"/>
    <circle class="dt" cx="36" cy="36" r="1.8" fill="#D99A1A"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.41 34.1 Q31.69 34.39 31.98 34.11 L32.01 34.08 Q32.27 33.83 32.56 33.62 L32.56 33.62 Q32.86 33.41 33.17 33.24 L33.17 33.24 Q33.49 33.07 33.83 32.95 L33.83 32.95 Q34.17 32.82 34.53 32.75 L34.53 32.75 Q34.88 32.67 35.24 32.65 L35.24 32.65 Q35.6 32.62 35.96 32.65 L35.96 32.65 Q36.32 32.67 36.67 32.75 L36.67 32.75 Q37.03 32.82 37.37 32.95 L37.37 32.95 Q37.71 33.07 38.03 33.24 L38.03 33.24 Q38.34 33.41 38.64 33.62 L38.64 33.62 Q38.93 33.83 39.19 34.08 L39.22 34.11 Q39.51 34.39 39.79 34.1 L40.86 32.99 Q41.2 32.64 40.85 32.3 L40.85 32.3 Q40.5 31.96 40.1 31.67 L40.07 31.65 Q39.64 31.34 39.17 31.09 L39.17 31.09 Q38.7 30.84 38.2 30.66 L38.2 30.66 Q37.7 30.47 37.18 30.36 L37.18 30.36 Q36.66 30.25 36.13 30.22 L36.13 30.22 Q35.6 30.18 35.07 30.22 L35.07 30.22 Q34.54 30.25 34.02 30.36 L34.02 30.36 Q33.5 30.47 33 30.66 L33 30.66 Q32.5 30.84 32.03 31.09 L32.03 31.09 Q31.56 31.34 31.13 31.65 L31.1 31.67 Q30.7 31.96 30.35 32.3 L30.35 32.3 Q30 32.64 30.34 32.99 Z" fill="#fff"/>
    <path d="M33.68 36.3 Q33.86 36.48 34.03 36.3 L34.07 36.27 Q34.2 36.13 34.36 36.02 L34.36 36.02 Q34.51 35.91 34.68 35.83 L34.68 35.83 Q34.86 35.75 35.04 35.7 L35.04 35.7 Q35.22 35.66 35.41 35.64 L35.41 35.64 Q35.6 35.62 35.79 35.64 L35.79 35.64 Q35.98 35.66 36.16 35.7 L36.16 35.7 Q36.34 35.75 36.52 35.83 L36.52 35.83 Q36.69 35.91 36.84 36.02 L36.84 36.02 Q37 36.13 37.13 36.27 L37.17 36.3 Q37.34 36.48 37.52 36.3 L38.82 35 Q39.07 34.75 38.82 34.51 L38.82 34.51 Q38.57 34.26 38.28 34.06 L38.24 34.03 Q37.91 33.8 37.55 33.63 L37.55 33.63 Q37.18 33.46 36.79 33.35 L36.79 33.35 Q36.4 33.25 36 33.21 L36 33.21 Q35.6 33.18 35.2 33.21 L35.2 33.21 Q34.8 33.25 34.41 33.35 L34.41 33.35 Q34.02 33.46 33.65 33.63 L33.65 33.63 Q33.29 33.8 32.96 34.03 L32.92 34.06 Q32.63 34.26 32.38 34.51 L32.38 34.51 Q32.13 34.75 32.38 35 Z" fill="#fff"/>
    <path d="M34.45 37.6 A1.15 1.15 0 1 0 36.75 37.6 A1.15 1.15 0 1 0 34.45 37.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="drone">
    <rect x="7" y="20.75" width="34" height="6.5" rx="3.25" transform="rotate(45 24 24)"/>
    <rect x="7" y="20.75" width="34" height="6.5" rx="3.25" transform="rotate(-45 24 24)"/>
    <rect x="14.5" y="14.5" width="19" height="19" rx="5.5"/>
    <circle class="ko" cx="24" cy="24" r="4"/>
    <g data-part="prop1">
    <ellipse class="gap" cx="12" cy="12" rx="8.5" ry="3" transform="rotate(-45 12 12)"/>
    <ellipse cx="12" cy="12" rx="8.5" ry="3" transform="rotate(-45 12 12)"/>
    </g>
    <g data-part="prop2">
    <ellipse class="gap" cx="36" cy="12" rx="8.5" ry="3" transform="rotate(45 36 12)"/>
    <ellipse cx="36" cy="12" rx="8.5" ry="3" transform="rotate(45 36 12)"/>
    </g>
    <g data-part="prop3">
    <ellipse class="gap" cx="12" cy="36" rx="8.5" ry="3" transform="rotate(45 12 36)"/>
    <ellipse cx="12" cy="36" rx="8.5" ry="3" transform="rotate(45 12 36)"/>
    </g>
    <g data-part="prop4">
    <ellipse class="gap" cx="36" cy="36" rx="8.5" ry="3" transform="rotate(-45 36 36)"/>
    <ellipse cx="36" cy="36" rx="8.5" ry="3" transform="rotate(-45 36 36)"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.41 34.1 Q31.69 34.39 31.98 34.11 L32.01 34.08 Q32.27 33.83 32.56 33.62 L32.56 33.62 Q32.86 33.41 33.17 33.24 L33.17 33.24 Q33.49 33.07 33.83 32.95 L33.83 32.95 Q34.17 32.82 34.53 32.75 L34.53 32.75 Q34.88 32.67 35.24 32.65 L35.24 32.65 Q35.6 32.62 35.96 32.65 L35.96 32.65 Q36.32 32.67 36.67 32.75 L36.67 32.75 Q37.03 32.82 37.37 32.95 L37.37 32.95 Q37.71 33.07 38.03 33.24 L38.03 33.24 Q38.34 33.41 38.64 33.62 L38.64 33.62 Q38.93 33.83 39.19 34.08 L39.22 34.11 Q39.51 34.39 39.79 34.1 L40.86 32.99 Q41.2 32.64 40.85 32.3 L40.85 32.3 Q40.5 31.96 40.1 31.67 L40.07 31.65 Q39.64 31.34 39.17 31.09 L39.17 31.09 Q38.7 30.84 38.2 30.66 L38.2 30.66 Q37.7 30.47 37.18 30.36 L37.18 30.36 Q36.66 30.25 36.13 30.22 L36.13 30.22 Q35.6 30.18 35.07 30.22 L35.07 30.22 Q34.54 30.25 34.02 30.36 L34.02 30.36 Q33.5 30.47 33 30.66 L33 30.66 Q32.5 30.84 32.03 31.09 L32.03 31.09 Q31.56 31.34 31.13 31.65 L31.1 31.67 Q30.7 31.96 30.35 32.3 L30.35 32.3 Q30 32.64 30.34 32.99 Z"/>
    <path class="ko" d="M33.68 36.3 Q33.86 36.48 34.03 36.3 L34.07 36.27 Q34.2 36.13 34.36 36.02 L34.36 36.02 Q34.51 35.91 34.68 35.83 L34.68 35.83 Q34.86 35.75 35.04 35.7 L35.04 35.7 Q35.22 35.66 35.41 35.64 L35.41 35.64 Q35.6 35.62 35.79 35.64 L35.79 35.64 Q35.98 35.66 36.16 35.7 L36.16 35.7 Q36.34 35.75 36.52 35.83 L36.52 35.83 Q36.69 35.91 36.84 36.02 L36.84 36.02 Q37 36.13 37.13 36.27 L37.17 36.3 Q37.34 36.48 37.52 36.3 L38.82 35 Q39.07 34.75 38.82 34.51 L38.82 34.51 Q38.57 34.26 38.28 34.06 L38.24 34.03 Q37.91 33.8 37.55 33.63 L37.55 33.63 Q37.18 33.46 36.79 33.35 L36.79 33.35 Q36.4 33.25 36 33.21 L36 33.21 Q35.6 33.18 35.2 33.21 L35.2 33.21 Q34.8 33.25 34.41 33.35 L34.41 33.35 Q34.02 33.46 33.65 33.63 L33.65 33.63 Q33.29 33.8 32.96 34.03 L32.92 34.06 Q32.63 34.26 32.38 34.51 L32.38 34.51 Q32.13 34.75 32.38 35 Z"/>
    <path class="ko" d="M34.45 37.6 A1.15 1.15 0 1 0 36.75 37.6 A1.15 1.15 0 1 0 34.45 37.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="drone">
    <rect class="s" x="7" y="20.75" width="34" height="6.5" rx="3.25" transform="rotate(45 24 24)"/>
    <rect class="s" x="7" y="20.75" width="34" height="6.5" rx="3.25" transform="rotate(-45 24 24)"/>
    <rect class="s" x="14.5" y="14.5" width="19" height="19" rx="5.5"/>
    <circle class="s lt" cx="24" cy="24" r="4"/>
    <g data-part="prop1">
    <ellipse class="s a2" cx="12" cy="12" rx="8.5" ry="3" transform="rotate(-45 12 12)"/>
    </g>
    <g data-part="prop2">
    <ellipse class="s a2" cx="36" cy="12" rx="8.5" ry="3" transform="rotate(45 36 12)"/>
    </g>
    <g data-part="prop3">
    <ellipse class="s a2" cx="12" cy="36" rx="8.5" ry="3" transform="rotate(45 12 36)"/>
    </g>
    <g data-part="prop4">
    <ellipse class="s a2" cx="36" cy="36" rx="8.5" ry="3" transform="rotate(-45 36 36)"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M30.84 33.52 L31.49 32.9 L32.21 32.37 L33 31.95 L33.84 31.65 L34.71 31.46 L35.6 31.4 L36.49 31.46 L37.36 31.65 L38.2 31.95 L38.99 32.37 L39.71 32.9 L40.36 33.52 M33 35.61 L33.41 35.2 L33.9 34.86 L34.44 34.61 L35.01 34.45 L35.6 34.4 L36.19 34.45 L36.76 34.61 L37.3 34.86 L37.79 35.2 L38.2 35.61"/>
    <circle class="dot" cx="35.6" cy="37.6" r="1.3"/>
    </g>`,
  pen: { 0: "M39.7 24 L8.3 24", 1: "M39.7 24 L8.3 24", 2: [0.8, 6.2], 4: "M19.2 11.95 L4.8 11.95", 5: "M43.2 11.95 L28.8 11.95", 6: "M19.2 35.95 L4.8 35.95", 7: "M43.2 35.95 L28.8 35.95", 8: [46.4, 6.2] },
  parts: { base: null, drone: "base", prop1: "drone", prop2: "drone", prop3: "drone", prop4: "drone", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.6], hold: 50, sfx: "rotor", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, origin: "50% 90%", beats: 2, gap: 170, sfx: "signal", delay: 150 },
  ],
};
