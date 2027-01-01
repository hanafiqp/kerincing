// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-clock", label: "Table clock", group: "Chart actions", story: "Rows line up, hands tick", color: "#3B82F6", accent: "#B98CFF",
  body: "ui", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z" fill="#2461C2" transform="translate(0 1.8)"/>
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z" fill="#F3F8FF"/>
    <rect data-part="r1" x="6" y="18.7" width="36" height="8.6" rx="1.6" fill="#FFD65C" opacity="0"/>
    <rect data-part="r2" x="6" y="30.7" width="36" height="8.6" rx="1.6" fill="#FFD65C" opacity="0"/>
    <path d="M17.5 17 V41 M30.5 17 V41 M4 29 H44" fill="none" stroke="#A9C8F7" stroke-width="2"/>
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V17 H4 V11 A4 4 0 0 1 8 7 Z" fill="#3B82F6"/>
    <rect class="hl" x="9" y="9" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z"/>
    <rect class="ko" x="7.4" y="18.9" width="8.8" height="8.8" rx="1.4"/>
    <rect class="ko" x="18.8" y="18.9" width="10.4" height="8.8" rx="1.4"/>
    <rect class="ko" x="31.8" y="18.9" width="8.8" height="8.8" rx="1.4"/>
    <rect class="ko" x="7.4" y="30.3" width="8.8" height="7.3" rx="1.4"/>
    <rect class="ko" x="18.8" y="30.3" width="10.4" height="7.3" rx="1.4"/>
    <rect class="ko" x="31.8" y="30.3" width="8.8" height="7.3" rx="1.4"/>
    <g data-part="r1" opacity="0">
    <rect x="9.3" y="21.3" width="29.4" height="4" rx="2"/>
    </g>
    <g data-part="r2" opacity="0">
    <rect x="9.3" y="32" width="29.4" height="4" rx="2"/>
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
    <path class="s lt" d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z"/>
    <rect data-part="r1" class="lit" x="6" y="18.7" width="36" height="8.6" rx="1.6" opacity="0"/>
    <rect data-part="r2" class="lit" x="6" y="30.7" width="36" height="8.6" rx="1.6" opacity="0"/>
    <path d="M17.5 17 V41 M30.5 17 V41 M4 29 H44"/>
    <path class="s" d="M8 7 H40 A4 4 0 0 1 44 11 V17 H4 V11 A4 4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [99.2, 7.4] },
  parts: { base: null, r1: "base", r2: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "rows", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
