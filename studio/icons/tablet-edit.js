// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tablet-edit", label: "Tablet edit", group: "Screens", story: "Tablet tilts, pencil scribbles", color: "#14B8A6", accent: "#FF8F4A", accent2: "#FFC940",
  body: "glass", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z" fill="#0E8C7E" transform="translate(0 1.6)"/>
    <path d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z" fill="#14B8A6"/>
    <rect x="8" y="13" width="32" height="22" rx="2.5" fill="#D2F5EF"/>
    <circle class="dt" cx="6" cy="24" r=".9" fill="#0E8C7E"/>
    <rect data-part="app1" fill="#FFC940" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" fill="#FFC940" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" fill="#FFC940" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect class="hl" x="10" y="15" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z"/>
    <rect class="ko" x="8" y="13" width="32" height="22" rx="2.5"/>
    <circle class="ko dt" cx="6" cy="24" r=".9"/>
    <rect data-part="app1" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M8 9 H40 A4 4 0 0 1 44 13 V35 A4 4 0 0 1 40 39 H8 A4 4 0 0 1 4 35 V13 A4 4 0 0 1 8 9 Z"/>
    <rect class="s lt" x="8" y="13" width="32" height="22" rx="2.5"/>
    <rect data-part="app1" class="s a2" x="10.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app2" class="s a2" x="20.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    <rect data-part="app3" class="s a2" x="30.5" y="20.5" width="7" height="7" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [38, 7.4], 1: 0 },
  parts: { base: null, app1: "base", app2: "base", app3: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
