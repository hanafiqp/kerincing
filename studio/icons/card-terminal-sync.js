// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-terminal-sync", label: "Card terminal sync", group: "Checkout actions", story: "Terminal wakes, arrows turn", color: "#6A63E8", accent: "#16C1C8",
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
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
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
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 0: [39.2, 6.2], 2: [26, 7.3] },
  parts: { base: null, card: "base", ok: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "beep", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
