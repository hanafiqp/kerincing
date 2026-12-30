// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pill-off", label: "Pill off", group: "Health actions", story: "Pill rolls, line strikes it out", color: "#FF6B6B", accent: "#FFC83D", accent2: "#FFD166",
  body: "plastic", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g transform="rotate(-35 24 24)">
    <circle class="dt" cx="22" cy="21.5" r="1.4" fill="#E0A92E"/>
    <circle class="dt" cx="25.5" cy="24" r="1.4" fill="#E0A92E"/>
    <circle class="dt" cx="22.5" cy="27" r="1.4" fill="#E0A92E"/>
    <g data-part="left">
    <path class="sh" d="M11.5 17.5 H24.5 V30.5 H11.5 A6.5 6.5 0 0 1 11.5 17.5 Z" fill="#D94848" transform="translate(0 1.6)"/>
    <path d="M11.5 17.5 H24.5 V30.5 H11.5 A6.5 6.5 0 0 1 11.5 17.5 Z" fill="#FF6B6B"/>
    <rect class="hl" x="10" y="20" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M23.5 17.5 H36.5 A6.5 6.5 0 0 1 36.5 30.5 H23.5 Z" fill="#E0A92E" transform="translate(0 1.6)"/>
    <path d="M23.5 17.5 H36.5 A6.5 6.5 0 0 1 36.5 30.5 H23.5 Z" fill="#FFD166"/>
    <rect class="hl" x="26" y="20" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g transform="rotate(-35 24 24)">
    <circle class="dt" cx="22" cy="21.5" r="1.4"/>
    <circle class="dt" cx="25.5" cy="24" r="1.4"/>
    <circle class="dt" cx="22.5" cy="27" r="1.4"/>
    <g data-part="left">
    <path d="M11.5 17.5 H24.5 V30.5 H11.5 A6.5 6.5 0 0 1 11.5 17.5 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M23.5 17.5 H36.5 A6.5 6.5 0 0 1 36.5 30.5 H23.5 Z"/>
    <path d="M23.5 17.5 H36.5 A6.5 6.5 0 0 1 36.5 30.5 H23.5 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g transform="rotate(-35 24 24)">
    <circle class="dot dt" cx="22" cy="21.5" r="1.4"/>
    <circle class="dot dt" cx="25.5" cy="24" r="1.4"/>
    <circle class="dot dt" cx="22.5" cy="27" r="1.4"/>
    <g data-part="left">
    <path class="s" d="M11.5 17.5 H24.5 V30.5 H11.5 A6.5 6.5 0 0 1 11.5 17.5 Z"/>
    </g>
    <g data-part="right">
    <path class="s a2" d="M23.5 17.5 H36.5 A6.5 6.5 0 0 1 36.5 30.5 H23.5 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 3: [0.2, 6.2], 4: [20.6, 6.2], 5: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, left: "base", right: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 9, cycles: 1, tone: "none", sfx: "rattle", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
