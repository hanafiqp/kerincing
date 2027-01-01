// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coffee-cup-search", label: "Coffee cup search", group: "Kitchen & dining actions", story: "Cup clinks, lens looks round", color: "#F26B3A", accent: "#46C8FF",
  body: "ceramic", size: 0.3,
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 3: "M42.7 40.5 L5.3 40.5", 5: [6.2, 6.2], 7: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, steam: "base", puffs: "steam", spoon: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
