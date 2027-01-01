// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dog-clock", label: "Dog clock", group: "Plant & pet actions", story: "Dog barks, hands tick", color: "#F2A65A", accent: "#B98CFF", accent2: "#B8682E",
  body: "creature", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tail">
    <path class="sh" d="M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z" fill="#CC7F35" transform="translate(0 1)"/>
    <path d="M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z" fill="#F2A65A"/>
    </g>
    <path class="sh" d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z" fill="#CC7F35" transform="translate(0 1.4)"/>
    <path d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z" fill="#F2A65A"/>
    <path class="dt" d="M12.5 43.5 C11.5 38 14 33.5 19.5 33" fill="none" stroke="#CC7F35" stroke-width="1.8" stroke-linecap="round"/>
    <rect class="dt" x="26" y="33" width="1.8" height="10" rx=".9" fill="#CC7F35"/>
    <g data-part="head">
    <path class="sh" d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z" fill="#CC7F35" transform="translate(0 1.2)"/>
    <path d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z" fill="#F2A65A"/>
    <path d="M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z" fill="#B8682E"/>
    <circle cx="31" cy="14.5" r="1.7" fill="#3B2A2A"/>
    <circle cx="41.8" cy="16.6" r="1.9" fill="#3B2A2A"/>
    <path class="dt" d="M36 21 Q38.5 22 41 21" fill="none" stroke="#CC7F35" stroke-width="1.6" stroke-linecap="round"/>
    <rect class="hl" x="26" y="10.5" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="tail">
    <path d="M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z"/>
    </g>
    <path class="gap" d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z"/>
    <path d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z"/>
    <g data-part="head">
    <path class="gap" d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z"/>
    <path d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z"/>
    <path class="gap" d="M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z"/>
    <path d="M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z"/>
    <circle class="ko" cx="31" cy="14.5" r="1.8"/>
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
    <g data-part="tail">
    <path class="s" d="M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z"/>
    </g>
    <path class="s" d="M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z"/>
    <path class="dt" d="M12.5 43 C11.5 38 14 33.5 19.5 33"/>
    <g data-part="head">
    <path class="s" d="M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z"/>
    <path class="s a2" d="M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z"/>
    <circle class="dot" cx="31" cy="14.5" r="1.2"/>
    <circle class="dot" cx="41.8" cy="16.6" r="1.4"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: "M10.4 32.98 L9.18 32.05 Q8.24 31.33 7.54 30.38 Q6.84 29.43 6.42 28.35 Q6 27.26 5.86 26.11 L5.57 23.86", 1: [15.2, 6.2], 3: [15.8, 6.2], 4: "M23.05 10.55 L21.56 14.88 Q20.99 16.54 21.13 18.29 L21.27 20.04" },
  parts: { base: null, tail: "base", head: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "woof", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
