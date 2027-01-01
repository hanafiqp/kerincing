// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "qr-code-edit", label: "Qr code edit", group: "Checkout actions", story: "Code scans, pencil scribbles", color: "#10B981", accent: "#FF8F4A",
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
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#FF8F4A"/>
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
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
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
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { base: null, f1: "base", f2: "base", f3: "base", beam: "base", beamGlow: "beam", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "beep", part: "base" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
