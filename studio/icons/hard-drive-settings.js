// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hard-drive-settings", label: "Hard drive settings", group: "Hardware", story: "Disk spins up, gear turns", color: "#A78BFA", accent: "#FFC83D", accent2: "#FFC94D",
  body: "metal", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M12 4 H36 A4 4 0 0 1 40 8 V40 A4 4 0 0 1 36 44 H12 A4 4 0 0 1 8 40 V8 A4 4 0 0 1 12 4 Z" fill="#7C5CD6" transform="translate(0 2)"/>
    <path d="M12 4 H36 A4 4 0 0 1 40 8 V40 A4 4 0 0 1 36 44 H12 A4 4 0 0 1 8 40 V8 A4 4 0 0 1 12 4 Z" fill="#A78BFA"/>
    <circle class="dt" cx="12.5" cy="39.5" r="1.4" fill="#7C5CD6"/>
    <circle class="dt" cx="35.5" cy="8.5" r="1.4" fill="#7C5CD6"/>
    <g data-part="platter">
    <circle cx="24" cy="20" r="12.5" fill="#EFE8FF"/>
    <path d="M16.5 17.3 A8 8 0 0 1 21.3 12.5" fill="none" stroke="#A78BFA" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="24" cy="20" r="3.2" fill="#7C5CD6"/>
    </g>
    <g data-part="arm">
    <rect x="19.7" y="28.95" width="18.1" height="4.6" rx="2.3" transform="rotate(62.53 28.75 31.25)" fill="#FFC94D"/>
    <circle cx="32" cy="37.5" r="3.3" fill="#FFC94D"/>
    <circle class="dt" cx="32" cy="37.5" r="1.3" fill="#D99A1A"/>
    </g>
    <rect class="hl" x="11" y="5.6" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#FFC83D"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M12 4 H36 A4 4 0 0 1 40 8 V40 A4 4 0 0 1 36 44 H12 A4 4 0 0 1 8 40 V8 A4 4 0 0 1 12 4 Z"/>
    <circle class="ko dt" cx="12.5" cy="39.5" r="1.4"/>
    <circle class="ko dt" cx="35.5" cy="8.5" r="1.4"/>
    <g data-part="platter">
    <circle class="ko" cx="24" cy="20" r="12.5"/>
    <path d="M15.6 17 A9 9 0 0 1 21 11.6 L21.6 13.9 A6.8 6.8 0 0 0 17.9 17.6 Z"/>
    <circle cx="24" cy="20" r="3.2"/>
    </g>
    <g data-part="arm">
    <rect class="gap" x="19.7" y="28.95" width="18.1" height="4.6" rx="2.3" transform="rotate(62.53 28.75 31.25)"/>
    <circle class="gap" cx="32" cy="37.5" r="3.3"/>
    <rect x="19.7" y="28.95" width="18.1" height="4.6" rx="2.3" transform="rotate(62.53 28.75 31.25)"/>
    <circle cx="32" cy="37.5" r="3.3"/>
    <circle class="ko dt" cx="32" cy="37.5" r="1.2"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M12 4 H36 A4 4 0 0 1 40 8 V40 A4 4 0 0 1 36 44 H12 A4 4 0 0 1 8 40 V8 A4 4 0 0 1 12 4 Z"/>
    <circle class="dot dt" cx="12.5" cy="39.5" r="1.2"/>
    <g data-part="platter">
    <circle class="s lt" cx="24" cy="20" r="12.5"/>
    <path d="M16.5 17.3 A8 8 0 0 1 21.3 12.5"/>
    <circle class="s" cx="24" cy="20" r="3.2"/>
    </g>
    <g data-part="arm">
    <rect class="s a2" x="19.7" y="28.95" width="18.1" height="4.6" rx="2.3" transform="rotate(62.53 28.75 31.25)"/>
    <circle class="s a2" cx="32" cy="37.5" r="3.3"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [32, 7.4], 5: "M36.5 31.25 L21 31.25" },
  parts: { base: null, platter: "base", arm: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "motor", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
