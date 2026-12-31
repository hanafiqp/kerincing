// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "airplane-clock", label: "Airplane clock", group: "Flights & bags", story: "Plane banks, hands tick", color: "#5B8CFF", accent: "#B98CFF",
  body: "metal", size: 6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="plane">
    <rect class="dt" x="13" y="28" width="1.8" height="4" fill="#3A63D6"/>
    <circle class="dt" cx="13.9" cy="32.4" r="1.6" fill="#3A3F4B"/>
    <rect class="dt" x="35" y="28" width="1.8" height="4" fill="#3A63D6"/>
    <circle class="dt" cx="35.9" cy="32.4" r="1.6" fill="#3A3F4B"/>
    <path class="sh" d="M6.5 9 H9.5 A1.5 1.5 0 0 1 10.8 9.8 L16.5 20 H37 C41.5 20 44 22.5 44 24.5 C44 26.5 41.5 28.5 37 28.5 H12 C8.5 28.5 6 27 5.4 24.5 L5 10.5 A1.5 1.5 0 0 1 6.5 9 Z" fill="#3A63D6" transform="translate(0 1.4)"/>
    <path d="M6.5 9 H9.5 A1.5 1.5 0 0 1 10.8 9.8 L16.5 20 H37 C41.5 20 44 22.5 44 24.5 C44 26.5 41.5 28.5 37 28.5 H12 C8.5 28.5 6 27 5.4 24.5 L5 10.5 A1.5 1.5 0 0 1 6.5 9 Z" fill="#5B8CFF"/>
    <path class="dt" d="M4.5 19 H12 L13 21.5 H6 Z" fill="#3A63D6"/>
    <rect class="dt" x="18" y="22.3" width="2" height="2" rx=".8" fill="#DCE6FF"/>
    <rect class="dt" x="22" y="22.3" width="2" height="2" rx=".8" fill="#DCE6FF"/>
    <rect class="dt" x="26" y="22.3" width="2" height="2" rx=".8" fill="#DCE6FF"/>
    <rect class="dt" x="30" y="22.3" width="2" height="2" rx=".8" fill="#DCE6FF"/>
    <rect class="hl" x="17" y="21" width="14" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path class="dt" d="M36.5 22 H39.2 C40.6 22 41.8 22.9 42.2 24 H36.5 A1 1 0 0 1 36.5 22 Z" fill="#DCE6FF"/>
    <path d="M21 25 H30 L23.2 35 A1.6 1.6 0 0 1 21.9 35.7 H19.3 A1 1 0 0 1 18.4 34.3 Z" fill="#3A63D6"/>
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
    <g data-part="plane">
    <rect class="dt" x="13" y="28" width="1.8" height="4"/>
    <circle class="dt" cx="13.9" cy="32.4" r="1.6"/>
    <rect class="dt" x="35" y="28" width="1.8" height="4"/>
    <circle class="dt" cx="35.9" cy="32.4" r="1.6"/>
    <path d="M6.5 9 H9.5 A1.5 1.5 0 0 1 10.8 9.8 L16.5 20 H37 C41.5 20 44 22.5 44 24.5 C44 26.5 41.5 28.5 37 28.5 H12 C8.5 28.5 6 27 5.4 24.5 L5 10.5 A1.5 1.5 0 0 1 6.5 9 Z"/>
    <rect class="ko dt" x="18" y="22.3" width="2" height="2" rx=".8"/>
    <rect class="ko dt" x="22" y="22.3" width="2" height="2" rx=".8"/>
    <rect class="ko dt" x="26" y="22.3" width="2" height="2" rx=".8"/>
    <rect class="ko dt" x="30" y="22.3" width="2" height="2" rx=".8"/>
    <path class="ko" d="M36.5 22 H39.2 C40.6 22 41.8 22.9 42.2 24 H36.5 A1 1 0 0 1 36.5 22 Z"/>
    <path class="gap" d="M21 25 H30 L23.2 35 A1.6 1.6 0 0 1 21.9 35.7 H19.3 A1 1 0 0 1 18.4 34.3 Z"/>
    <path d="M21 25 H30 L23.2 35 A1.6 1.6 0 0 1 21.9 35.7 H19.3 A1 1 0 0 1 18.4 34.3 Z"/>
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
    <g data-part="plane">
    <path class="s" d="M6.5 9 H9.5 A1.5 1.5 0 0 1 10.8 9.8 L16.5 20 H37 C41.5 20 44 22.5 44 24.5 C44 26.5 41.5 28.5 37 28.5 H12 C8.5 28.5 6 27 5.4 24.5 L5 10.5 A1.5 1.5 0 0 1 6.5 9 Z"/>
    <path d="M37 22.8 H39.5"/>
    <path class="s" d="M21 25 H30 L23.2 35 A1.6 1.6 0 0 1 21.9 35.7 H19.3 A1 1 0 0 1 18.4 34.3 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [24.2, 7.2], 3: [0.2, 6.2] },
  parts: { base: null, plane: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 7, cycles: 1, tone: "none", sfx: "jet", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
