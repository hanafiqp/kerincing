// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chef-hat-star", label: "Chef hat star", group: "Kitchen & dining actions", story: "Hat puffs up, star twirls", color: "#FF7A45", accent: "#5B7CFF",
  body: "cloth", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="hat">
    <g data-part="puff">
    <path class="sh" d="M14 29 C9 28 6 24 7.5 19.5 C9 15.5 13 14.5 15.5 15.5 C16.5 10 20 7 24 7 C28 7 31.5 10 32.5 15.5 C35 14.5 39 15.5 40.5 19.5 C42 24 39 28 34 29 Z" fill="#E8DCC8" transform="translate(0 1.2)"/>
    <path d="M14 29 C9 28 6 24 7.5 19.5 C9 15.5 13 14.5 15.5 15.5 C16.5 10 20 7 24 7 C28 7 31.5 10 32.5 15.5 C35 14.5 39 15.5 40.5 19.5 C42 24 39 28 34 29 Z" fill="#FFFBF3"/>
    <path class="dt" d="M19 22 C19.5 19 20.5 17 22 15.5 M29 22 C28.5 19 27.5 17 26 15.5" fill="none" stroke="#E8DCC8" stroke-width="1.6" stroke-linecap="round"/>
    <rect class="hl" x="12" y="19" width="4" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <path class="sh" d="M14 28 H34 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 Z" fill="#D9541F" transform="translate(0 1.4)"/>
    <path d="M14 28 H34 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 Z" fill="#FF7A45"/>
    <rect class="dt" x="19" y="31" width="1.6" height="8" rx=".8" fill="#D9541F"/>
    <rect class="dt" x="27.4" y="31" width="1.6" height="8" rx=".8" fill="#D9541F"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="hat">
    <g data-part="puff">
    <path d="M14 29 C9 28 6 24 7.5 19.5 C9 15.5 13 14.5 15.5 15.5 C16.5 10 20 7 24 7 C28 7 31.5 10 32.5 15.5 C35 14.5 39 15.5 40.5 19.5 C42 24 39 28 34 29 Z"/>
    </g>
    <path class="gap" d="M14 28 H34 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 Z"/>
    <path d="M14 28 H34 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 Z"/>
    <rect class="ko dt" x="19" y="31" width="1.8" height="8" rx=".9"/>
    <rect class="ko dt" x="27.2" y="31" width="1.8" height="8" rx=".9"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="hat">
    <g data-part="puff">
    <path class="s lt" d="M14 29 C9 28 6 24 7.5 19.5 C9 15.5 13 14.5 15.5 15.5 C16.5 10 20 7 24 7 C28 7 31.5 10 32.5 15.5 C35 14.5 39 15.5 40.5 19.5 C42 24 39 28 34 29 Z"/>
    </g>
    <path class="s" d="M14 28 H34 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 Z"/>
    <path class="dt" d="M24 31.5 V38.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 0: [41, 6.6] },
  parts: { base: null, hat: "base", puff: "hat", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "pop", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
