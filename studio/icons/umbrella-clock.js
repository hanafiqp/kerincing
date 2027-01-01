// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "umbrella-clock", label: "Umbrella clock", group: "Tool actions", story: "Rain drums on it, hands tick", color: "#F0508A", accent: "#B98CFF",
  body: "cloth", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M24 22 V38 A3.5 3.5 0 0 1 17 38 V37" fill="none" stroke="#7A4B2A" stroke-width="2.6" stroke-linecap="round"/>
    <g data-part="canopy">
    <rect class="dt" x="23" y="3" width="2" height="4" rx="1" fill="#7A4B2A"/>
    <path class="sh" d="M4 24 C4 13.5 13 6 24 6 C35 6 44 13.5 44 24 A5 3.2 0 0 0 34 24 A5 3.2 0 0 0 24 24 A5 3.2 0 0 0 14 24 A5 3.2 0 0 0 4 24 Z" fill="#C02B63" transform="translate(0 1.4)"/>
    <path d="M4 24 C4 13.5 13 6 24 6 C35 6 44 13.5 44 24 A5 3.2 0 0 0 34 24 A5 3.2 0 0 0 24 24 A5 3.2 0 0 0 14 24 A5 3.2 0 0 0 4 24 Z" fill="#F0508A"/>
    <path class="dt" d="M14 24 C14 15 18 8.5 24 6 C20.5 10 19 16 19 22.5 Z" fill="#FFD3E3" opacity=".55"/>
    <path class="dt" d="M34 24 C34 15 30 8.5 24 6 C27.5 10 29 16 29 22.5 Z" fill="#FFD3E3" opacity=".55"/>
    <path class="hl" d="M9 17 C10.5 13 13.5 10.5 17 9" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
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
    <path d="M25.3 22 V38 A4.8 4.8 0 0 1 15.7 38 V37 A1.3 1.3 0 0 1 18.3 37 V38 A2.2 2.2 0 0 0 22.7 38 V22 Z"/>
    <g data-part="canopy">
    <rect class="dt" x="23" y="3" width="2" height="4" rx="1"/>
    <path d="M4 24 C4 13.5 13 6 24 6 C35 6 44 13.5 44 24 A5 3.2 0 0 0 34 24 A5 3.2 0 0 0 24 24 A5 3.2 0 0 0 14 24 A5 3.2 0 0 0 4 24 Z"/>
    <path class="ko dt" d="M14.6 23 C15 15.5 18 10 23 7 C19.5 10.5 16.8 16 16.4 23 Z"/>
    <path class="ko dt" d="M33.4 23 C33 15.5 30 10 25 7 C28.5 10.5 31.2 16 31.6 23 Z"/>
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
    <path d="M24 24 V38 A3.5 3.5 0 0 1 17 38 V37"/>
    <g data-part="canopy">
    <path class="dt" d="M24 6 V3.5"/>
    <path class="s" d="M4 24 C4 13.5 13 6 24 6 C35 6 44 13.5 44 24 A5 3.2 0 0 0 34 24 A5 3.2 0 0 0 24 24 A5 3.2 0 0 0 14 24 A5 3.2 0 0 0 4 24 Z"/>
    <path d="M23 7 C17.5 10.5 14.5 16.5 14 24 M25 7 C30.5 10.5 33.5 16.5 34 24"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 2: [41, 7.4], 4: [47.6, 6.2] },
  parts: { base: null, canopy: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "rain", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
