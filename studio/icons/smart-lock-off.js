// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smart-lock-off", label: "Smart lock off", group: "Room & key actions", story: "Bolt turns, line strikes it out", color: "#10B981", accent: "#FF5263", accent2: "#C9D2DE",
  body: "metal", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z" fill="#0A8C61" transform="translate(0 1.8)"/>
    <path d="M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z" fill="#10B981"/>
    <g data-part="pad">
    <rect x="14.5" y="8.5" width="13" height="15" rx="2.5" fill="#DDF8EC"/>
    <rect data-part="padGlow" x="14.5" y="8.5" width="13" height="15" rx="2.5" fill="#FFE066" opacity="0"/>
    <circle class="dt" cx="18" cy="13" r="1.7" fill="#0A8C61"/>
    <circle class="dt" cx="24" cy="13" r="1.7" fill="#0A8C61"/>
    <circle class="dt" cx="18" cy="19" r="1.7" fill="#0A8C61"/>
    <circle class="dt" cx="24" cy="19" r="1.7" fill="#0A8C61"/>
    </g>
    <g data-part="lever">
    <path class="sh" d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z" fill="#93A0B3" transform="translate(0 1.2)"/>
    <path d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z" fill="#C9D2DE"/>
    <path class="sh" d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z" fill="#93A0B3" transform="translate(0 1.2)"/>
    <path d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z" fill="#C9D2DE"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z"/>
    <g data-part="pad">
    <rect class="ko" x="14.5" y="8.5" width="13" height="15" rx="2.5"/>
    <rect data-part="padGlow" x="14.5" y="8.5" width="13" height="15" rx="2.5" opacity="0"/>
    <circle class="dt" cx="18" cy="13" r="1.7"/>
    <circle class="dt" cx="24" cy="13" r="1.7"/>
    <circle class="dt" cx="18" cy="19" r="1.7"/>
    <circle class="dt" cx="24" cy="19" r="1.7"/>
    </g>
    <g data-part="lever">
    <path class="gap" d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z"/>
    <path class="gap" d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z"/>
    <path d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z"/>
    <path d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M15 4 H27 A4 4 0 0 1 31 8 V40 A4 4 0 0 1 27 44 H15 A4 4 0 0 1 11 40 V8 A4 4 0 0 1 15 4 Z"/>
    <g data-part="pad">
    <rect class="s lt" x="14.5" y="8.5" width="13" height="15" rx="2.5"/>
    <rect data-part="padGlow" class="lit" x="14.5" y="8.5" width="13" height="15" rx="2.5" opacity="0"/>
    <circle class="dot dt" cx="18" cy="13" r="1.4"/>
    <circle class="dot dt" cx="24" cy="13" r="1.4"/>
    <circle class="dot dt" cx="18" cy="19" r="1.4"/>
    <circle class="dot dt" cx="24" cy="19" r="1.4"/>
    </g>
    <g data-part="lever">
    <path class="s a2" d="M21 31 H40 A3.5 3.5 0 0 1 43.5 34.5 V37.5 A2.5 2.5 0 0 1 38.5 37.5 V37 H21 Z"/>
    <path class="s a2" d="M19 28.5 H23 A3.5 3.5 0 0 1 26.5 32 V36 A3.5 3.5 0 0 1 23 39.5 H19 A3.5 3.5 0 0 1 15.5 36 V32 A3.5 3.5 0 0 1 19 28.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [20, 7.4], 9: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, pad: "base", padGlow: "pad", lever: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "latch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
