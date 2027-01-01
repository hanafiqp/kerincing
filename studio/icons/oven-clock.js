// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "oven-clock", label: "Oven clock", group: "Kitchen & dining actions", story: "Oven is ready, hands tick", color: "#7F97D8", accent: "#B98CFF",
  body: "metal", size: 2.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect class="dt" x="9" y="42" width="5" height="2.5" rx="1" fill="#3D4B67"/>
    <rect class="dt" x="34" y="42" width="5" height="2.5" rx="1" fill="#3D4B67"/>
    <path class="sh" d="M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z" fill="#3D4B67" transform="translate(0 1.8)"/>
    <path d="M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z" fill="#5A6B8C"/>
    <circle class="dt" cx="22" cy="11.5" r="2.4" fill="#DCE4F2"/>
    <circle class="dt" cx="28.5" cy="11.5" r="2.4" fill="#DCE4F2"/>
    <rect class="dt" x="32.5" y="9.5" width="6" height="4" rx="1" fill="#262D3D"/>
    <rect class="dt" x="6" y="15.6" width="36" height="1.2" fill="#3D4B67"/>
    <path data-part="knob" d="M14 6.9 L16.3 9.2 A3.2 3.2 0 1 1 11.7 9.2 Z" fill="#DCE4F2"/>
    <rect x="12" y="18" width="24" height="3" rx="1.5" fill="#DCE4F2"/>
    <rect x="11" y="25" width="26" height="12" rx="2.5" fill="#262D3D"/>
    <rect data-part="heat" x="11" y="25" width="26" height="12" rx="2.5" fill="#FF8A3D" opacity="0"/>
    <rect class="dt" x="13.5" y="32" width="21" height="1.6" rx=".8" fill="#DCE4F2" opacity=".5"/>
    <rect class="hl" x="14" y="27.5" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <rect class="dt" x="9" y="42" width="5" height="2.5" rx="1"/>
    <rect class="dt" x="34" y="42" width="5" height="2.5" rx="1"/>
    <path d="M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z"/>
    <rect class="ko dt" x="6" y="15.2" width="36" height="1.6"/>
    <circle class="ko dt" cx="22" cy="11.5" r="2.4"/>
    <circle class="ko dt" cx="28.5" cy="11.5" r="2.4"/>
    <rect class="ko dt" x="32.5" y="9.5" width="6" height="4" rx="1"/>
    <path data-part="knob" class="ko" d="M14 6.9 L16.3 9.2 A3.2 3.2 0 1 1 11.7 9.2 Z"/>
    <rect class="ko" x="12" y="18" width="24" height="3" rx="1.5"/>
    <rect class="ko" x="11" y="25" width="26" height="12" rx="2.5"/>
    <rect data-part="heat" x="13.5" y="27.5" width="21" height="7" rx="1.5" opacity="0"/>
    <rect class="dt" x="13.5" y="31.5" width="21" height="1.6" rx=".8"/>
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
    <path class="s" d="M9 5 H39 A3 3 0 0 1 42 8 V40 A2 2 0 0 1 40 42 H8 A2 2 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z"/>
    <circle class="dot dt" cx="22" cy="11.5" r="1"/>
    <circle class="dot dt" cx="28.5" cy="11.5" r="1"/>
    <path class="dt" d="M33 11.5 H38"/>
    <path data-part="knob" class="s" d="M14 6.9 L16.3 9.2 A3.2 3.2 0 1 1 11.7 9.2 Z"/>
    <path d="M13 19.5 H35"/>
    <rect class="s lt" x="11" y="25" width="26" height="12" rx="3"/>
    <rect data-part="heat" class="lit" x="14" y="28" width="20" height="6" rx="1" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { base: null, knob: "base", heat: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "ping", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
