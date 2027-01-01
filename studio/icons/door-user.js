// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "door-user", label: "Door user", group: "Room & key actions", story: "Someone knocks, face nods", color: "#2E7DD1", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [33.2, 7.4] },
  parts: { base: null, door: "base", mark: null, face: "mark" },
  motion: [
    { verb: "press", depth: 1.8, sfx: "knock", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
