// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-terminal-settings", label: "Card terminal settings", group: "Checkout actions", story: "Terminal wakes, gear turns", color: "#6A63E8", accent: "#FFC83D",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#FFC83D"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [40.4, 6.2], 2: [26, 7.3] },
  parts: { base: null, card: "base", ok: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "beep", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
