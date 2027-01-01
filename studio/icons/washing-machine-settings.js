// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "washing-machine-settings", label: "Washing machine settings", group: "Laundry & cleaning actions", story: "Drum turns, gear turns", color: "#4C6EF5", accent: "#B98CFF",
  body: "metal", size: 2.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="machine">
    <path class="sh" d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z" fill="#3451C9" transform="translate(0 1.5)"/>
    <path d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z" fill="#4C6EF5"/>
    <rect x="6" y="12.6" width="36" height="1.6" fill="#3451C9"/>
    <rect class="dt" x="17" y="7.6" width="9" height="2.2" rx="1.1" fill="#DCE4FF"/>
    <circle cx="35" cy="8.6" r="2.6" fill="#DCE4FF"/>
    <circle cx="12" cy="8.6" r="1.8" fill="#2B3A8C"/>
    <circle data-part="lamp" cx="12" cy="8.6" r="1.8" fill="#FFD23F" opacity="0"/>
    <path d="M12 28.5 A12 12 0 1 0 36 28.5 A12 12 0 1 0 12 28.5 Z" fill="#3451C9"/>
    <path d="M15.2 28.5 A8.8 8.8 0 1 0 32.8 28.5 A8.8 8.8 0 1 0 15.2 28.5 Z" fill="#CFEFFF"/>
    <g data-part="drum">
    <path d="M16.2 30 C18 36 28 36.5 31 31.5 C26.5 33.5 20.5 33.2 16.2 30 Z" fill="#FF6B9A"/>
    <path d="M31.8 27 C30 21 20 20.5 17 25.5 C21.5 23.5 27.5 23.8 31.8 27 Z" fill="#DCE4FF"/>
    </g>
    <rect class="dt" x="35.4" y="25.5" width="2" height="6" rx="1" fill="#DCE4FF"/>
    <rect class="hl" x="10" y="16.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="machine">
    <path d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <rect class="ko" x="6" y="12.6" width="36" height="1.8"/>
    <circle class="ko" cx="35" cy="8.6" r="2.4"/>
    <rect class="ko dt" x="17" y="7.6" width="9" height="2.2" rx="1.1"/>
    <circle class="ko" cx="12" cy="8.6" r="1.8"/>
    <circle data-part="lamp" class="lit" cx="12" cy="8.6" r="2.2" opacity="0"/>
    <path class="gap" d="M12 28.5 A12 12 0 1 0 36 28.5 A12 12 0 1 0 12 28.5 Z"/>
    <path d="M12 28.5 A12 12 0 1 0 36 28.5 A12 12 0 1 0 12 28.5 Z"/>
    <path class="ko" d="M15.2 28.5 A8.8 8.8 0 1 0 32.8 28.5 A8.8 8.8 0 1 0 15.2 28.5 Z"/>
    <g data-part="drum">
    <path d="M16.2 30 C18 36 28 36.5 31 31.5 C26.5 33.5 20.5 33.2 16.2 30 Z"/>
    <path d="M31.8 27 C30 21 20 20.5 17 25.5 C21.5 23.5 27.5 23.8 31.8 27 Z"/>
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
    <g data-part="machine">
    <path class="s" d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <path d="M6 13.5 H42"/>
    <circle class="s" cx="35" cy="8.6" r="2"/>
    <circle data-part="lamp" class="lit" cx="12" cy="8.6" r="2.4" opacity="0"/>
    <path class="s lt" d="M13 28.5 A11 11 0 1 0 35 28.5 A11 11 0 1 0 13 28.5 Z"/>
    <g data-part="drum">
    <path d="M17.5 30.5 C20 34.5 27 35 30 32"/>
    <path d="M30.5 26.5 C28 22.5 21 22 18 25"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [9.2, 7.4] },
  parts: { base: null, machine: "base", lamp: "machine", drum: "machine", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "motor", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
