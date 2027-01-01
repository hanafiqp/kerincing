// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "drone-settings", label: "Drone settings", group: "Device states", story: "Rotors spin up, gear turns", color: "#3B82F6", accent: "#B98CFF", accent2: "#FFC940",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: "M39.7 24 L8.3 24", 1: "M39.7 24 L8.3 24", 2: [0.8, 6.2], 4: "M19.2 11.95 L4.8 11.95", 5: "M43.2 11.95 L28.8 11.95", 6: "M19.2 35.95 L4.8 35.95", 7: "M43.2 35.95 L28.8 35.95" },
  parts: { base: null, drone: "base", prop1: "drone", prop2: "drone", prop3: "drone", prop4: "drone", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.6], hold: 50, sfx: "rotor", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
