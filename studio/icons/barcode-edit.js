// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "barcode-edit", label: "Barcode edit", group: "Checkout actions", story: "Scanner reads, pencil scribbles", color: "#14B8A6", accent: "#FF8F4A",
  body: "paper", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z" fill="#0C8577" transform="translate(0 1.6)"/>
    <path d="M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z" fill="#14B8A6"/>
    <rect x="8" y="13" width="32" height="18.5" rx="2" fill="#FBFAF4"/>
    <path d="M10.5 15.5 h3.2 v13.5 h-3.2 Z M16.7 15.5 h2.4 v13.5 h-2.4 Z M22.1 15.5 h4.2 v13.5 h-4.2 Z M29.3 15.5 h2.4 v13.5 h-2.4 Z M34.7 15.5 h3 v13.5 h-3 Z" fill="#24304D"/>
    <rect class="dt" x="14.7" y="15.5" width=".8" height="13.5" fill="#24304D"/>
    <rect class="dt" x="20.200000000000003" y="15.5" width=".8" height="13.5" fill="#24304D"/>
    <rect class="dt" x="27.400000000000002" y="15.5" width=".8" height="13.5" fill="#24304D"/>
    <rect class="dt" x="32.800000000000004" y="15.5" width=".8" height="13.5" fill="#24304D"/>
    <rect class="dt" x="11" y="34" width="9" height="1.8" rx=".9" fill="#FBFAF4" opacity=".8"/>
    <rect class="dt" x="23" y="34" width="14" height="1.8" rx=".9" fill="#FBFAF4" opacity=".8"/>
    <rect data-part="flash" x="8" y="13" width="32" height="18.5" rx="2" fill="#fff" opacity="0"/>
    <g data-part="laser">
    <rect class="hl" x="3" y="15.8" width="42" height="4.4" rx="2.2" fill="#FF3B4A" opacity=".25"/>
    <rect x="3" y="17" width="42" height="2" rx="1" fill="#FF3B4A"/>
    </g>
    <rect class="hl" x="10" y="10.6" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z"/>
    <rect class="ko" x="8" y="13" width="32" height="18.5" rx="2"/>
    <path d="M10.5 15.5 h3.2 v13.5 h-3.2 Z M16.7 15.5 h2.4 v13.5 h-2.4 Z M22.1 15.5 h4.2 v13.5 h-4.2 Z M29.3 15.5 h2.4 v13.5 h-2.4 Z M34.7 15.5 h3 v13.5 h-3 Z"/>
    <rect class="ko dt" x="11" y="34" width="26" height="1.8" rx=".9"/>
    <rect data-part="flash" class="lit" x="8" y="13" width="32" height="18.5" rx="2" opacity="0"/>
    <g data-part="laser">
    <rect class="gap" x="3" y="16.8" width="42" height="2.4" rx="1.2"/>
    <rect x="3" y="16.8" width="42" height="2.4" rx="1.2"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z"/>
    <rect class="s lt" x="8" y="13" width="32" height="18.5" rx="2.5"/>
    <path d="M13 16.5 V28 M19 16.5 V28 M25 16.5 V28 M32 16.5 V28"/>
    <rect data-part="flash" class="lit" x="8" y="13" width="32" height="18.5" rx="2.5" opacity="0"/>
    <g data-part="laser">
    <rect class="lit" x="2.5" y="16.5" width="43" height="3" rx="1.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { base: null, flash: "base", laser: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 1.6], hold: 50, sfx: "beep", part: "base" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
