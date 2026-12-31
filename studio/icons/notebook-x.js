// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "notebook-x", label: "Notebook x", group: "Reading & notes", story: "Pages flip, x shakes no", color: "#C98A55", accent: "#FF5263",
  body: "paper", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path data-part="inside" d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z" fill="#F7E4CC" opacity="0"/>
    <path d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z" fill="#FFFDF7"/>
    <rect class="dt" x="15" y="12" width="20" height="1.6" rx=".8" fill="#C9CED8"/>
    <rect class="dt" x="15" y="18" width="20" height="1.6" rx=".8" fill="#C9CED8"/>
    <rect class="dt" x="15" y="24" width="14" height="1.6" rx=".8" fill="#C9CED8"/>
    <g data-part="cover">
    <path class="sh" d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z" fill="#9A6236" transform="translate(0 1.6)"/>
    <path d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z" fill="#C98A55"/>
    <rect class="dt" x="33" y="5" width="2.6" height="38" fill="#9A6236"/>
    <rect x="17" y="12" width="13" height="7" rx="3" fill="#F7E4CC"/>
    <rect class="hl" x="16" y="23" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <path d="M7.8 8 H12.7 A1.3 1.3 0 0 1 12.7 10.6 H7.8 A1.3 1.3 0 0 1 7.8 8 Z M7.8 14.4 H12.7 A1.3 1.3 0 0 1 12.7 17 H7.8 A1.3 1.3 0 0 1 7.8 14.4 Z M7.8 20.8 H12.7 A1.3 1.3 0 0 1 12.7 23.400000000000002 H7.8 A1.3 1.3 0 0 1 7.8 20.8 Z M7.8 27.2 H12.7 A1.3 1.3 0 0 1 12.7 29.8 H7.8 A1.3 1.3 0 0 1 7.8 27.2 Z M7.8 33.6 H12.7 A1.3 1.3 0 0 1 12.7 36.2 H7.8 A1.3 1.3 0 0 1 7.8 33.6 Z M7.8 40 H12.7 A1.3 1.3 0 0 1 12.7 42.6 H7.8 A1.3 1.3 0 0 1 7.8 40 Z" fill="#5B6577"/>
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
    <g data-part="inside" opacity="0">
    <path class="gap" d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z"/>
    <path d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z"/>
    </g>
    <path d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z"/>
    <rect class="ko" x="14" y="8" width="23" height="32" rx="2.5"/>
    <rect class="dt" x="17" y="13" width="17" height="2" rx="1"/>
    <rect class="dt" x="17" y="19" width="12" height="2" rx="1"/>
    <g data-part="cover">
    <path class="gap" d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z"/>
    <path d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z"/>
    <rect class="ko" x="17" y="12" width="13" height="7" rx="3"/>
    <rect class="ko dt" x="33" y="5" width="2" height="38"/>
    </g>
    <path class="gap" d="M7.8 8 H12.7 A1.3 1.3 0 0 1 12.7 10.6 H7.8 A1.3 1.3 0 0 1 7.8 8 Z M7.8 14.4 H12.7 A1.3 1.3 0 0 1 12.7 17 H7.8 A1.3 1.3 0 0 1 7.8 14.4 Z M7.8 20.8 H12.7 A1.3 1.3 0 0 1 12.7 23.400000000000002 H7.8 A1.3 1.3 0 0 1 7.8 20.8 Z M7.8 27.2 H12.7 A1.3 1.3 0 0 1 12.7 29.8 H7.8 A1.3 1.3 0 0 1 7.8 27.2 Z M7.8 33.6 H12.7 A1.3 1.3 0 0 1 12.7 36.2 H7.8 A1.3 1.3 0 0 1 7.8 33.6 Z M7.8 40 H12.7 A1.3 1.3 0 0 1 12.7 42.6 H7.8 A1.3 1.3 0 0 1 7.8 40 Z"/>
    <path d="M7.8 8 H12.7 A1.3 1.3 0 0 1 12.7 10.6 H7.8 A1.3 1.3 0 0 1 7.8 8 Z M7.8 14.4 H12.7 A1.3 1.3 0 0 1 12.7 17 H7.8 A1.3 1.3 0 0 1 7.8 14.4 Z M7.8 20.8 H12.7 A1.3 1.3 0 0 1 12.7 23.400000000000002 H7.8 A1.3 1.3 0 0 1 7.8 20.8 Z M7.8 27.2 H12.7 A1.3 1.3 0 0 1 12.7 29.8 H7.8 A1.3 1.3 0 0 1 7.8 27.2 Z M7.8 33.6 H12.7 A1.3 1.3 0 0 1 12.7 36.2 H7.8 A1.3 1.3 0 0 1 7.8 33.6 Z M7.8 40 H12.7 A1.3 1.3 0 0 1 12.7 42.6 H7.8 A1.3 1.3 0 0 1 7.8 40 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="inside" class="s lt" d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z" opacity="0"/>
    <path class="s lt" d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z"/>
    <path class="dt" d="M16 13 H34 M16 19 H28"/>
    <g data-part="cover">
    <path class="s" d="M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z"/>
    <rect class="s lt" x="17" y="12" width="13" height="7" rx="3"/>
    </g>
    <path class="dot" d="M7.8 8 H12.7 A1.3 1.3 0 0 1 12.7 10.6 H7.8 A1.3 1.3 0 0 1 7.8 8 Z M7.8 14.4 H12.7 A1.3 1.3 0 0 1 12.7 17 H7.8 A1.3 1.3 0 0 1 7.8 14.4 Z M7.8 20.8 H12.7 A1.3 1.3 0 0 1 12.7 23.400000000000002 H7.8 A1.3 1.3 0 0 1 7.8 20.8 Z M7.8 27.2 H12.7 A1.3 1.3 0 0 1 12.7 29.8 H7.8 A1.3 1.3 0 0 1 7.8 27.2 Z M7.8 33.6 H12.7 A1.3 1.3 0 0 1 12.7 36.2 H7.8 A1.3 1.3 0 0 1 7.8 33.6 Z M7.8 40 H12.7 A1.3 1.3 0 0 1 12.7 42.6 H7.8 A1.3 1.3 0 0 1 7.8 40 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 6: [33.2, 6.2] },
  parts: { base: null, inside: "base", cover: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
