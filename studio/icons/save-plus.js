// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "save-plus", label: "Save plus", group: "Basic documents", story: "Shutter clicks, plus spins in", color: "#E64980", accent: "#5B7CFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { base: null, disk: "base", shutter: "disk", mark: null },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter", sfx: "touch" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
