// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tv-clock", label: "TV clock", group: "Screens", story: "Screen flickers, hands tick", color: "#F2B632", accent: "#B98CFF",
  body: "plastic", size: 1.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M21 38 H27 V41 H33 A1.5 1.5 0 0 1 33 44 H15 A1.5 1.5 0 0 1 15 41 H21 Z" fill="#C98D12"/>
    <path class="sh" d="M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z" fill="#C98D12" transform="translate(0 1.2)"/>
    <path d="M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z" fill="#F2B632"/>
    <rect x="7" y="9" width="34" height="20.5" rx="2.5" fill="#2B3245"/>
    <g data-part="screenOn" opacity="0">
    <rect x="7" y="9" width="34" height="20.5" rx="2.5" fill="#7CC8FF"/>
    <path class="dt" d="M7 29.5 V25 C13 20 18 20 23.5 24.5 C29 21 35 20.5 41 24 V29.5 Z" fill="#5BD18A"/>
    <circle class="dt" cx="33" cy="14.5" r="2.6" fill="#FFD54A"/>
    </g>
    <rect class="hl" x="10" y="11.5" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="9" y="33.5" width="9" height="1.6" rx=".8" fill="#FFE9AE" opacity=".35"/>
    <rect class="dt" x="30" y="33.5" width="9" height="1.6" rx=".8" fill="#FFE9AE" opacity=".35"/>
    <circle data-part="power" cx="24" cy="34.3" r="1.7" fill="#FFE9AE"/>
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
    <path d="M21 38 H27 V41 H33 A1.5 1.5 0 0 1 33 44 H15 A1.5 1.5 0 0 1 15 41 H21 Z"/>
    <path d="M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z"/>
    <rect class="ko" x="7" y="9" width="34" height="20.5" rx="2.5"/>
    <g data-part="screenOn" opacity="0">
    <path d="M10 27 C14 22.5 18 22.5 22 25.5 C27 22.5 33 22 38 25.5 V27 Z"/>
    <circle cx="33" cy="14.5" r="2.6"/>
    </g>
    <circle data-part="power" class="ko" cx="24" cy="34.3" r="1.7"/>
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
    <path class="s" d="M21 38 H27 V41 H33 A1.5 1.5 0 0 1 33 44 H15 A1.5 1.5 0 0 1 15 41 H21 Z"/>
    <path class="s" d="M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z"/>
    <rect class="s lt" x="8.5" y="10.5" width="31" height="17.5" rx="3"/>
    <g data-part="screenOn" opacity="0">
    <path d="M12 25 C15 22 18 22 21 24 C25 21.5 30 21.5 35 24.5"/>
    <circle class="dot" cx="32" cy="15.5" r="2"/>
    </g>
    <circle data-part="power" class="dot" cx="24" cy="34" r="1.7"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 1: [40.4, 7.4] },
  parts: { base: null, screenOn: "base", power: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "click", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
