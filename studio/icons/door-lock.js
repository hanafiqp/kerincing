// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "door-lock", label: "Door lock", group: "Room & key actions", story: "Someone knocks, lock snaps", color: "#2E7DD1", accent: "#FFC83D",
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
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [33.2, 7.4] },
  parts: { base: null, door: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.8, sfx: "knock", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
