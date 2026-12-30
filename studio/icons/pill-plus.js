// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pill-plus", label: "Pill plus", group: "Health actions", story: "Pill rolls, plus spins in", color: "#FF6B6B", accent: "#5B7CFF", accent2: "#FFD166",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 3: [0.8, 6.2], 4: [20.6, 6.2] },
  parts: { base: null, left: "base", right: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 9, cycles: 1, tone: "none", sfx: "rattle", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
