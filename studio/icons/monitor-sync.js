// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "monitor-sync", label: "Monitor sync", group: "Screens", story: "Screen wakes, arrows turn", color: "#8B5CF6", accent: "#16C1C8",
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
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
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
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 1: "M33.7 40.75 L14.3 40.75", 2: [39.8, 7.4], 3: [18.2, 6.7] },
  parts: { base: null, screenOn: "base", power: "base", led: "power", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "beep", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
