// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chef-hat-user", label: "Chef hat user", group: "Kitchen & dining actions", story: "Hat puffs up, face nods", color: "#FF7A45", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [41, 6.6] },
  parts: { base: null, hat: "base", puff: "hat", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "pop", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
