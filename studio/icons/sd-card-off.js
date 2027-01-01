// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sd-card-off", label: "SD card off", group: "Device actions", story: "Card clicks in, line strikes it out", color: "#4F7BFF", accent: "#FF5263", accent2: "#FFC940",
  body: "plastic", size: 0.15,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="card">
    <rect class="dt" x="8.5" y="22" width="3" height="5" rx="1" fill="#3257D6"/>
    <path class="sh" d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z" fill="#3257D6" transform="translate(0 1.6)"/>
    <path d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z" fill="#4F7BFF"/>
    <rect x="14" y="10" width="15" height="7" rx="1.5" fill="#FFC940"/>
    <rect class="dt" x="17.4" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect class="dt" x="21" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect class="dt" x="24.6" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect x="14" y="21" width="20" height="19" rx="2.5" fill="#DDE6FF"/>
    <rect class="dt" x="17" y="25" width="10" height="2" rx="1" fill="#4F7BFF" opacity=".5"/>
    <rect data-part="flash" x="14" y="21" width="20" height="19" rx="2.5" fill="#fff" opacity="0"/>
    <rect class="hl" x="31" y="18" width="4" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="card">
    <path d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z"/>
    <rect class="ko" x="14" y="10" width="15" height="7" rx="1.5"/>
    <rect class="dt" x="18" y="10" width="1.6" height="7"/>
    <rect class="dt" x="23" y="10" width="1.6" height="7"/>
    <rect class="ko" x="14" y="21" width="20" height="19" rx="2.5"/>
    <rect data-part="flash" x="17" y="24" width="14" height="13" rx="2" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="card">
    <path class="s" d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z"/>
    <rect class="s a2" x="14" y="10" width="15" height="7" rx="1.5"/>
    <rect class="s lt" x="14" y="21" width="20" height="19" rx="2.5"/>
    <path class="dt" d="M17.5 26 H27"/>
    <rect data-part="flash" class="lit" x="14" y="21" width="20" height="19" rx="2.5" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [18.2, 7.4], 5: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, card: "base", flash: "card", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "click", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
