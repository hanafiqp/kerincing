// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-terminal-search", label: "Card terminal search", group: "Checkout actions", story: "Terminal wakes, lens looks round", color: "#6A63E8", accent: "#46C8FF",
  body: "plastic", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="card">
    <rect x="15" y="24" width="18" height="20" rx="2" fill="#F5B83D"/>
    <rect class="dt" x="15" y="37.5" width="18" height="2.4" fill="#D69419"/>
    </g>
    <path class="sh" d="M15 4 H33 A4 4 0 0 1 37 8 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V8 A4 4 0 0 1 15 4 Z" fill="#4B44C0" transform="translate(0 2)"/>
    <path d="M15 4 H33 A4 4 0 0 1 37 8 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V8 A4 4 0 0 1 15 4 Z" fill="#6A63E8"/>
    <rect class="hl" x="15" y="6" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect x="15" y="8.5" width="18" height="9.5" rx="2" fill="#DCDAFB"/>
    <g data-part="ok" opacity="0">
    <rect x="15" y="8.5" width="18" height="9.5" rx="2" fill="#3DD68C"/>
    <path d="M20.5 13.3 L23 15.7 L27.5 10.9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <rect class="dt" x="15.5" y="21.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    <rect class="dt" x="15.5" y="25.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    <rect class="dt" x="15.5" y="29.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    <rect class="dt" x="22" y="21.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    <rect class="dt" x="22" y="25.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    <rect class="dt" x="22" y="29.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    <rect class="dt" x="28.5" y="21.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    <rect class="dt" x="28.5" y="25.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    <rect class="dt" x="28.5" y="29.5" width="4" height="2.6" rx="1.2" fill="#DCDAFB" opacity=".85"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="card">
    <rect x="15" y="24" width="18" height="20" rx="3"/>
    <rect class="ko dt" x="15" y="37.5" width="18" height="2.4"/>
    </g>
    <path class="gap" d="M15 4 H33 A4 4 0 0 1 37 8 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V8 A4 4 0 0 1 15 4 Z"/>
    <path d="M15 4 H33 A4 4 0 0 1 37 8 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V8 A4 4 0 0 1 15 4 Z"/>
    <rect class="ko" x="15" y="8.5" width="18" height="9.5" rx="3"/>
    <g data-part="ok" opacity="0">
    <path d="M19.6 13.6 L21.2 12 L23 13.8 L26.8 10 L28.4 11.6 L23 17 Z"/>
    </g>
    <rect class="ko dt" x="15.5" y="21.5" width="4" height="2.6" rx="1.2"/>
    <rect class="ko dt" x="15.5" y="25.5" width="4" height="2.6" rx="1.2"/>
    <rect class="ko dt" x="15.5" y="29.5" width="4" height="2.6" rx="1.2"/>
    <rect class="ko dt" x="22" y="21.5" width="4" height="2.6" rx="1.2"/>
    <rect class="ko dt" x="22" y="25.5" width="4" height="2.6" rx="1.2"/>
    <rect class="ko dt" x="22" y="29.5" width="4" height="2.6" rx="1.2"/>
    <rect class="ko dt" x="28.5" y="21.5" width="4" height="2.6" rx="1.2"/>
    <rect class="ko dt" x="28.5" y="25.5" width="4" height="2.6" rx="1.2"/>
    <rect class="ko dt" x="28.5" y="29.5" width="4" height="2.6" rx="1.2"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="card">
    <rect class="s" x="15" y="24" width="18" height="20" rx="3"/>
    <path class="dt" d="M16 39 H32"/>
    </g>
    <path class="s" d="M15 4 H33 A4 4 0 0 1 37 8 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V8 A4 4 0 0 1 15 4 Z"/>
    <rect class="s lt" x="15.5" y="8.5" width="17" height="9.5" rx="3"/>
    <g data-part="ok" opacity="0">
    <path d="M20.5 13.3 L23 15.7 L27.5 10.9"/>
    </g>
    <path class="dt" d="M17 23 H31 M17 27 H31"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [36.8, 6.2], 2: [26, 7.3], 6: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, card: "base", ok: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "beep", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
