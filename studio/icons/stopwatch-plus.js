// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stopwatch-plus", label: "Stopwatch plus", group: "Clocks & alarms", story: "Button clicks, plus spins in", color: "#FF8A3D", accent: "#5B7CFF",
  body: "metal", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="33" y="12.8" width="5.5" height="4.6" rx="1.6" transform="rotate(45 35.75 15.1)" fill="#D9661C"/>
    <g data-part="crown">
    <rect x="21.5" y="7" width="5" height="7" rx="1" fill="#D9661C"/>
    <path class="sh" d="M19 4 H29 A2.5 2.5 0 0 1 29 9 H19 A2.5 2.5 0 0 1 19 4 Z" fill="#D9661C" transform="translate(0 1.2)"/>
    <path d="M19 4 H29 A2.5 2.5 0 0 1 29 9 H19 A2.5 2.5 0 0 1 19 4 Z" fill="#FF8A3D"/>
    </g>
    <path class="sh" d="M9 27.5 A15 15 0 1 0 39 27.5 A15 15 0 1 0 9 27.5 Z" fill="#D9661C" transform="translate(0 2)"/>
    <path d="M9 27.5 A15 15 0 1 0 39 27.5 A15 15 0 1 0 9 27.5 Z" fill="#FF8A3D"/>
    <path d="M13 27.5 A11 11 0 1 0 35 27.5 A11 11 0 1 0 13 27.5 Z" fill="#FFE9D6"/>
    <rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" fill="#D9661C" transform="rotate(0 24 27.5)"/>
    <rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" fill="#D9661C" transform="rotate(90 24 27.5)"/>
    <rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" fill="#D9661C" transform="rotate(180 24 27.5)"/>
    <rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" fill="#D9661C" transform="rotate(270 24 27.5)"/>
    <path class="hl" d="M14.6 24 A9.6 9.6 0 0 1 19.5 18.6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>
    <path data-part="hand" d="M24 27.5 V18.8" stroke="#7A2E0E" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24" cy="27.5" r="2.4" fill="#FF8A3D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect x="33" y="12.8" width="5.5" height="4.6" rx="1.6" transform="rotate(45 35.75 15.1)"/>
    <g data-part="crown">
    <rect x="21.5" y="7" width="5" height="7" rx="1"/>
    <path class="gap" d="M19 4 H29 A2.5 2.5 0 0 1 29 9 H19 A2.5 2.5 0 0 1 19 4 Z"/>
    <path d="M19 4 H29 A2.5 2.5 0 0 1 29 9 H19 A2.5 2.5 0 0 1 19 4 Z"/>
    </g>
    <path class="gap" d="M9 27.5 A15 15 0 1 0 39 27.5 A15 15 0 1 0 9 27.5 Z"/>
    <path d="M9 27.5 A15 15 0 1 0 39 27.5 A15 15 0 1 0 9 27.5 Z"/>
    <path class="ko" d="M13 27.5 A11 11 0 1 0 35 27.5 A11 11 0 1 0 13 27.5 Z"/>
    <rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" transform="rotate(0 24 27.5)"/>
    <rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" transform="rotate(90 24 27.5)"/>
    <rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" transform="rotate(180 24 27.5)"/>
    <rect class="dt" x="23" y="17.6" width="2" height="2.8" rx="1" transform="rotate(270 24 27.5)"/>
    <rect data-part="hand" x="22.8" y="18.4" width="2.4" height="10.3" rx="1.2"/>
    <circle cx="24" cy="27.5" r="2.4"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <rect class="s" x="33" y="12.8" width="5.5" height="4.6" rx="1.6" transform="rotate(45 35.75 15.1)"/>
    <g data-part="crown">
    <rect class="s" x="21.5" y="7" width="5" height="7" rx="1"/>
    <path class="s" d="M19 4 H29 A2.5 2.5 0 0 1 29 9 H19 A2.5 2.5 0 0 1 19 4 Z"/>
    </g>
    <path class="s" d="M9 27.5 A15 15 0 1 0 39 27.5 A15 15 0 1 0 9 27.5 Z"/>
    <path class="s lt" d="M13 27.5 A11 11 0 1 0 35 27.5 A11 11 0 1 0 13 27.5 Z"/>
    <path class="dt" d="M24 19 V20.5 M32.5 27.5 H31 M24 36 V34.5 M15.5 27.5 H17"/>
    <path data-part="hand" d="M24 27.5 V19.5"/>
    <circle class="dot" cx="24" cy="27.5" r="2"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 2: "M30.2 6.5 L17.8 6.5", 3: [81.2, 6.7], 4: 0 },
  parts: { base: null, crown: "base", hand: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "click", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
