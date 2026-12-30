// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pill-clock", label: "Pill clock", group: "Health actions", story: "Pill rolls, hands tick", color: "#FF6B6B", accent: "#B98CFF", accent2: "#FFD166",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 3: [0.8, 6.2], 4: [20.6, 6.2] },
  parts: { base: null, left: "base", right: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 9, cycles: 1, tone: "none", sfx: "rattle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
