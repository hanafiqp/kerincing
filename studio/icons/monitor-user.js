// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "monitor-user", label: "Monitor user", group: "Screens", story: "Screen wakes, face nods", color: "#8B5CF6", accent: "#20C997",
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 1: "M33.7 40.75 L14.3 40.75", 2: [39.8, 7.4], 3: [18.2, 6.7] },
  parts: { base: null, screenOn: "base", power: "base", led: "power", mark: null, face: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "beep", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
