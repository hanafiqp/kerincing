// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shower-clock", label: "Shower clock", group: "Room & key actions", story: "Water runs, hands tick", color: "#3C8CE7", accent: "#B98CFF", accent2: "#4fb3ee",
  body: "metal", size: 0.7,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="water" opacity="0" fill="none" stroke="#7FC4FF" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 3">
    <path d="M23.5 23.5 L21.5 42"/>
    <path d="M27.8 23.5 L27 42"/>
    <path d="M32 23.5 L32.5 42"/>
    <path d="M36.2 23.5 L38 42"/>
    </g>
    <path class="sh" d="M8 41 V12 A5 5 0 0 1 13 7 H28.5 A3 3 0 0 1 31.5 10 V13 H28 V11.5 A1 1 0 0 0 27 10.5 H13 A1.5 1.5 0 0 0 11.5 12 V41 Z" fill="#2566B8" transform="translate(0 1.2)"/>
    <path d="M8 41 V12 A5 5 0 0 1 13 7 H28.5 A3 3 0 0 1 31.5 10 V13 H28 V11.5 A1 1 0 0 0 27 10.5 H13 A1.5 1.5 0 0 0 11.5 12 V41 Z" fill="#3C8CE7"/>
    <path class="sh" d="M23 13 H36.5 L40 19 A1.5 1.5 0 0 1 38.7 21.2 H20.8 A1.5 1.5 0 0 1 19.5 19 Z" fill="#2566B8" transform="translate(0 1.2)"/>
    <path d="M23 13 H36.5 L40 19 A1.5 1.5 0 0 1 38.7 21.2 H20.8 A1.5 1.5 0 0 1 19.5 19 Z" fill="#3C8CE7"/>
    <rect class="dt" x="22.5" y="19.2" width="15" height="1.6" rx=".8" fill="#CFE3FA" opacity=".7"/>
    <rect x="6" y="40" width="7.5" height="3.5" rx="1.5" fill="#2566B8"/>
    <g data-part="handle">
    <rect x="9.75" y="26.5" width="7.5" height="3" rx="1.5" fill="#2566B8"/>
    <circle cx="9.75" cy="28" r="3.2" fill="#CFE3FA"/>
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
    <g data-part="water" opacity="0">
    <rect x="22.4" y="22.4" width="5.36" height="2.2" rx="1.1" transform="rotate(96.17 23.5 23.5)"/>
    <rect x="21.64" y="29.43" width="5.36" height="2.2" rx="1.1" transform="rotate(96.17 22.74 30.53)"/>
    <rect x="20.88" y="36.46" width="5.36" height="2.2" rx="1.1" transform="rotate(96.17 21.98 37.56)"/>
    <rect x="26.7" y="22.4" width="5.35" height="2.2" rx="1.1" transform="rotate(92.48 27.8 23.5)"/>
    <rect x="26.4" y="29.43" width="5.35" height="2.2" rx="1.1" transform="rotate(92.48 27.5 30.53)"/>
    <rect x="26.09" y="36.46" width="5.35" height="2.2" rx="1.1" transform="rotate(92.48 27.19 37.56)"/>
    <rect x="30.9" y="22.4" width="5.35" height="2.2" rx="1.1" transform="rotate(88.45 32 23.5)"/>
    <rect x="31.09" y="29.43" width="5.35" height="2.2" rx="1.1" transform="rotate(88.45 32.19 30.53)"/>
    <rect x="31.28" y="36.46" width="5.35" height="2.2" rx="1.1" transform="rotate(88.45 32.38 37.56)"/>
    <rect x="35.1" y="22.4" width="5.36" height="2.2" rx="1.1" transform="rotate(84.44 36.2 23.5)"/>
    <rect x="35.78" y="29.43" width="5.36" height="2.2" rx="1.1" transform="rotate(84.44 36.88 30.53)"/>
    <rect x="36.47" y="36.46" width="5.36" height="2.2" rx="1.1" transform="rotate(84.44 37.57 37.56)"/>
    </g>
    <path d="M8 41 V12 A5 5 0 0 1 13 7 H28.5 A3 3 0 0 1 31.5 10 V13 H28 V11.5 A1 1 0 0 0 27 10.5 H13 A1.5 1.5 0 0 0 11.5 12 V41 Z"/>
    <path d="M23 13 H36.5 L40 19 A1.5 1.5 0 0 1 38.7 21.2 H20.8 A1.5 1.5 0 0 1 19.5 19 Z"/>
    <rect x="6" y="40" width="7.5" height="3.5" rx="1.5"/>
    <rect class="ko dt" x="22.5" y="19.2" width="15" height="1.6" rx=".8"/>
    <g data-part="handle">
    <circle class="gap" cx="9.75" cy="28" r="3.2"/>
    <rect x="9.75" y="26.5" width="7.5" height="3" rx="1.5"/>
    <circle cx="9.75" cy="28" r="3.2"/>
    <circle class="ko" cx="9.75" cy="28" r="1.1"/>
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
    <g data-part="water" class="liq" opacity="0" stroke-dasharray="4 3">
    <path d="M23.5 23.5 L21.5 42"/>
    <path d="M27.8 23.5 L27 42"/>
    <path d="M32 23.5 L32.5 42"/>
    <path d="M36.2 23.5 L38 42"/>
    </g>
    <path class="s" d="M6.75 40.5 V11.5 A5.75 5.75 0 0 1 12.5 5.75 H28.5 A3.5 3.5 0 0 1 32 9.25 V13 H27.5 V12.75 A1 1 0 0 0 26.5 11.75 H13.75 A1 1 0 0 0 12.75 12.75 V40.5 A3 3 0 0 1 6.75 40.5 Z"/>
    <path class="s" d="M23 13 H36.5 L40 19 A1.5 1.5 0 0 1 38.7 21.2 H20.8 A1.5 1.5 0 0 1 19.5 19 Z"/>
    <g data-part="handle">
    <path d="M12 28 H17"/>
    <circle class="s lt" cx="9.75" cy="28" r="3.4"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 4: "M9.75 42.2 L9.75 10.97 L11.97 8.75 L24.63 8.75 Q25.83 8.75 27 9.06 Q28.17 9.38 29.37 9.4 L30.77 9.43", 5: [5, 6.2], 8: [48.2, 6.2] },
  parts: { base: null, water: "base", handle: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "water", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
