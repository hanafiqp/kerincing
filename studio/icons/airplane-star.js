// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "airplane-star", label: "Airplane star", group: "Flights & bags", story: "Plane banks, star twirls", color: "#5B8CFF", accent: "#FFC83D",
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
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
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
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 0: [24.2, 7.2] },
  parts: { base: null, plane: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 7, cycles: 1, tone: "none", sfx: "jet", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
