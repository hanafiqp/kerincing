// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hard-hat-clock", label: "Hard hat clock", group: "Tool actions", story: "Hat goes on, hands tick", color: "#FFC21A", accent: "#B98CFF", accent2: "#8FA6CC",
  body: "plastic", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="hat">
    <path class="sh" d="M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z" fill="#D99A00" transform="translate(0 0)"/>
    <path d="M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z" fill="#FFC21A"/>
    <path class="dt" d="M21.5 11.4 V31 H26.5 V11.4 Q24 11 21.5 11.4 Z" fill="#D99A00" opacity=".5"/>
    <path class="hl" d="M12 25 C12.5 20 15 16.5 18 14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <path class="sh" d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z" fill="#D99A00" transform="translate(0 1.4)"/>
    <path d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z" fill="#FFC21A"/>
    <path d="M21 18 H27 A2.5 2.5 0 0 1 29.5 20.5 V24.5 A2.5 2.5 0 0 1 27 27 H21 A2.5 2.5 0 0 1 18.5 24.5 V20.5 A2.5 2.5 0 0 1 21 18 Z" fill="#3D4A66"/>
    <circle cx="24" cy="22.5" r="3" fill="#8FA6CC"/>
    <circle data-part="lamp" cx="24" cy="22.5" r="3.6" fill="#FFF08A" opacity="0"/>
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
    <g data-part="hat">
    <path d="M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z"/>
    <path class="gap" d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z"/>
    <path d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z"/>
    <path class="ko" d="M21 18 H27 A2.5 2.5 0 0 1 29.5 20.5 V24.5 A2.5 2.5 0 0 1 27 27 H21 A2.5 2.5 0 0 1 18.5 24.5 V20.5 A2.5 2.5 0 0 1 21 18 Z"/>
    <circle cx="24" cy="22.5" r="2.4"/>
    <circle data-part="lamp" class="lit" cx="24" cy="22.5" r="3.6" opacity="0"/>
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
    <g data-part="hat">
    <path class="s" d="M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z"/>
    <path class="dt" d="M24 13 V18"/>
    <path class="s" d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z"/>
    <path class="s a2" d="M21 18 H27 A2.5 2.5 0 0 1 29.5 20.5 V24.5 A2.5 2.5 0 0 1 27 27 H21 A2.5 2.5 0 0 1 18.5 24.5 V20.5 A2.5 2.5 0 0 1 21 18 Z"/>
    <rect data-part="lamp" class="lit" x="19.5" y="19" width="9" height="7" rx="1.6" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [38, 6.5], 2: "M42.7 33.49 L5.3 33.49", 5: [0.2, 6.2] },
  parts: { base: null, hat: "base", lamp: "hat", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "knock", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
