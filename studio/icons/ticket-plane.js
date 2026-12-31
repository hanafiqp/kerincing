// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ticket-plane", label: "Ticket plane", group: "Tickets & parcels", story: "Ticket flicks, plane takes off", color: "#FF5C93", accent: "#3F9BFF",
  body: "paper", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g transform="rotate(-8 24 24)">
    <g data-part="ticket" style="transform-box:fill-box;transform-origin:50% 50%">
    <g data-part="main" style="transform-box:fill-box;transform-origin:100% 100%">
    <path class="sh" d="M9 12 H29 A3 3 0 0 0 32 15 L33 17 L31 19 L33 21 L31 23 L33 25 L31 27 L33 29 L31 31 L32 33 A3 3 0 0 0 29 36 H9 A5 5 0 0 1 4 31 V17 A5 5 0 0 1 9 12 Z" fill="#D63A72" transform="translate(0 2.2)"/>
    <path d="M9 12 H29 A3 3 0 0 0 32 15 L33 17 L31 19 L33 21 L31 23 L33 25 L31 27 L33 29 L31 31 L32 33 A3 3 0 0 0 29 36 H9 A5 5 0 0 1 4 31 V17 A5 5 0 0 1 9 12 Z" fill="#FF5C93"/>
    <rect class="hl" x="9" y="14.2" width="17" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="9" y="19.5" width="14" height="3.2" rx="1.6" fill="#FFD3E2"/>
    <rect class="dt" x="9" y="25.5" width="9" height="3.2" rx="1.6" fill="#FFD3E2" opacity=".7"/>
    </g>
    <g data-part="stub" style="transform-box:fill-box;transform-origin:0% 100%">
    <path class="sh" d="M32 15 A3 3 0 0 0 35 12 H39 A5 5 0 0 1 44 17 V31 A5 5 0 0 1 39 36 H35 A3 3 0 0 0 32 33 L31 31 L33 29 L31 27 L33 25 L31 23 L33 21 L31 19 L33 17 Z" fill="#D63A72" transform="translate(0 2.2)"/>
    <path d="M32 15 A3 3 0 0 0 35 12 H39 A5 5 0 0 1 44 17 V31 A5 5 0 0 1 39 36 H35 A3 3 0 0 0 32 33 L31 31 L33 29 L31 27 L33 25 L31 23 L33 21 L31 19 L33 17 Z" fill="#FF5C93"/>
    <circle cx="38.2" cy="24" r="2.7" fill="#FFD3E2"/>
    </g>
    <rect data-part="fleck1" x="31.2" y="19" width="1.8" height="1.8" rx=".4" fill="#FFD3E2" opacity="0"/>
    <rect data-part="fleck2" x="31.6" y="25" width="1.5" height="1.5" rx=".4" fill="#FF5C93" opacity="0"/>
    <rect data-part="fleck3" x="31" y="29.5" width="1.6" height="1.6" rx=".4" fill="#FFD3E2" opacity="0"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M35.21 30.41 Q35.6 29.6 35.99 30.41 L36.34 31.15 Q36.55 31.6 36.55 32.1 L36.55 33 Q36.55 33.3 36.8 33.47 L39.88 35.52 Q40.3 35.8 40.3 36.3 L40.3 36.7 Q40.3 37.1 39.92 36.98 L36.84 35.99 Q36.55 35.9 36.51 36.2 L36.39 37.3 Q36.35 37.6 36.58 37.79 L37.29 38.35 Q37.6 38.6 37.6 39 L37.6 39.1 Q37.6 39.4 37.31 39.34 L35.8 39.04 Q35.6 39 35.4 39.04 L33.89 39.34 Q33.6 39.4 33.6 39.1 L33.6 39 Q33.6 38.6 33.91 38.35 L34.62 37.79 Q34.85 37.6 34.81 37.3 L34.69 36.2 Q34.65 35.9 34.36 35.99 L31.28 36.98 Q30.9 37.1 30.9 36.7 L30.9 36.3 Q30.9 35.8 31.32 35.52 L34.4 33.47 Q34.65 33.3 34.65 33 L34.65 32.1 Q34.65 31.6 34.86 31.15 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g transform="rotate(-8 24 24)">
    <g data-part="ticket" style="transform-box:fill-box;transform-origin:50% 50%">
    <g data-part="main" style="transform-box:fill-box;transform-origin:100% 100%">
    <path d="M9 12 H29 A3 3 0 0 0 32 15 L33 17 L31 19 L33 21 L31 23 L33 25 L31 27 L33 29 L31 31 L32 33 A3 3 0 0 0 29 36 H9 A5 5 0 0 1 4 31 V17 A5 5 0 0 1 9 12 Z"/>
    <rect class="ko" x="9" y="19" width="14" height="3.4" rx="1.7"/>
    <rect class="ko dt" x="9" y="26" width="9" height="3" rx="1.5"/>
    </g>
    <g data-part="stub" style="transform-box:fill-box;transform-origin:0% 100%">
    <path class="gap" d="M32.5 16 L33 17 L31 19 L33 21 L31 23 L33 25 L31 27 L33 29 L31 31 L31.5 32"/>
    <path d="M32 15 A3 3 0 0 0 35 12 H39 A5 5 0 0 1 44 17 V31 A5 5 0 0 1 39 36 H35 A3 3 0 0 0 32 33 L31 31 L33 29 L31 27 L33 25 L31 23 L33 21 L31 19 L33 17 Z"/>
    <circle class="ko" cx="38.6" cy="24" r="2.6"/>
    </g>
    <rect data-part="fleck1" x="31.2" y="19" width="1.8" height="1.8" rx=".4" opacity="0"/>
    <rect data-part="fleck2" x="31.6" y="25" width="1.5" height="1.5" rx=".4" opacity="0"/>
    <rect data-part="fleck3" x="31" y="29.5" width="1.6" height="1.6" rx=".4" opacity="0"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.21 30.41 Q35.6 29.6 35.99 30.41 L36.34 31.15 Q36.55 31.6 36.55 32.1 L36.55 33 Q36.55 33.3 36.8 33.47 L39.88 35.52 Q40.3 35.8 40.3 36.3 L40.3 36.7 Q40.3 37.1 39.92 36.98 L36.84 35.99 Q36.55 35.9 36.51 36.2 L36.39 37.3 Q36.35 37.6 36.58 37.79 L37.29 38.35 Q37.6 38.6 37.6 39 L37.6 39.1 Q37.6 39.4 37.31 39.34 L35.8 39.04 Q35.6 39 35.4 39.04 L33.89 39.34 Q33.6 39.4 33.6 39.1 L33.6 39 Q33.6 38.6 33.91 38.35 L34.62 37.79 Q34.85 37.6 34.81 37.3 L34.69 36.2 Q34.65 35.9 34.36 35.99 L31.28 36.98 Q30.9 37.1 30.9 36.7 L30.9 36.3 Q30.9 35.8 31.32 35.52 L34.4 33.47 Q34.65 33.3 34.65 33 L34.65 32.1 Q34.65 31.6 34.86 31.15 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g transform="rotate(-8 24 24)">
    <g data-part="ticket" style="transform-box:fill-box;transform-origin:50% 50%">
    <g data-part="main" style="transform-box:fill-box;transform-origin:100% 100%">
    <path class="s" d="M9 12 H29 A3 3 0 0 0 32 15 L33 17 L31 19 L33 21 L31 23 L33 25 L31 27 L33 29 L31 31 L32 33 A3 3 0 0 0 29 36 H9 A5 5 0 0 1 4 31 V17 A5 5 0 0 1 9 12 Z"/>
    <path d="M10 20.5 H21"/>
    <path class="dt" d="M10 27 H16"/>
    </g>
    <g data-part="stub" style="transform-box:fill-box;transform-origin:0% 100%">
    <path class="s" d="M32 15 A3 3 0 0 0 35 12 H39 A5 5 0 0 1 44 17 V31 A5 5 0 0 1 39 36 H35 A3 3 0 0 0 32 33 L31 31 L33 29 L31 27 L33 25 L31 23 L33 21 L31 19 L33 17 Z"/>
    <circle class="s lt" cx="38.6" cy="24" r="2.4"/>
    </g>
    <rect data-part="fleck1" class="dot" x="31.2" y="19" width="1.8" height="1.8" rx=".4" opacity="0"/>
    <rect data-part="fleck2" class="dot" x="31.6" y="25" width="1.5" height="1.5" rx=".4" opacity="0"/>
    <rect data-part="fleck3" class="dot" x="31" y="29.5" width="1.6" height="1.6" rx=".4" opacity="0"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M35.21 30.41 Q35.6 29.6 35.99 30.41 L36.34 31.15 Q36.55 31.6 36.55 32.1 L36.55 33 Q36.55 33.3 36.8 33.47 L39.88 35.52 Q40.3 35.8 40.3 36.3 L40.3 36.7 Q40.3 37.1 39.92 36.98 L36.84 35.99 Q36.55 35.9 36.51 36.2 L36.39 37.3 Q36.35 37.6 36.58 37.79 L37.29 38.35 Q37.6 38.6 37.6 39 L37.6 39.1 Q37.6 39.4 37.31 39.34 L35.8 39.04 Q35.6 39 35.4 39.04 L33.89 39.34 Q33.6 39.4 33.6 39.1 L33.6 39 Q33.6 38.6 33.91 38.35 L34.62 37.79 Q34.85 37.6 34.81 37.3 L34.69 36.2 Q34.65 35.9 34.36 35.99 L31.28 36.98 Q30.9 37.1 30.9 36.7 L30.9 36.3 Q30.9 35.8 31.32 35.52 L34.4 33.47 Q34.65 33.3 34.65 33 L34.65 32.1 Q34.65 31.6 34.86 31.15 Z"/>
    </g>`,
  pen: { 0: [9.2, 7.2], 3: [14, 6.2] },
  parts: { base: null, ticket: "base", main: "ticket", stub: "ticket", fleck1: "ticket", fleck2: "ticket", fleck3: "ticket", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 8, cycles: 1, tone: "none", sfx: "snip", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "jet", delay: 150 },
  ],
};
