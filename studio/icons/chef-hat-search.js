// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chef-hat-search", label: "Chef hat search", group: "Kitchen & dining actions", story: "Hat puffs up, lens looks round", color: "#FF7A45", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [41, 6.6], 3: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, hat: "base", puff: "hat", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "pop", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
