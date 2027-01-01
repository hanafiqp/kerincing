// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "drone-camera", label: "Drone camera", group: "Device states", story: "Rotors spin up, shutter snaps", color: "#3B82F6", accent: "#9B6BFF", accent2: "#FFC940",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#9B6BFF"/>
    <path d="M31 33.05 Q31 32 32.05 32 L32.7 32 Q33.1 32 33.32 31.66 L33.68 31.1 Q34 30.6 34.6 30.6 L36.6 30.6 Q37.2 30.6 37.52 31.1 L37.88 31.66 Q38.1 32 38.5 32 L39.15 32 Q40.2 32 40.2 33.05 L40.2 37.1 Q40.2 38.3 39 38.3 L32.2 38.3 Q31 38.3 31 37.1 Z M33.85 35.1 A1.75 1.75 0 1 0 37.35 35.1 A1.75 1.75 0 1 0 33.85 35.1 Z" fill="#fff"/>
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
    <path class="ko" d="M31 33.05 Q31 32 32.05 32 L32.7 32 Q33.1 32 33.32 31.66 L33.68 31.1 Q34 30.6 34.6 30.6 L36.6 30.6 Q37.2 30.6 37.52 31.1 L37.88 31.66 Q38.1 32 38.5 32 L39.15 32 Q40.2 32 40.2 33.05 L40.2 37.1 Q40.2 38.3 39 38.3 L32.2 38.3 Q31 38.3 31 37.1 Z M33.85 35.1 A1.75 1.75 0 1 0 37.35 35.1 A1.75 1.75 0 1 0 33.85 35.1 Z"/>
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
    <path class="s lt" d="M31 33.05 Q31 32 32.05 32 L32.7 32 Q33.1 32 33.32 31.66 L33.68 31.1 Q34 30.6 34.6 30.6 L36.6 30.6 Q37.2 30.6 37.52 31.1 L37.88 31.66 Q38.1 32 38.5 32 L39.15 32 Q40.2 32 40.2 33.05 L40.2 37.1 Q40.2 38.3 39 38.3 L32.2 38.3 Q31 38.3 31 37.1 Z"/>
    <path class="s" d="M33.85 35.1 A1.75 1.75 0 1 0 37.35 35.1 A1.75 1.75 0 1 0 33.85 35.1 Z"/>
    </g>`,
  pen: { 0: "M39.7 24 L8.3 24", 1: "M39.7 24 L8.3 24", 2: [0.8, 6.2], 4: "M19.2 11.95 L4.8 11.95", 5: "M43.2 11.95 L28.8 11.95", 6: "M19.2 35.95 L4.8 35.95", 7: "M43.2 35.95 L28.8 35.95", 8: [46.4, 6.2] },
  parts: { base: null, drone: "base", prop1: "drone", prop2: "drone", prop3: "drone", prop4: "drone", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.6], hold: 50, sfx: "rotor", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "shutter", delay: 150 },
  ],
};
