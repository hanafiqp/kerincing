// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "washing-machine-pause", label: "Washing machine pause", group: "Laundry & cleaning actions", story: "Drum turns, bars press in", color: "#4C6EF5", accent: "#FF8F4A",
  body: "metal", size: 2.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="machine">
    <path class="sh" d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z" fill="#3451C9" transform="translate(0 1.5)"/>
    <path d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z" fill="#4C6EF5"/>
    <rect x="6" y="12.6" width="36" height="1.6" fill="#3451C9"/>
    <rect class="dt" x="17" y="7.6" width="9" height="2.2" rx="1.1" fill="#DCE4FF"/>
    <circle cx="35" cy="8.6" r="2.6" fill="#DCE4FF"/>
    <circle cx="12" cy="8.6" r="1.8" fill="#2B3A8C"/>
    <circle data-part="lamp" cx="12" cy="8.6" r="1.8" fill="#FFD23F" opacity="0"/>
    <path d="M12 28.5 A12 12 0 1 0 36 28.5 A12 12 0 1 0 12 28.5 Z" fill="#3451C9"/>
    <path d="M15.2 28.5 A8.8 8.8 0 1 0 32.8 28.5 A8.8 8.8 0 1 0 15.2 28.5 Z" fill="#CFEFFF"/>
    <g data-part="drum">
    <path d="M16.2 30 C18 36 28 36.5 31 31.5 C26.5 33.5 20.5 33.2 16.2 30 Z" fill="#FF6B9A"/>
    <path d="M31.8 27 C30 21 20 20.5 17 25.5 C21.5 23.5 27.5 23.8 31.8 27 Z" fill="#DCE4FF"/>
    </g>
    <rect class="dt" x="35.4" y="25.5" width="2" height="6" rx="1" fill="#DCE4FF"/>
    <rect class="hl" x="10" y="16.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF8F4A"/>
    <path d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z" fill="#fff"/>
    <path d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="machine">
    <path d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <rect class="ko" x="6" y="12.6" width="36" height="1.8"/>
    <circle class="ko" cx="35" cy="8.6" r="2.4"/>
    <rect class="ko dt" x="17" y="7.6" width="9" height="2.2" rx="1.1"/>
    <circle class="ko" cx="12" cy="8.6" r="1.8"/>
    <circle data-part="lamp" class="lit" cx="12" cy="8.6" r="2.2" opacity="0"/>
    <path class="gap" d="M12 28.5 A12 12 0 1 0 36 28.5 A12 12 0 1 0 12 28.5 Z"/>
    <path d="M12 28.5 A12 12 0 1 0 36 28.5 A12 12 0 1 0 12 28.5 Z"/>
    <path class="ko" d="M15.2 28.5 A8.8 8.8 0 1 0 32.8 28.5 A8.8 8.8 0 1 0 15.2 28.5 Z"/>
    <g data-part="drum">
    <path d="M16.2 30 C18 36 28 36.5 31 31.5 C26.5 33.5 20.5 33.2 16.2 30 Z"/>
    <path d="M31.8 27 C30 21 20 20.5 17 25.5 C21.5 23.5 27.5 23.8 31.8 27 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z"/>
    <path class="ko" d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="machine">
    <path class="s" d="M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z"/>
    <path d="M6 13.5 H42"/>
    <circle class="s" cx="35" cy="8.6" r="2"/>
    <circle data-part="lamp" class="lit" cx="12" cy="8.6" r="2.4" opacity="0"/>
    <path class="s lt" d="M13 28.5 A11 11 0 1 0 35 28.5 A11 11 0 1 0 13 28.5 Z"/>
    <g data-part="drum">
    <path d="M17.5 30.5 C20 34.5 27 35 30 32"/>
    <path d="M30.5 26.5 C28 22.5 21 22 18 25"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.9 30.7 H33.8 A.9 .9 0 0 1 34.7 31.6 V37.6 A.9 .9 0 0 1 33.8 38.5 H32.9 A.9 .9 0 0 1 32 37.6 V31.6 A.9 .9 0 0 1 32.9 30.7 Z"/>
    <path class="s lt" d="M37.4 30.7 H38.3 A.9 .9 0 0 1 39.2 31.6 V37.6 A.9 .9 0 0 1 38.3 38.5 H37.4 A.9 .9 0 0 1 36.5 37.6 V31.6 A.9 .9 0 0 1 37.4 30.7 Z"/>
    </g>`,
  pen: { 0: [9.2, 7.4] },
  parts: { base: null, machine: "base", lamp: "machine", drum: "machine", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "motor", part: "base" },
    { part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150 },
  ],
};
