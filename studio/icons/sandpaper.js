// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sandpaper", label: "Sandpaper", group: "Outdoors & workshop", story: "Smooth as a pebble", color: "#C98A3A", accent: "#A9683A",
  body: "paper", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sheet">
    <path class="sh" d="M6 5 H35 A4 4 0 0 1 39 9 V32 C39 39 45 37 45 42 A3 3 0 0 1 42 44.6 H16 A6 6 0 0 1 10 38.6 V13 H8 A4 4 0 0 1 6 5 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M6 5 H35 A4 4 0 0 1 39 9 V32 C39 39 45 37 45 42 A3 3 0 0 1 42 44.6 H16 A6 6 0 0 1 10 38.6 V13 H8 A4 4 0 0 1 6 5 Z" fill="#C98A3A"/>
    <circle cx="18" cy="14" r="1.9" fill="#FFE3B0"/>
    <circle cx="26" cy="12.6" r="1.9" fill="#FFE3B0"/>
    <circle cx="32" cy="18" r="1.9" fill="#FFE3B0"/>
    <circle cx="20" cy="22" r="1.9" fill="#FFE3B0"/>
    <circle cx="28" cy="25.6" r="1.9" fill="#FFE3B0"/>
    <circle cx="18" cy="31" r="1.9" fill="#FFE3B0"/>
    <circle cx="26.6" cy="35" r="1.9" fill="#FFE3B0"/>
    <circle cx="33" cy="32" r="1.9" fill="#FFE3B0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="gap" d="M6 5 H35 A4 4 0 0 1 39 9 V32 C39 39 45 37 45 42 A3 3 0 0 1 42 44.6 H16 A6 6 0 0 1 10 38.6 V13 H8 A4 4 0 0 1 6 5 Z"/>
    <path d="M6 5 H35 A4 4 0 0 1 39 9 V32 C39 39 45 37 45 42 A3 3 0 0 1 42 44.6 H16 A6 6 0 0 1 10 38.6 V13 H8 A4 4 0 0 1 6 5 Z"/>
    <circle class="ko" cx="18" cy="14" r="1.9"/>
    <circle class="ko" cx="26" cy="12.6" r="1.9"/>
    <circle class="ko" cx="32" cy="18" r="1.9"/>
    <circle class="ko" cx="20" cy="22" r="1.9"/>
    <circle class="ko" cx="28" cy="25.6" r="1.9"/>
    <circle class="ko" cx="18" cy="31" r="1.9"/>
    <circle class="ko" cx="26.6" cy="35" r="1.9"/>
    <circle class="ko" cx="33" cy="32" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sheet">
    <path class="s" d="M6 5 H35 A4 4 0 0 1 39 9 V32 C39 39 45 37 45 42 A3 3 0 0 1 42 44.6 H16 A6 6 0 0 1 10 38.6 V13 H8 A4 4 0 0 1 6 5 Z"/>
    <circle class="dot" cx="18" cy="14" r="1.61"/>
    <circle class="dot" cx="26" cy="12.6" r="1.61"/>
    <circle class="dot" cx="32" cy="18" r="1.61"/>
    <circle class="dot" cx="20" cy="22" r="1.61"/>
    <circle class="dot" cx="28" cy="25.6" r="1.61"/>
    <circle class="dot" cx="18" cy="31" r="1.61"/>
    <circle class="dot" cx="26.6" cy="35" r="1.61"/>
    <circle class="dot" cx="33" cy="32" r="1.61"/>
    </g>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { all: null, sheet: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "rasp" },
  ],
};
