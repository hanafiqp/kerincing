// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "usb-drive-lock", label: "USB drive lock", group: "Device actions", story: "Stick plugs in, lock snaps", color: "#FF7A59", accent: "#FFC83D",
  body: "metal", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g transform="rotate(35 24 24)">
    <rect x="18.5" y="8" width="11" height="13" rx="1.5" fill="#CBD3DD"/>
    <rect class="dt" x="20.5" y="13" width="2.5" height="2.5" fill="#8E99A7"/>
    <rect class="dt" x="25" y="13" width="2.5" height="2.5" fill="#8E99A7"/>
    <path class="sh" d="M15.5 19 A1 1 0 0 1 16.5 18 H31.5 A1 1 0 0 1 32.5 19 V38 A5 5 0 0 1 27.5 43 H20.5 A5 5 0 0 1 15.5 38 Z" fill="#D9573A" transform="translate(0 1.6)"/>
    <path d="M15.5 19 A1 1 0 0 1 16.5 18 H31.5 A1 1 0 0 1 32.5 19 V38 A5 5 0 0 1 27.5 43 H20.5 A5 5 0 0 1 15.5 38 Z" fill="#FF7A59"/>
    <circle cx="24" cy="27" r="2.6" fill="#FFD9CC"/>
    <circle data-part="led" cx="24" cy="27" r="2.6" fill="#FFE45C" opacity="0"/>
    <circle class="dt" cx="24" cy="38" r="1.8" fill="#D9573A"/>
    <g data-part="cap">
    <path class="sh" d="M20 5 H28 A3.5 3.5 0 0 1 31.5 8.5 V19 A1 1 0 0 1 30.5 20 H17.5 A1 1 0 0 1 16.5 19 V8.5 A3.5 3.5 0 0 1 20 5 Z" fill="#B0432A" transform="translate(0 1.4)"/>
    <path d="M20 5 H28 A3.5 3.5 0 0 1 31.5 8.5 V19 A1 1 0 0 1 30.5 20 H17.5 A1 1 0 0 1 16.5 19 V8.5 A3.5 3.5 0 0 1 20 5 Z" fill="#D9573A"/>
    <rect class="hl" x="19.5" y="8" width="4" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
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
    <g transform="rotate(35 24 24)">
    <rect x="18.5" y="8" width="11" height="13" rx="1.5"/>
    <rect class="ko dt" x="20.5" y="13" width="2.6" height="2.6"/>
    <rect class="ko dt" x="24.9" y="13" width="2.6" height="2.6"/>
    <rect class="gap" x="15.5" y="18" width="17" height="1"/>
    <path d="M15.5 19 A1 1 0 0 1 16.5 18 H31.5 A1 1 0 0 1 32.5 19 V38 A5 5 0 0 1 27.5 43 H20.5 A5 5 0 0 1 15.5 38 Z"/>
    <circle class="ko" cx="24" cy="27" r="2.6"/>
    <circle data-part="led" cx="24" cy="27" r="1.3" opacity="0"/>
    <circle class="ko dt" cx="24" cy="38" r="1.8"/>
    <g data-part="cap">
    <path class="gap" d="M20 5 H28 A3.5 3.5 0 0 1 31.5 8.5 V19 A1 1 0 0 1 30.5 20 H17.5 A1 1 0 0 1 16.5 19 V8.5 A3.5 3.5 0 0 1 20 5 Z"/>
    <path d="M20 5 H28 A3.5 3.5 0 0 1 31.5 8.5 V19 A1 1 0 0 1 30.5 20 H17.5 A1 1 0 0 1 16.5 19 V8.5 A3.5 3.5 0 0 1 20 5 Z"/>
    </g>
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
    <g transform="rotate(35 24 24)">
    <rect class="s lt" x="18.5" y="8" width="11" height="13" rx="1.5"/>
    <path class="s" d="M15.5 19 A1 1 0 0 1 16.5 18 H31.5 A1 1 0 0 1 32.5 19 V38 A5 5 0 0 1 27.5 43 H20.5 A5 5 0 0 1 15.5 38 Z"/>
    <circle class="s lt" cx="24" cy="27" r="2.6"/>
    <circle data-part="led" class="lit" cx="24" cy="27" r="2.6" opacity="0"/>
    <circle class="dot dt" cx="24" cy="38" r="1.2"/>
    <g data-part="cap">
    <path class="s" d="M20 5 H28 A3.5 3.5 0 0 1 31.5 8.5 V19 A1 1 0 0 1 30.5 20 H17.5 A1 1 0 0 1 16.5 19 V8.5 A3.5 3.5 0 0 1 20 5 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 1: [65, 6.2], 5: [2, 6.2] },
  parts: { base: null, led: "base", cap: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, 2.4], hold: 50, sfx: "click", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
