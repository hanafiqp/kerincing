// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "door-bell", label: "Door bell", group: "Room & key actions", story: "Someone knocks, bell rings", color: "#2E7DD1", accent: "#FFC83D",
  body: "wood", size: 3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M12 4 H36 A3 3 0 0 1 39 7 V44 H9 V7 A3 3 0 0 1 12 4 Z" fill="#133A69" transform="translate(0 1.5)"/>
    <path d="M12 4 H36 A3 3 0 0 1 39 7 V44 H9 V7 A3 3 0 0 1 12 4 Z" fill="#1B4F8C"/>
    <path d="M16 8 H32 A3 3 0 0 1 35 11 V44 H13 V11 A3 3 0 0 1 16 8 Z" fill="#FFE3A0"/>
    <rect class="dt" x="13" y="41" width="22" height="3" fill="#FFD06A"/>
    <g data-part="door">
    <path d="M16 8 H32 A3 3 0 0 1 35 11 V44 H13 V11 A3 3 0 0 1 16 8 Z" fill="#2E7DD1"/>
    <rect class="dt" x="16.5" y="11.5" width="15" height="10" rx="1.2" fill="#1F5DA6" opacity=".55"/>
    <rect class="dt" x="16.5" y="28.5" width="15" height="12" rx="1.2" fill="#1F5DA6" opacity=".55"/>
    <rect class="hl" x="17" y="13" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect x="25" y="23.5" width="7" height="3" rx="1.5" fill="#F5C24A"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M32.79 35.93 V33.63 A2.81 2.81 0 0 1 38.41 33.63 V35.93 L39.32 37 A.51 .51 0 0 1 38.94 37.84 H32.26 A.51 .51 0 0 1 31.88 37 Z" fill="#fff"/>
    <path d="M34.43 38.73 H36.77 A1.17 1.17 0 0 1 34.43 38.73 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M12 4 H36 A3 3 0 0 1 39 7 V44 H9 V7 A3 3 0 0 1 12 4 Z"/>
    <path class="ko" d="M16 8 H32 A3 3 0 0 1 35 11 V44 H13 V11 A3 3 0 0 1 16 8 Z"/>
    <g data-part="door">
    <path class="gap" d="M16 8 H32 A3 3 0 0 1 35 11 V44 H13 V11 A3 3 0 0 1 16 8 Z"/>
    <path d="M16 8 H32 A3 3 0 0 1 35 11 V44 H13 V11 A3 3 0 0 1 16 8 Z"/>
    <rect class="ko dt" x="17" y="12" width="14" height="8" rx="1.2"/>
    <rect class="ko dt" x="17" y="30" width="14" height="10" rx="1.2"/>
    <rect class="ko" x="25" y="23.5" width="7" height="3" rx="1.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.79 35.93 V33.63 A2.81 2.81 0 0 1 38.41 33.63 V35.93 L39.32 37 A.51 .51 0 0 1 38.94 37.84 H32.26 A.51 .51 0 0 1 31.88 37 Z"/>
    <path class="ko" d="M34.43 38.73 H36.77 A1.17 1.17 0 0 1 34.43 38.73 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M11 3.5 H37 A3.5 3.5 0 0 1 40.5 7 V44 H7.5 V7 A3.5 3.5 0 0 1 11 3.5 Z"/>
    <path d="M4.5 44 H43.5"/>
    <path class="s lt" d="M16 8 H32 A3 3 0 0 1 35 11 V44 H13 V11 A3 3 0 0 1 16 8 Z"/>
    <g data-part="door">
    <path class="s" d="M16 8 H32 A3 3 0 0 1 35 11 V44 H13 V11 A3 3 0 0 1 16 8 Z"/>
    <path class="dt" d="M18 14 H30"/>
    <path d="M26.5 25 H30.5"/>
    <circle class="dot" cx="28.5" cy="29" r="1"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.79 35.93 V33.63 A2.81 2.81 0 0 1 38.41 33.63 V35.93 L39.32 37 A.51 .51 0 0 1 38.94 37.84 H32.26 A.51 .51 0 0 1 31.88 37 Z"/>
    <path class="s lt" d="M34.43 38.73 H36.77 A1.17 1.17 0 0 1 34.43 38.73 Z"/>
    </g>`,
  pen: { 0: [33.2, 7.4] },
  parts: { base: null, door: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "knock", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150 },
  ],
};
