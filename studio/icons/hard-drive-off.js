// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hard-drive-off", label: "Hard drive off", group: "Device actions", story: "Disk spins up, line strikes it out", color: "#A78BFA", accent: "#FF5263", accent2: "#FFC94D",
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
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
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
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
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
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [32, 7.4], 5: "M36.5 31.25 L21 31.25", 7: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, platter: "base", arm: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "motor", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
