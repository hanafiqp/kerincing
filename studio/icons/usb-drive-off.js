// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "usb-drive-off", label: "Usb drive off", group: "Device actions", story: "Stick plugs in, line strikes it out", color: "#FF7A59", accent: "#FFC83D",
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
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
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
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 1: [30.2, 6.2], 5: [2, 6.2], 6: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, led: "base", cap: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2.4], hold: 50, sfx: "click", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
