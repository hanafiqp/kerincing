// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hanger-clock", label: "Hanger clock", group: "Laundry & cleaning actions", story: "Hanger swings, hands tick", color: "#12B886", accent: "#B98CFF",
  body: "wood", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="hanger">
    <path d="M24 16 V10.7 A3.2 3.2 0 1 0 20.8 7.5" fill="none" stroke="#0B8A64" stroke-width="2.4" stroke-linecap="round"/>
    <path class="sh" d="M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z M24 20.4 L15 26.3 H33 Z" fill="#0B8A64" fill-rule="evenodd" transform="translate(0 1.4)"/>
    <path d="M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z M24 20.4 L15 26.3 H33 Z" fill="#12B886" fill-rule="evenodd"/>
    <g data-part="towel">
    <path d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z" fill="#E0A21E"/>
    <path d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z" fill="#FFC94D"/>
    <rect class="dt" x="18" y="33.5" width="12" height="1.8" fill="#fff" opacity=".7"/>
    <rect class="dt" x="18" y="36.5" width="12" height="1.2" fill="#fff" opacity=".5"/>
    </g>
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
    <g data-part="hanger">
    <path d="M24 11.9 A4.4 4.4 0 1 0 19.6 7.5 A1.2 1.2 0 0 0 22 7.5 A2 2 0 1 1 24 9.5 Z M22.8 10 H25.2 V17 H22.8 Z"/>
    <path d="M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z M24 20.4 L15 26.3 H33 Z" fill-rule="evenodd"/>
    <g data-part="towel">
    <path class="gap" d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <path d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <path class="gap" d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <path d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <rect class="ko dt" x="18" y="33.5" width="12" height="1.8"/>
    </g>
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
    <g data-part="hanger">
    <path d="M24 16 V10.7 A3.2 3.2 0 1 0 20.8 7.5"/>
    <path class="s" d="M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z"/>
    <g data-part="towel">
    <path class="s" d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    <path class="s lt" d="M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 1: [6.8, 6.5], 4: [1.4, 6.2] },
  parts: { base: null, hanger: "base", towel: "hanger", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
