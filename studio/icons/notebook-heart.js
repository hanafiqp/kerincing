// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "notebook-heart", label: "Notebook heart", group: "Reading & notes", story: "Pages flip, heart beats", color: "#C98A55", accent: "#FF5C93",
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
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FF5C93"/>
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
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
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
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 6: [10.4, 6.2] },
  parts: { base: null, inside: "base", cover: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
