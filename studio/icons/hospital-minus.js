// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hospital-minus", label: "Hospital minus", group: "Building actions", story: "Doors slide, minus slides", color: "#26C6A6", accent: "#FF8F4A",
  body: "stone", size: 7,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M17 7 H31 A2.5 2.5 0 0 1 33.5 9.5 V19 H40.5 A2.5 2.5 0 0 1 43 21.5 V44 H5 V21.5 A2.5 2.5 0 0 1 7.5 19 H14.5 V9.5 A2.5 2.5 0 0 1 17 7 Z" fill="#139C82" transform="translate(0 1.4)"/>
    <path d="M17 7 H31 A2.5 2.5 0 0 1 33.5 9.5 V19 H40.5 A2.5 2.5 0 0 1 43 21.5 V44 H5 V21.5 A2.5 2.5 0 0 1 7.5 19 H14.5 V9.5 A2.5 2.5 0 0 1 17 7 Z" fill="#26C6A6"/>
    <circle cx="24" cy="17.5" r="6.5" fill="#DDF7F0"/>
    <g data-part="cross">
    <path d="M22 12.8 H26 V15.5 H28.7 V19.5 H26 V22.2 H22 V19.5 H19.3 V15.5 H22 Z" fill="#FF5A5F" stroke="#FF5A5F" stroke-width="1" stroke-linejoin="round"/>
    </g>
    <rect x="7.5" y="24" width="4.5" height="10" rx="1.6" fill="#DDF7F0"/>
    <rect x="36" y="24" width="4.5" height="10" rx="1.6" fill="#DDF7F0"/>
    <path d="M19.5 44 V35.5 A2.5 2.5 0 0 1 22 33 H26 A2.5 2.5 0 0 1 28.5 35.5 V44 Z" fill="#DDF7F0"/>
    <path class="dt" d="M24 33 V44" stroke="#139C82" stroke-width="1.6"/>
    <rect class="hl" x="16.5" y="9" width="4" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF8F4A"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M17 7 H31 A2.5 2.5 0 0 1 33.5 9.5 V19 H40.5 A2.5 2.5 0 0 1 43 21.5 V44 H5 V21.5 A2.5 2.5 0 0 1 7.5 19 H14.5 V9.5 A2.5 2.5 0 0 1 17 7 Z"/>
    <circle class="ko" cx="24" cy="17.5" r="6.5"/>
    <g data-part="cross">
    <path d="M22 12.8 H26 V15.5 H28.7 V19.5 H26 V22.2 H22 V19.5 H19.3 V15.5 H22 Z"/>
    </g>
    <rect x="7.5" y="24" width="4.5" height="10" rx="1.6" class="ko"/>
    <rect x="36" y="24" width="4.5" height="10" rx="1.6" class="ko"/>
    <path class="ko" d="M19.5 44 V35.5 A2.5 2.5 0 0 1 22 33 H26 A2.5 2.5 0 0 1 28.5 35.5 V44 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M17 7 H31 A2.5 2.5 0 0 1 33.5 9.5 V19 H40.5 A2.5 2.5 0 0 1 43 21.5 V44 H5 V21.5 A2.5 2.5 0 0 1 7.5 19 H14.5 V9.5 A2.5 2.5 0 0 1 17 7 Z"/>
    <circle class="s lt" cx="24" cy="17.5" r="6.5"/>
    <g data-part="cross">
    <path class="s" d="M22 12.8 H26 V15.5 H28.7 V19.5 H26 V22.2 H22 V19.5 H19.3 V15.5 H22 Z"/>
    </g>
    <rect x="7.5" y="24" width="4.5" height="10" rx="1.6" class="s lt"/>
    <rect x="36" y="24" width="4.5" height="10" rx="1.6" class="s lt"/>
    <path class="s lt" d="M19.5 44 V35.5 A2.5 2.5 0 0 1 22 33 H26 A2.5 2.5 0 0 1 28.5 35.5 V44 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6"/>
    </g>`,
  pen: { 0: [5, 7.4], 3: "M9.75 25.3 L9.75 32.7", 4: "M38.25 25.3 L38.25 32.7" },
  parts: { base: null, cross: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "swoosh", part: "base" },
    { verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150 },
  ],
};
