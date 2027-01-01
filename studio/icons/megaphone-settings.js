// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "megaphone-settings", label: "Megaphone settings", group: "Tool actions", story: "Crowd listens, gear turns", color: "#FF5A5F", accent: "#B98CFF", accent2: "#FFC940",
  body: "plastic", size: 0.7,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path data-part="w1" opacity="0" d="M39.06 18.97 A9.5 9.5 0 0 1 39.06 29.03" fill="none" stroke="#D63A40" stroke-width="2.6" stroke-linecap="round"/>
    <path data-part="w2" opacity="0" d="M42.45 16.85 A13.5 13.5 0 0 1 42.45 31.15" fill="none" stroke="#D63A40" stroke-width="2.6" stroke-linecap="round"/>
    <g data-part="mega">
    <path class="sh" d="M13.5 28 H21 L19.6 39.5 A2.6 2.6 0 0 1 17 41.8 H15.6 A2.4 2.4 0 0 1 13.2 39.2 Z" fill="#D99E14" transform="translate(0 1.2)"/>
    <path d="M13.5 28 H21 L19.6 39.5 A2.6 2.6 0 0 1 17 41.8 H15.6 A2.4 2.4 0 0 1 13.2 39.2 Z" fill="#FFC940"/>
    <g data-part="trigger">
    <rect x="22.4" y="31" width="3.4" height="6.5" rx="1.7" fill="#D99E14"/>
    </g>
    <path d="M7 18.5 H10 V29.5 H7 A2.5 2.5 0 0 1 4.5 27 V21 A2.5 2.5 0 0 1 7 18.5 Z" fill="#D63A40"/>
    <path class="sh" d="M9.5 18 L30.5 8.6 Q33 7.6 33 10.4 V37.6 Q33 40.4 30.5 39.4 L9.5 30 Z" fill="#D63A40" transform="translate(0 1.6)"/>
    <path d="M9.5 18 L30.5 8.6 Q33 7.6 33 10.4 V37.6 Q33 40.4 30.5 39.4 L9.5 30 Z" fill="#FF5A5F"/>
    <rect x="31" y="7" width="6" height="34" rx="3" fill="#FFE1E2"/>
    <rect class="dt" x="33.5" y="10" width="2" height="28" rx="1" fill="#D63A40" opacity=".35"/>
    <rect class="hl" x="13" y="18.5" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path data-part="w1" opacity="0" d="M40.16 18.28 A10.8 10.8 0 0 1 40.16 29.72 L37.95 28.35 A8.2 8.2 0 0 0 37.95 19.65 Z"/>
    <path data-part="w2" opacity="0" d="M43.55 16.16 A14.8 14.8 0 0 1 43.55 31.84 L41.35 30.47 A12.2 12.2 0 0 0 41.35 17.53 Z"/>
    <g data-part="mega">
    <path d="M13.5 28 H21 L19.6 39.5 A2.6 2.6 0 0 1 17 41.8 H15.6 A2.4 2.4 0 0 1 13.2 39.2 Z"/>
    <rect data-part="trigger" x="22.4" y="31" width="3.4" height="6.5" rx="1.7"/>
    <path d="M7 18.5 H10 V29.5 H7 A2.5 2.5 0 0 1 4.5 27 V21 A2.5 2.5 0 0 1 7 18.5 Z"/>
    <path class="gap" d="M9.5 18 L30.5 8.6 Q33 7.6 33 10.4 V37.6 Q33 40.4 30.5 39.4 L9.5 30 Z"/>
    <path d="M9.5 18 L30.5 8.6 Q33 7.6 33 10.4 V37.6 Q33 40.4 30.5 39.4 L9.5 30 Z"/>
    <rect class="gap" x="31" y="7" width="6" height="34" rx="3"/>
    <rect x="31" y="7" width="6" height="34" rx="3"/>
    <rect class="ko dt" x="33" y="11" width="2" height="26" rx="1"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="w1" opacity="0" d="M39.06 18.97 A9.5 9.5 0 0 1 39.06 29.03"/>
    <path data-part="w2" opacity="0" d="M42.45 16.85 A13.5 13.5 0 0 1 42.45 31.15"/>
    <g data-part="mega">
    <path class="s a2" d="M13.5 28 H21 L19.6 39.5 A2.6 2.6 0 0 1 17 41.8 H15.6 A2.4 2.4 0 0 1 13.2 39.2 Z"/>
    <rect data-part="trigger" class="s a2" x="22.4" y="31" width="3.4" height="6.5" rx="1.7"/>
    <path class="s" d="M7 18.5 H10 V29.5 H7 A2.5 2.5 0 0 1 4.5 27 V21 A2.5 2.5 0 0 1 7 18.5 Z"/>
    <path class="s" d="M9.5 18 L30.5 8.6 Q33 7.6 33 10.4 V37.6 Q33 40.4 30.5 39.4 L9.5 30 Z"/>
    <rect class="s lt" x="31" y="7" width="6" height="34" rx="3"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 3: "M24.1 32.3 L24.1 36.2", 5: [12.8, 6.7], 6: "M34 8.3 L34 39.7" },
  parts: { base: null, w1: "base", w2: "base", mega: "base", trigger: "mega", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
