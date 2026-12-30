// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "thermometer-plus", label: "Thermometer plus", group: "Health actions", story: "Mercury climbs, plus spins in", color: "#F0464E", accent: "#5B7CFF",
  body: "glass", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="thermo">
    <path class="sh" d="M17.5 28.78 V10.5 A6.5 6.5 0 0 1 30.5 10.5 V28.78 A9 9 0 1 1 17.5 28.78 Z" fill="#F2B9B3" transform="translate(0 1.5)"/>
    <path d="M17.5 28.78 V10.5 A6.5 6.5 0 0 1 30.5 10.5 V28.78 A9 9 0 1 1 17.5 28.78 Z" fill="#FFF1EF"/>
    <path data-part="mercury" d="M21.5 16.5 A2.5 2.5 0 0 1 26.5 16.5 V33 H21.5 Z" fill="#F0464E"/>
    <path d="M18.5 35 A5.5 5.5 0 1 0 29.5 35 A5.5 5.5 0 1 0 18.5 35 Z" fill="#F0464E"/>
    <path class="hl" d="M20.2 10.5 V24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
    <path class="dt" d="M33 12 H36 M33 17 H35 M33 22 H36" fill="none" stroke="#C2262F" stroke-width="1.6" stroke-linecap="round"/>
    </g>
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
    <g data-part="thermo">
    <path d="M17.5 28.78 V10.5 A6.5 6.5 0 0 1 30.5 10.5 V28.78 A9 9 0 1 1 17.5 28.78 Z"/>
    <path class="ko" d="M20.5 11.5 A3.5 3.5 0 0 1 27.5 11.5 V30 H20.5 Z"/>
    <path data-part="mercury" d="M22 16.5 A2 2 0 0 1 26 16.5 V33 H22 Z"/>
    <path class="dt" d="M33 11.2 H36 V12.8 H33 Z M33 16.2 H35 V17.8 H33 Z M33 21.2 H36 V22.8 H33 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="thermo">
    <path class="s lt" d="M17.5 28.78 V10.5 A6.5 6.5 0 0 1 30.5 10.5 V28.78 A9 9 0 1 1 17.5 28.78 Z"/>
    <path data-part="mercury" class="s" d="M21.5 16.5 A2.5 2.5 0 0 1 26.5 16.5 V33 H21.5 Z"/>
    <path class="s" d="M18.5 35 A5.5 5.5 0 1 0 29.5 35 A5.5 5.5 0 1 0 18.5 35 Z"/>
    <path class="dt" d="M33 12 H36 M33 17 H35 M33 22 H36"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: [40.4, 6.9], 1: "M24 15.3 L24 31.7", 4: [46.4, 5.6] },
  parts: { base: null, thermo: "base", mercury: "thermo", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "bubble", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
