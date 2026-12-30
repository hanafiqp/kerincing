// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "monitor-code", label: "Monitor code", group: "Device actions", story: "Screen wakes, brackets type", color: "#8B5CF6", accent: "#FFC83D",
  body: "glass", size: 1.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="20.5" y="33" width="7" height="7" rx="2" fill="#6D3FD6"/>
    <path class="sh" d="M15.25 38.5 H32.75 A2.25 2.25 0 0 1 32.75 43 H15.25 A2.25 2.25 0 0 1 15.25 38.5 Z" fill="#6D3FD6" transform="translate(0 1.4)"/>
    <path d="M15.25 38.5 H32.75 A2.25 2.25 0 0 1 32.75 43 H15.25 A2.25 2.25 0 0 1 15.25 38.5 Z" fill="#8B5CF6"/>
    <path class="sh" d="M8 6 H40 A4 4 0 0 1 44 10 V31 A4 4 0 0 1 40 35 H8 A4 4 0 0 1 4 31 V10 A4 4 0 0 1 8 6 Z" fill="#6D3FD6" transform="translate(0 2)"/>
    <path d="M8 6 H40 A4 4 0 0 1 44 10 V31 A4 4 0 0 1 40 35 H8 A4 4 0 0 1 4 31 V10 A4 4 0 0 1 8 6 Z" fill="#8B5CF6"/>
    <rect x="7.5" y="9.5" width="33" height="17" rx="3" fill="#3B2A7A"/>
    <g data-part="screenOn" opacity="0">
    <rect x="7.5" y="9.5" width="33" height="17" rx="3" fill="#EDE5FF"/>
    <rect class="dt" x="11" y="13" width="13" height="2.4" rx="1.2" fill="#8B5CF6"/>
    <rect class="dt" x="11" y="18" width="20" height="2.4" rx="1.2" fill="#8B5CF6" opacity=".5"/>
    </g>
    <rect class="hl" x="10" y="11" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="power">
    <rect x="33.5" y="29.6" width="5" height="2.4" rx="1.2" fill="#EDE5FF"/>
    <rect data-part="led" x="33.5" y="29.6" width="5" height="2.4" rx="1.2" fill="#7CF2B0" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z" fill="#fff"/>
    <path d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z" fill="#fff"/>
    <path d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z" fill="#fff"/>
    <path d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect x="20.5" y="33" width="7" height="7" rx="2"/>
    <path d="M15.25 38.5 H32.75 A2.25 2.25 0 0 1 32.75 43 H15.25 A2.25 2.25 0 0 1 15.25 38.5 Z"/>
    <path d="M8 6 H40 A4 4 0 0 1 44 10 V31 A4 4 0 0 1 40 35 H8 A4 4 0 0 1 4 31 V10 A4 4 0 0 1 8 6 Z"/>
    <rect class="ko" x="7.5" y="9.5" width="33" height="17" rx="3"/>
    <g data-part="screenOn" opacity="0">
    <rect x="11" y="13" width="13" height="3" rx="1.5"/>
    <rect x="11" y="19" width="20" height="3" rx="1.5"/>
    </g>
    <g data-part="power">
    <rect class="ko" x="33.5" y="29.6" width="5" height="2.4" rx="1.2"/>
    <rect data-part="led" x="34.5" y="30.2" width="3" height="1.2" rx=".6" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z"/>
    <path class="ko" d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z"/>
    <path class="ko" d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z"/>
    <path class="ko" d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <rect class="s" x="20.5" y="33" width="7" height="7" rx="2"/>
    <path class="s" d="M15.25 38.5 H32.75 A2.25 2.25 0 0 1 32.75 43 H15.25 A2.25 2.25 0 0 1 15.25 38.5 Z"/>
    <path class="s" d="M8 6 H40 A4 4 0 0 1 44 10 V31 A4 4 0 0 1 40 35 H8 A4 4 0 0 1 4 31 V10 A4 4 0 0 1 8 6 Z"/>
    <rect class="s lt" x="7.5" y="9.5" width="33" height="17" rx="3"/>
    <g data-part="screenOn" opacity="0">
    <path d="M12 14 H22 M12 20 H29"/>
    </g>
    <g data-part="power">
    <path d="M34.5 30.8 H37.5"/>
    <rect data-part="led" class="lit" x="33.5" y="29.6" width="5" height="2.4" rx="1.2" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.7 31.7 L30.9 34.6 L33.7 37.5 M37.5 31.7 L40.3 34.6 L37.5 37.5"/>
    </g>`,
  pen: { 1: "M33.7 40.75 L14.3 40.75", 2: [39.8, 7.4], 3: [18.2, 6.7] },
  parts: { base: null, screenOn: "base", power: "base", led: "power", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "beep", part: "base" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
