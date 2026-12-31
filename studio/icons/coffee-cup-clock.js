// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coffee-cup-clock", label: "Coffee cup clock", group: "Everyday actions", story: "Cup clinks, hands tick", color: "#F26B3A", accent: "#B98CFF",
  body: "ceramic", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="steam" opacity="0">
    <g data-part="puffs" fill="none" stroke="#F7B096" stroke-width="2.4" stroke-linecap="round">
    <path d="M14 13 C12 10.5 16 9 14 5.5"/>
    <path d="M20 13 C18 10.5 22 9 20 5.5"/>
    </g>
    </g>
    <g data-part="spoon">
    <path d="M21 30 L30.5 7.5" fill="none" stroke="#C9D1DB" stroke-width="3" stroke-linecap="round"/>
    </g>
    <path class="sh" d="M6 38 H42 A2 2 0 0 1 42 42 H6 A2 2 0 0 1 6 38 Z" fill="#C24A1F" transform="translate(0 1.5)"/>
    <path d="M6 38 H42 A2 2 0 0 1 42 42 H6 A2 2 0 0 1 6 38 Z" fill="#F26B3A"/>
    <path class="sh" d="M33 20.5 H35.5 A4.5 4.5 0 0 1 35.5 29.5 H32.5" fill="none" stroke="#C24A1F" stroke-width="3.4" stroke-linecap="round" transform="translate(0 1.5)"/>
    <path d="M33 20.5 H35.5 A4.5 4.5 0 0 1 35.5 29.5 H32.5" fill="none" stroke="#F26B3A" stroke-width="3.4" stroke-linecap="round"/>
    <path class="sh" d="M9 16 H33 V29 A9 9 0 0 1 24 38 H18 A9 9 0 0 1 9 29 Z" fill="#C24A1F" transform="translate(0 1.5)"/>
    <path d="M9 16 H33 V29 A9 9 0 0 1 24 38 H18 A9 9 0 0 1 9 29 Z" fill="#F26B3A"/>
    <rect class="dt" x="11" y="16" width="20" height="2.6" rx="1.3" fill="#7A4126"/>
    <rect class="hl" x="12.5" y="21" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="steam" opacity="0">
    <g data-part="puffs">
    <path d="M12.8 13 C10.8 10.5 14.8 9.025 12.8 5.5 A1.2 1.2 0 0 1 15.2 5.5 C17.2 9.025 13.2 10.5 15.2 13 A1.2 1.2 0 0 1 12.8 13 Z"/>
    <path d="M18.8 13 C16.8 10.5 20.8 9.025 18.8 5.5 A1.2 1.2 0 0 1 21.2 5.5 C23.2 9.025 19.2 10.5 21.2 13 A1.2 1.2 0 0 1 18.8 13 Z"/>
    </g>
    </g>
    <g data-part="spoon">
    <rect x="24.25" y="6.55" width="3" height="24.4" rx="1.5" transform="rotate(22.9 25.75 18.75)"/>
    </g>
    <path d="M6 38 H42 A2 2 0 0 1 42 42 H6 A2 2 0 0 1 6 38 Z"/>
    <circle cx="35.5" cy="25" r="6"/>
    <circle class="ko" cx="35.8" cy="25" r="2.6"/>
    <path class="gap" d="M9 16 H33 V29 A9 9 0 0 1 24 38 H18 A9 9 0 0 1 9 29 Z"/>
    <path d="M9 16 H33 V29 A9 9 0 0 1 24 38 H18 A9 9 0 0 1 9 29 Z"/>
    <rect class="ko dt" x="12" y="19" width="18" height="2" rx="1"/>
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
    <g data-part="steam" opacity="0">
    <g data-part="puffs">
    <path d="M14 13 C12 10.5 16 9.025 14 5.5"/>
    <path d="M20 13 C18 10.5 22 9.025 20 5.5"/>
    </g>
    </g>
    <g data-part="spoon">
    <path d="M21 30 L30.5 7.5"/>
    </g>
    <path class="s" d="M6.5 38 H41.5 A2.5 2.5 0 0 1 41.5 43 H6.5 A2.5 2.5 0 0 1 6.5 38 Z"/>
    <path d="M33 20.5 H35.5 A4.5 4.5 0 0 1 35.5 29.5 H32.5"/>
    <path class="s" d="M9 16 H33 V29 A9 9 0 0 1 24 38 H18 A9 9 0 0 1 9 29 Z"/>
    <path d="M12 19.5 H30"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 3: "M42.7 40.5 L5.3 40.5", 5: [6.2, 6.2] },
  parts: { base: null, steam: "base", puffs: "steam", spoon: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "clink", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
