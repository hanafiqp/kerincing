// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "save-clock", label: "Save clock", group: "Lists & layers", story: "Shutter clicks, hands tick", color: "#E64980", accent: "#B98CFF",
  body: "plastic", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="disk">
    <path class="sh" d="M9 5 H35 L43 13 V40 A3 3 0 0 1 40 43 H9 A3 3 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z" fill="#C2255C" transform="translate(0 2)"/>
    <path d="M9 5 H35 L43 13 V40 A3 3 0 0 1 40 43 H9 A3 3 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z" fill="#E64980"/>
    <rect x="11" y="24" width="26" height="16" rx="2" fill="#FFE3EC"/>
    <rect class="dt" x="15" y="29" width="18" height="2.2" rx="1.1" fill="#C2255C" opacity=".35"/>
    <g data-part="shutter">
    <rect x="14" y="5" width="19" height="12" rx="2" fill="#C9D1DC"/>
    <rect x="26" y="7.5" width="4" height="7" rx="1" fill="#97A2B2"/>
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
    <g data-part="disk">
    <path d="M9 5 H35 L43 13 V40 A3 3 0 0 1 40 43 H9 A3 3 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z"/>
    <rect class="ko" x="11" y="24" width="26" height="16" rx="2"/>
    <rect class="dt" x="15" y="29" width="18" height="2.4" rx="1.2"/>
    <g data-part="shutter">
    <rect class="ko" x="14" y="5" width="19" height="12" rx="2"/>
    <rect x="26" y="7.5" width="4" height="7" rx="1"/>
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
    <g data-part="disk">
    <path class="s" d="M9 5 H35 L43 13 V40 A3 3 0 0 1 40 43 H9 A3 3 0 0 1 6 40 V8 A3 3 0 0 1 9 5 Z"/>
    <rect class="s lt" x="11" y="24" width="26" height="16" rx="2"/>
    <path class="dt" d="M16 30 H32"/>
    <g data-part="shutter">
    <rect class="s lt" x="14" y="5" width="19" height="12" rx="2"/>
    <rect class="s" x="25.5" y="8" width="4.5" height="6" rx="1"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { base: null, disk: "base", shutter: "disk", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
