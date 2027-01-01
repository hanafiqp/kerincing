// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "aircon-clock", label: "Air conditioner clock", group: "Room & key actions", story: "Cool air blows, hands tick", color: "#2FB4D6", accent: "#B98CFF",
  body: "plastic", size: 1.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="air" opacity="0" fill="none" stroke="#2FB4D6" stroke-width="2.4" stroke-linecap="round">
    <path d="M14 36.5 C12 39 16 41 14 44"/>
    <path d="M24 36.5 C22 39 26 41 24 44"/>
    <path d="M34 36.5 C32 39 36 41 34 44"/>
    </g>
    <path class="sh" d="M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z" fill="#9FC3D3" transform="translate(0 1.5)"/>
    <path d="M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z" fill="#DDEFF6"/>
    <rect class="hl" x="9" y="10.5" width="14" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z" fill="#4F6577"/>
    <rect class="dt" x="9" y="16" width="10" height="1.6" rx=".8" fill="#9FC3D3"/>
    <circle cx="36" cy="16.8" r="1.8" fill="#9FC3D3"/>
    <circle data-part="ledOn" cx="36" cy="16.8" r="1.8" fill="#3DDC84" opacity="0"/>
    <path data-part="flap" d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z" fill="#C3DCE8"/>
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
    <g data-part="air" opacity="0">
    <rect x="12.8" y="35.3" width="8.9" height="2.4" rx="1.2" transform="rotate(90 14 36.5)"/>
    <rect x="22.8" y="35.3" width="8.9" height="2.4" rx="1.2" transform="rotate(90 24 36.5)"/>
    <rect x="32.8" y="35.3" width="8.9" height="2.4" rx="1.2" transform="rotate(90 34 36.5)"/>
    </g>
    <path d="M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z"/>
    <path class="ko" d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    <circle class="ko" cx="36" cy="16.8" r="1.8"/>
    <circle data-part="ledOn" cx="36" cy="16.8" r="1.8" opacity="0"/>
    <g data-part="flap">
    <path class="gap" d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    <path d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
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
    <g data-part="air" opacity="0">
    <path d="M14 36.5 C12 39 16 41 14 44"/>
    <path d="M24 36.5 C22 39 26 41 24 44"/>
    <path d="M34 36.5 C32 39 36 41 34 44"/>
    </g>
    <path class="s" d="M8 8 H40 A4 4 0 0 1 44 12 V26 A4 4 0 0 1 40 30 H8 A4 4 0 0 1 4 26 V12 A4 4 0 0 1 8 8 Z"/>
    <path d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    <circle class="dot" cx="36" cy="16.8" r="1.6"/>
    <circle data-part="ledOn" class="s lt" cx="36" cy="16.8" r="2.4" opacity="0"/>
    <path data-part="flap" class="s" d="M11 24 H37 A2 2 0 0 1 39 26 V30 H9 V26 A2 2 0 0 1 11 24 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 3: [39.8, 7.4], 7: "M37.7 27 L10.3 27" },
  parts: { base: null, air: "base", ledOn: "base", flap: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, 1.6], hold: 50, sfx: "wind", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
