// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ticket-share", label: "Ticket share", group: "Tickets & parcels", story: "Ticket flicks, share spreads", color: "#FF5C93", accent: "#3F9BFF",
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
    <path d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z" fill="#fff"/>
    <path d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z" fill="#fff"/>
    <path d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z" fill="#fff"/>
    <path d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z" fill="#fff"/>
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
    <path class="ko" d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z"/>
    <path class="ko" d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z"/>
    <path class="ko" d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z"/>
    <path class="ko" d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z"/>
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
    <path d="M38.5 31.6 L32.7 34.6 L38.5 37.6"/>
    <circle class="s lt" cx="38.5" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="32.7" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="38.5" cy="37.6" r="1.4"/>
    </g>`,
  pen: { 0: [9.2, 7.2], 3: [14, 6.2] },
  parts: { base: null, ticket: "base", main: "ticket", stub: "ticket", fleck1: "ticket", fleck2: "ticket", fleck3: "ticket", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 8, cycles: 1, tone: "none", sfx: "snip", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
