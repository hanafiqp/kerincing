// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clipboard-clock", label: "Clipboard clock", group: "Basic documents", story: "Clip snaps, hands tick", color: "#1FA5A5", accent: "#B98CFF",
  body: "wood", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z" fill="#157878" transform="translate(0 2)"/>
    <path d="M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z" fill="#1FA5A5"/>
    <g data-part="sheet">
    <rect x="13" y="10" width="22" height="30" rx="1.5" fill="#FFFEFA"/>
    <rect class="dt" x="16" y="17" width="3.6" height="3.6" rx="1" fill="#CDEDED"/>
    <rect class="dt" x="22" y="17.7" width="10" height="2.2" rx="1.1" fill="#CDEDED"/>
    <rect class="dt" x="16" y="24" width="3.6" height="3.6" rx="1" fill="#CDEDED"/>
    <rect class="dt" x="22" y="24.7" width="8" height="2.2" rx="1.1" fill="#CDEDED"/>
    <rect class="dt" x="16" y="31" width="3.6" height="3.6" rx="1" fill="#CDEDED"/>
    <rect class="dt" x="22" y="31.7" width="10" height="2.2" rx="1.1" fill="#CDEDED"/>
    <path d="M15.8 26 L17.8 28 L21.6 23.6" fill="none" stroke="#F28C28" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="clip">
    <path class="sh" d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z" fill="#8E98A8" transform="translate(0 1.4)"/>
    <path d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z" fill="#C3CBD6"/>
    <circle class="dt" cx="24" cy="7" r="1.4" fill="#8E98A8"/>
    </g>
    <rect class="hl" x="11.5" y="41" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z"/>
    <g data-part="sheet">
    <rect class="ko" x="13" y="10" width="22" height="30" rx="3"/>
    <path d="M15.1 25.4 L16.6 23.9 L17.9 25.2 L21.1 21.6 L22.7 23 L17.9 28.3 Z"/>
    <rect class="dt" x="24" y="18" width="8" height="2.2" rx="1.1"/>
    <rect class="dt" x="24" y="25" width="7" height="2.2" rx="1.1"/>
    <rect class="dt" x="24" y="32" width="8" height="2.2" rx="1.1"/>
    </g>
    <g data-part="clip">
    <path class="gap" d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z"/>
    <path d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z"/>
    <circle class="ko dt" cx="24" cy="7" r="1.4"/>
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
    <path class="s" d="M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V40.5 A3.5 3.5 0 0 1 35.5 44 H12.5 A3.5 3.5 0 0 1 9 40.5 V10.5 A3.5 3.5 0 0 1 12.5 7 Z"/>
    <g data-part="sheet">
    <rect class="s lt" x="13" y="10" width="22" height="30" rx="3"/>
    <path d="M15.8 26 L17.8 28 L21.6 23.6"/>
    <path class="dt" d="M24.5 19 H31.5 M24.5 33 H31.5"/>
    </g>
    <g data-part="clip">
    <path class="s" d="M20 4 H28 A3 3 0 0 1 31 7 V9 A3 3 0 0 1 28 12 H20 A3 3 0 0 1 17 9 V7 A3 3 0 0 1 20 4 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [29.6, 7.4], 1: 0 },
  parts: { base: null, sheet: "base", clip: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, material: "stapler", part: "clip", sfx: "touch" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
