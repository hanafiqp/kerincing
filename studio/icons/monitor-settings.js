// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "monitor-settings", label: "Monitor settings", group: "Basic devices", story: "Screen wakes, gear turns", color: "#8B5CF6", accent: "#FFC83D",
  body: "plastic", size: 1.6,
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#FFC83D"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 1: "M33.7 40.75 L14.3 40.75", 2: [39.8, 7.4], 3: [18.2, 6.7] },
  parts: { base: null, screenOn: "base", power: "base", led: "power", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "touch", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
