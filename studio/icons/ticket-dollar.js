// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ticket-dollar", label: "Ticket dollar", group: "Tickets & parcels", story: "Ticket flicks, dollar chimes", color: "#FF5C93", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M37.88 31.57 Q38.32 31.26 38 30.82 L38 30.82 Q37.68 30.39 37.21 30.13 L37.1 30.06 Q36.51 29.74 35.84 29.69 L35.84 29.69 Q35.17 29.63 34.54 29.86 L34.54 29.86 Q33.91 30.09 33.44 30.56 L33.44 30.56 Q32.96 31.04 32.72 31.66 L32.72 31.66 Q32.49 32.29 32.53 32.96 L32.53 32.96 Q32.58 33.63 32.9 34.22 L32.9 34.22 Q33.22 34.81 33.75 35.21 L33.83 35.27 Q34.29 35.61 34.85 35.73 L35.15 35.8 Q35.41 35.86 35.68 35.88 L35.84 35.9 Q35.95 35.91 36.04 35.97 L36.04 35.97 Q36.13 36.04 36.19 36.14 L36.2 36.17 Q36.28 36.3 36.29 36.45 L36.29 36.45 Q36.3 36.6 36.24 36.74 L36.24 36.74 Q36.19 36.88 36.08 36.99 L36.08 36.99 Q35.98 37.09 35.84 37.15 L35.84 37.15 Q35.7 37.2 35.55 37.19 L35.55 37.19 Q35.4 37.17 35.27 37.1 L35.27 37.1 Q35.13 37.03 35.05 36.91 L34.97 36.8 Q34.8 36.57 34.57 36.74 L33.28 37.69 Q32.84 38.01 33.16 38.46 L33.16 38.46 Q33.49 38.9 33.97 39.16 L34.08 39.23 Q34.68 39.56 35.35 39.61 L35.35 39.61 Q36.03 39.67 36.67 39.43 L36.67 39.43 Q37.31 39.2 37.8 38.72 L37.8 38.72 Q38.28 38.24 38.52 37.6 L38.52 37.6 Q38.76 36.97 38.72 36.29 L38.72 36.29 Q38.67 35.61 38.34 35.01 L38.34 35.01 Q38.02 34.41 37.48 34 L37.3 33.87 Q36.87 33.55 36.33 33.5 L36.02 33.47 Q35.79 33.44 35.56 33.39 L35.46 33.37 Q35.33 33.34 35.22 33.26 L35.22 33.26 Q35.11 33.18 35.04 33.05 L35.04 33.05 Q34.97 32.93 34.96 32.79 L34.96 32.79 Q34.95 32.65 35 32.52 L35 32.52 Q35.05 32.39 35.15 32.3 L35.15 32.3 Q35.25 32.2 35.38 32.15 L35.38 32.15 Q35.51 32.1 35.65 32.11 L35.65 32.11 Q35.79 32.12 35.91 32.19 L35.91 32.19 Q36.03 32.26 36.11 32.37 L36.19 32.48 Q36.35 32.7 36.57 32.54 Z" fill="#fff"/>
    <path d="M34.88 29.6 Q34.38 29.6 34.38 30.1 L34.38 30.1 Q34.38 30.6 34.88 30.6 L36.32 30.6 Q36.82 30.6 36.82 30.1 L36.82 30.1 Q36.82 29.6 36.32 29.6 Z" fill="#fff"/>
    <path d="M34.88 38.6 Q34.38 38.6 34.38 39.1 L34.38 39.1 Q34.38 39.6 34.88 39.6 L36.32 39.6 Q36.82 39.6 36.82 39.1 L36.82 39.1 Q36.82 38.6 36.32 38.6 Z" fill="#fff"/>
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
    <path class="ko" d="M37.88 31.57 Q38.32 31.26 38 30.82 L38 30.82 Q37.68 30.39 37.21 30.13 L37.1 30.06 Q36.51 29.74 35.84 29.69 L35.84 29.69 Q35.17 29.63 34.54 29.86 L34.54 29.86 Q33.91 30.09 33.44 30.56 L33.44 30.56 Q32.96 31.04 32.72 31.66 L32.72 31.66 Q32.49 32.29 32.53 32.96 L32.53 32.96 Q32.58 33.63 32.9 34.22 L32.9 34.22 Q33.22 34.81 33.75 35.21 L33.83 35.27 Q34.29 35.61 34.85 35.73 L35.15 35.8 Q35.41 35.86 35.68 35.88 L35.84 35.9 Q35.95 35.91 36.04 35.97 L36.04 35.97 Q36.13 36.04 36.19 36.14 L36.2 36.17 Q36.28 36.3 36.29 36.45 L36.29 36.45 Q36.3 36.6 36.24 36.74 L36.24 36.74 Q36.19 36.88 36.08 36.99 L36.08 36.99 Q35.98 37.09 35.84 37.15 L35.84 37.15 Q35.7 37.2 35.55 37.19 L35.55 37.19 Q35.4 37.17 35.27 37.1 L35.27 37.1 Q35.13 37.03 35.05 36.91 L34.97 36.8 Q34.8 36.57 34.57 36.74 L33.28 37.69 Q32.84 38.01 33.16 38.46 L33.16 38.46 Q33.49 38.9 33.97 39.16 L34.08 39.23 Q34.68 39.56 35.35 39.61 L35.35 39.61 Q36.03 39.67 36.67 39.43 L36.67 39.43 Q37.31 39.2 37.8 38.72 L37.8 38.72 Q38.28 38.24 38.52 37.6 L38.52 37.6 Q38.76 36.97 38.72 36.29 L38.72 36.29 Q38.67 35.61 38.34 35.01 L38.34 35.01 Q38.02 34.41 37.48 34 L37.3 33.87 Q36.87 33.55 36.33 33.5 L36.02 33.47 Q35.79 33.44 35.56 33.39 L35.46 33.37 Q35.33 33.34 35.22 33.26 L35.22 33.26 Q35.11 33.18 35.04 33.05 L35.04 33.05 Q34.97 32.93 34.96 32.79 L34.96 32.79 Q34.95 32.65 35 32.52 L35 32.52 Q35.05 32.39 35.15 32.3 L35.15 32.3 Q35.25 32.2 35.38 32.15 L35.38 32.15 Q35.51 32.1 35.65 32.11 L35.65 32.11 Q35.79 32.12 35.91 32.19 L35.91 32.19 Q36.03 32.26 36.11 32.37 L36.19 32.48 Q36.35 32.7 36.57 32.54 Z"/>
    <path class="ko" d="M34.88 29.6 Q34.38 29.6 34.38 30.1 L34.38 30.1 Q34.38 30.6 34.88 30.6 L36.32 30.6 Q36.82 30.6 36.82 30.1 L36.82 30.1 Q36.82 29.6 36.32 29.6 Z"/>
    <path class="ko" d="M34.88 38.6 Q34.38 38.6 34.38 39.1 L34.38 39.1 Q34.38 39.6 34.88 39.6 L36.32 39.6 Q36.82 39.6 36.82 39.1 L36.82 39.1 Q36.82 38.6 36.32 38.6 Z"/>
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
    <path d="M37.34 31.98 L36.86 31.32 L36.15 30.93 L35.34 30.87 L34.58 31.15 L34.01 31.72 L33.72 32.47 L33.78 33.28 L34.16 33.99 L34.81 34.48 L35.6 34.65 L36.41 34.73 L37.08 35.23 L37.47 35.96 L37.53 36.78 L37.24 37.56 L36.64 38.15 L35.86 38.43 L35.04 38.37 L34.31 37.96 L33.82 37.29 M35.6 29.6 L35.6 30.6 M35.6 38.6 L35.6 39.6"/>
    </g>`,
  pen: { 0: [9.2, 7.2], 3: [14, 6.2] },
  parts: { base: null, ticket: "base", main: "ticket", stub: "ticket", fleck1: "ticket", fleck2: "ticket", fleck3: "ticket", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 8, cycles: 1, tone: "none", sfx: "snip", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "coin", delay: 150 },
  ],
};
