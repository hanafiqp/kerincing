// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "drone-user", label: "Drone user", group: "Device states", story: "Rotors spin up, face nods", color: "#3B82F6", accent: "#20C997", accent2: "#FFC940",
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: "M39.7 24 L8.3 24", 1: "M39.7 24 L8.3 24", 2: [0.8, 6.2], 4: "M19.2 11.95 L4.8 11.95", 5: "M43.2 11.95 L28.8 11.95", 6: "M19.2 35.95 L4.8 35.95", 7: "M43.2 35.95 L28.8 35.95" },
  parts: { base: null, drone: "base", prop1: "drone", prop2: "drone", prop3: "drone", prop4: "drone", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.6], hold: 50, sfx: "rotor", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
