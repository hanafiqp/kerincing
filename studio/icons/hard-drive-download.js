// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hard-drive-download", label: "Hard drive download", group: "Device actions", story: "Disk spins up, arrow drops in", color: "#A78BFA", accent: "#2FC274", accent2: "#FFC94D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z" fill="#fff"/>
    <path d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z" fill="#fff"/>
    <path d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z"/>
    <path class="ko" d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z"/>
    <path class="ko" d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 38.2 M32.4 35.3 L35.6 38.4 M38.8 35.3 L35.6 38.4"/>
    </g>`,
  pen: { 0: [32, 7.4], 5: "M36.5 31.25 L21 31.25" },
  parts: { base: null, platter: "base", arm: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "motor", part: "base" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
