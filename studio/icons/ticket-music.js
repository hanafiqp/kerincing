// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ticket-music", label: "Ticket music", group: "Tickets & parcels", story: "Ticket flicks, note dances", color: "#FF5C93", accent: "#FF5C93",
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
    <path class="sh" d="M32.6 39 V29.6 L42.2 28.2 V37.6 H39.6 V32 L35 32.8 V39 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M32.6 39 V29.6 L42.2 28.2 V37.6 H39.6 V32 L35 32.8 V39 Z" fill="#FF5C93"/>
    <path class="sh" d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z" fill="#FF5C93"/>
    <path class="sh" d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z" fill="#FF5C93"/>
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
    <path class="gap" d="M32.6 39 V29.6 L42.2 28.2 V37.6 H39.6 V32 L35 32.8 V39 Z"/>
    <path class="gap" d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z"/>
    <path class="gap" d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z"/>
    <path d="M32.6 39 V29.6 L42.2 28.2 V37.6 H39.6 V32 L35 32.8 V39 Z"/>
    <path d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z"/>
    <path d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z"/>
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
    <path d="M33.8 39 V30.6 L41.8 29.2 V37.6"/>
    <path class="s ac" d="M29 39 A2.6 2.6 0 1 0 34.2 39 A2.6 2.6 0 1 0 29 39 Z"/>
    <path class="s ac" d="M37 37.6 A2.6 2.6 0 1 0 42.2 37.6 A2.6 2.6 0 1 0 37 37.6 Z"/>
    </g>`,
  pen: { 0: [9.2, 7.2], 3: [14, 6.2] },
  parts: { base: null, ticket: "base", main: "ticket", stub: "ticket", fleck1: "ticket", fleck2: "ticket", fleck3: "ticket", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 8, cycles: 1, tone: "none", sfx: "snip", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 40.6], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
