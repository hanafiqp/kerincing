// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "iron-clock", label: "Iron clock", group: "Laundry & cleaning actions", story: "Iron glides, hands tick", color: "#3BA4F5", accent: "#B98CFF",
  body: "metal", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="iron">
    <g data-part="steam" opacity="0" fill="none" stroke="#BFD3E4" stroke-width="2.4" stroke-linecap="round">
    <path d="M8 21 C6.2 18.666666666666668 9.8 17.15 8 14"/>
    <path d="M12.8 18.5 C11 16.166666666666668 14.600000000000001 14.649999999999999 12.8 11.5"/>
    </g>
    <path class="sh" d="M17 21.5 C17 14 21 10 27 10 H39 A4 4 0 0 1 43 14 V21.5 Z M22.5 21.5 C22.5 17.6 24.6 15.2 28 15.2 H37.8 V21.5 Z" fill="#1F7FCB" fill-rule="evenodd" transform="translate(0 1.2)"/>
    <path d="M17 21.5 C17 14 21 10 27 10 H39 A4 4 0 0 1 43 14 V21.5 Z M22.5 21.5 C22.5 17.6 24.6 15.2 28 15.2 H37.8 V21.5 Z" fill="#3BA4F5" fill-rule="evenodd"/>
    <path class="sh" d="M4.5 33 H43 V35 A2.5 2.5 0 0 1 40.5 37.5 H7 A2.5 2.5 0 0 1 4.5 35 Z" fill="#AEB9C7" transform="translate(0 1.4)"/>
    <path d="M4.5 33 H43 V35 A2.5 2.5 0 0 1 40.5 37.5 H7 A2.5 2.5 0 0 1 4.5 35 Z" fill="#E6ECF3"/>
    <path d="M5 33 C6.5 25 13 21 22 21 H39 A4 4 0 0 1 43 25 V33 Z" fill="#3BA4F5"/>
    <path class="dt" d="M9.5 30.5 C11 27 14 25 18 25" fill="none" stroke="#D3ECFF" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="31" cy="27.5" r="2.4" fill="#1C5E99"/>
    <circle data-part="lamp" cx="31" cy="27.5" r="2.4" fill="#FFD23F" opacity="0"/>
    <rect class="dt" x="35.5" y="26.6" width="5" height="1.8" rx=".9" fill="#D3ECFF"/>
    <rect class="hl" x="25" y="12" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="iron">
    <g data-part="steam" opacity="0">
    <path d="M6.8 21 C5 18.666666666666668 8.600000000000001 17.15 6.8 14 A1.2 1.2 0 0 1 9.2 14 C11 17.15 7.4 18.666666666666668 9.2 21 A1.2 1.2 0 0 1 6.8 21 Z"/>
    <path d="M11.600000000000001 18.5 C9.8 16.166666666666668 13.400000000000002 14.649999999999999 11.600000000000001 11.5 A1.2 1.2 0 0 1 14 11.5 C15.8 14.649999999999999 12.2 16.166666666666668 14 18.5 A1.2 1.2 0 0 1 11.600000000000001 18.5 Z"/>
    </g>
    <path d="M17 21.5 C17 14 21 10 27 10 H39 A4 4 0 0 1 43 14 V21.5 Z M22.5 21.5 C22.5 17.6 24.6 15.2 28 15.2 H37.8 V21.5 Z" fill-rule="evenodd"/>
    <path d="M4.5 33 H43 V35 A2.5 2.5 0 0 1 40.5 37.5 H7 A2.5 2.5 0 0 1 4.5 35 Z"/>
    <path class="gap" d="M5 33 C6.5 25 13 21 22 21 H39 A4 4 0 0 1 43 25 V33 Z"/>
    <path d="M5 33 C6.5 25 13 21 22 21 H39 A4 4 0 0 1 43 25 V33 Z"/>
    <circle class="ko" cx="31" cy="27.5" r="2.4"/>
    <circle data-part="lamp" class="lit" cx="31" cy="27.5" r="1.4" opacity="0"/>
    <rect class="ko dt" x="35.5" y="26.6" width="5" height="1.8" rx=".9"/>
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
    <g data-part="iron">
    <g data-part="steam" opacity="0">
    <path d="M8 21 C6.2 18.666666666666668 9.8 17.15 8 14"/>
    <path d="M12.8 18.5 C11 16.166666666666668 14.600000000000001 14.649999999999999 12.8 11.5"/>
    </g>
    <path class="s" d="M17 19.5 C17 12 21 8 27 8 H39 A4 4 0 0 1 43 12 V19.5 Z M24.5 19.5 C24.5 16.8 26 15 29 15 H37 V19.5 Z" fill-rule="evenodd"/>
    <path class="s lt" d="M4.5 33 H43 V35 A2.5 2.5 0 0 1 40.5 37.5 H7 A2.5 2.5 0 0 1 4.5 35 Z"/>
    <path class="s" d="M4.5 33 C6 24 12.5 19 22 19 H39 A4 4 0 0 1 43 23 V33 Z"/>
    <circle class="dot" cx="31" cy="27.5" r="1"/>
    <circle data-part="lamp" class="lit" cx="31" cy="27.5" r="2.4" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 3: "M41.7 35.25 L5.8 35.25", 4: [6.2, 6.8], 7: [5, 6.2] },
  parts: { base: null, iron: "base", steam: "iron", lamp: "iron", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "steam", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
