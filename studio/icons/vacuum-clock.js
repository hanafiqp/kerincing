// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "vacuum-clock", label: "Vacuum cleaner clock", group: "Laundry & cleaning actions", story: "Vacuum hums, hands tick", color: "#FD7E14", accent: "#B98CFF",
  body: "plastic", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M22 25 A9 9 0 0 1 31 16" fill="none" stroke="#5C6B7A" stroke-width="3" stroke-linecap="round"/>
    <path class="dt" d="M22 25 A9 9 0 0 1 31 16" fill="none" stroke="#8796A5" stroke-width="3" stroke-dasharray=".8 2.2"/>
    <g data-part="wand">
    <path d="M31 16 L36.5 37" fill="none" stroke="#ADB5BD" stroke-width="2.6" stroke-linecap="round"/>
    <path class="sh" d="M31.25 36.5 H41.75 A2.25 2.25 0 0 1 44 38.75 V39 A2 2 0 0 1 42 41 H31 A2 2 0 0 1 29 39 V38.75 A2.25 2.25 0 0 1 31.25 36.5 Z" fill="#D9620A" transform="translate(0 1.2)"/>
    <path d="M31.25 36.5 H41.75 A2.25 2.25 0 0 1 44 38.75 V39 A2 2 0 0 1 42 41 H31 A2 2 0 0 1 29 39 V38.75 A2.25 2.25 0 0 1 31.25 36.5 Z" fill="#FD7E14"/>
    <circle cx="31" cy="16" r="2.8" fill="#D9620A"/>
    </g>
    <path class="sh" d="M4 34.5 V31 A9 9 0 0 1 13 22 H17 A9 9 0 0 1 26 31 V34.5 A3 3 0 0 1 23 37.5 H7 A3 3 0 0 1 4 34.5 Z" fill="#D9620A" transform="translate(0 1.4)"/>
    <path d="M4 34.5 V31 A9 9 0 0 1 13 22 H17 A9 9 0 0 1 26 31 V34.5 A3 3 0 0 1 23 37.5 H7 A3 3 0 0 1 4 34.5 Z" fill="#FD7E14"/>
    <circle cx="16" cy="29" r="2.2" fill="#9C4A07"/>
    <circle data-part="lamp" cx="16" cy="29" r="2.2" fill="#FFE066" opacity="0"/>
    <rect class="dt" x="20" y="27" width="3.5" height="1.6" rx=".8" fill="#FFE8CC"/>
    <rect class="hl" x="8" y="25.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <circle cx="10" cy="38" r="4.5" fill="#3A3F4B"/>
    <circle cx="10" cy="38" r="1.8" fill="#FFE8CC"/>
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
    <path d="M20.5 25 A10.5 10.5 0 0 1 31 14.5 V17.5 A7.5 7.5 0 0 0 23.5 25 Z"/>
    <g data-part="wand">
    <path d="M29.74 16.33 L35.24 37.33 A1.3 1.3 0 0 0 37.76 36.67 L32.26 15.67 A1.3 1.3 0 0 0 29.74 16.33 Z"/>
    <path class="gap" d="M31.25 36.5 H41.75 A2.25 2.25 0 0 1 44 38.75 V39 A2 2 0 0 1 42 41 H31 A2 2 0 0 1 29 39 V38.75 A2.25 2.25 0 0 1 31.25 36.5 Z"/>
    <path d="M31.25 36.5 H41.75 A2.25 2.25 0 0 1 44 38.75 V39 A2 2 0 0 1 42 41 H31 A2 2 0 0 1 29 39 V38.75 A2.25 2.25 0 0 1 31.25 36.5 Z"/>
    <circle cx="31" cy="16" r="2.8"/>
    </g>
    <path class="gap" d="M4 34.5 V31 A9 9 0 0 1 13 22 H17 A9 9 0 0 1 26 31 V34.5 A3 3 0 0 1 23 37.5 H7 A3 3 0 0 1 4 34.5 Z"/>
    <path d="M4 34.5 V31 A9 9 0 0 1 13 22 H17 A9 9 0 0 1 26 31 V34.5 A3 3 0 0 1 23 37.5 H7 A3 3 0 0 1 4 34.5 Z"/>
    <circle class="ko" cx="16" cy="29" r="2.2"/>
    <circle data-part="lamp" class="lit" cx="16" cy="29" r="1.3" opacity="0"/>
    <circle class="gap" cx="10" cy="38" r="4.5"/>
    <circle cx="10" cy="38" r="4.5"/>
    <circle class="ko" cx="10" cy="38" r="1.6"/>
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
    <path d="M22 25 A9 9 0 0 1 31 16"/>
    <g data-part="wand">
    <path d="M31 16 L36.5 37"/>
    <path class="s" d="M31.25 36.5 H41.75 A2.25 2.25 0 0 1 44 38.75 V39 A2 2 0 0 1 42 41 H31 A2 2 0 0 1 29 39 V38.75 A2.25 2.25 0 0 1 31.25 36.5 Z"/>
    </g>
    <path class="s" d="M4 34.5 V31 A9 9 0 0 1 13 22 H17 A9 9 0 0 1 26 31 V34.5 A3 3 0 0 1 23 37.5 H7 A3 3 0 0 1 4 34.5 Z"/>
    <circle data-part="lamp" class="lit" cx="16" cy="29" r="2.4" opacity="0"/>
    <circle class="s" cx="10" cy="38" r="4.2"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 2: "M42.7 38.75 L30.3 38.75", 3: [13.4, 6.2], 6: [48.2, 6.2] },
  parts: { base: null, wand: "base", lamp: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "motor", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
