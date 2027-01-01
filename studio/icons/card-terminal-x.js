// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "card-terminal-x", label: "Card terminal x", group: "Checkout actions", story: "Terminal wakes, x shakes no", color: "#6A63E8", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [39.2, 6.2], 2: [26, 7.3] },
  parts: { base: null, card: "base", ok: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "beep", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
