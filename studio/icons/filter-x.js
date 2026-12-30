// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "filter-x", label: "Filter x", group: "Basic tools", story: "Funnel shakes, x shakes no", color: "#B565F2", accent: "#FF5263",
  body: "plastic", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect data-part="stream" x="22.5" y="38.5" width="3" height="5.5" rx="1.5" fill="#8E3FD0" opacity="0"/>
    <g data-part="funnel">
    <g data-part="body">
    <path class="sh" d="M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z" fill="#8E3FD0" transform="translate(0 1.6)"/>
    <path d="M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z" fill="#B565F2"/>
    <rect class="dt" x="11" y="8" width="26" height="2" rx="1" fill="#F1E1FF" opacity=".7"/>
    <rect class="hl" x="21" y="27" width="2" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect data-part="stream" x="22.5" y="38.5" width="3" height="5.5" rx="1.5" opacity="0"/>
    <g data-part="funnel">
    <g data-part="body">
    <path d="M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z"/>
    <rect class="ko dt" x="11" y="8" width="26" height="2" rx="1"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="stream" d="M24 40 V43.5" opacity="0"/>
    <g data-part="funnel">
    <g data-part="body">
    <path class="s" d="M8 5 H40 A3 3 0 0 1 42.2 10 L29 25 V34 A3 3 0 0 1 26 37 H22 A3 3 0 0 1 19 34 V25 L5.8 10 A3 3 0 0 1 8 5 Z"/>
    <path class="dt" d="M12 9 H36"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 1: [41, 7.4] },
  parts: { base: null, stream: "base", funnel: "base", body: "funnel", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 37], amp: 5, cycles: 3, tone: "none", sfx: "touch", style: "rattle", part: "funnel" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
