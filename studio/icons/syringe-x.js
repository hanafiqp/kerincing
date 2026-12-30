// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "syringe-x", label: "Syringe x", group: "Health actions", story: "Plunger pushes, x shakes no", color: "#2EC4B6", accent: "#FF5263", accent2: "#7A86A8",
  body: "glass", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="39" y="23.1" width="4" height="1.8" rx=".9" fill="#A9B4C8"/>
    <path d="M18 15.5 H33 A3 3 0 0 1 36 18.5 V20.5 H38.5 A1 1 0 0 1 39.5 21.5 V26.5 A1 1 0 0 1 38.5 27.5 H36 V29.5 A3 3 0 0 1 33 32.5 H18 A3 3 0 0 1 15 29.5 V18.5 A3 3 0 0 1 18 15.5 Z" fill="#F2FBFF"/>
    <rect x="36" y="20.5" width="3.5" height="7" rx="1" fill="#1A9A8E"/>
    <rect x="17.5" y="18" width="16" height="12" rx="2" fill="#2EC4B6"/>
    <path class="dt" d="M23 15.5 V18.5 M27 15.5 V18.5 M31 15.5 V18.5" stroke="#1A9A8E" stroke-width="1.2"/>
    <g data-part="plunger">
    <rect x="8" y="22" width="11" height="4" fill="#DDF7F4"/>
    <rect x="16.5" y="18" width="4" height="12" rx="1.2" fill="#7A86A8"/>
    <rect class="sh" x="4" y="15" width="4" height="18" rx="2" fill="#1A9A8E" transform="translate(0 1)"/>
    <rect x="4" y="15" width="4" height="18" rx="2" fill="#2EC4B6"/>
    </g>
    <rect x="12.5" y="12" width="4" height="24" rx="2" fill="#1A9A8E"/>
    <rect class="hl" x="22" y="18" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path data-part="drop" d="M41.5 25.5 C43.3 27.5 44.5 28.8 44.5 30.5 A3 3 0 0 1 38.5 30.5 C38.5 28.8 39.7 27.5 41.5 25.5 Z" fill="#2EC4B6" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect x="38" y="23" width="5" height="2" rx="1"/>
    <path d="M18 15.5 H33 A3 3 0 0 1 36 18.5 V20.5 H38.5 A1 1 0 0 1 39.5 21.5 V26.5 A1 1 0 0 1 38.5 27.5 H36 V29.5 A3 3 0 0 1 33 32.5 H18 A3 3 0 0 1 15 29.5 V18.5 A3 3 0 0 1 18 15.5 Z"/>
    <rect class="ko" x="17.5" y="18" width="16.5" height="12" rx="1.5"/>
    <rect x="21.5" y="20.5" width="11" height="7" rx="1"/>
    <g data-part="plunger">
    <rect x="8" y="22" width="11" height="4"/>
    <rect class="gap" x="16.5" y="18" width="4" height="12" rx="1.2"/>
    <rect x="16.5" y="18" width="4" height="12" rx="1.2"/>
    <rect x="4" y="15" width="4" height="18" rx="2"/>
    </g>
    <rect class="gap" x="12.5" y="12" width="4" height="24" rx="2"/>
    <rect x="12.5" y="12" width="4" height="24" rx="2"/>
    <path data-part="drop" d="M41.5 25.5 C43.3 27.5 44.5 28.8 44.5 30.5 A3 3 0 0 1 38.5 30.5 C38.5 28.8 39.7 27.5 41.5 25.5 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path d="M39.5 24 H42.5"/>
    <path class="s" d="M14.5 12 A2 2 0 0 1 16.5 14 V15.5 H33 A3 3 0 0 1 36 18.5 V20.5 H38.5 A1 1 0 0 1 39.5 21.5 V26.5 A1 1 0 0 1 38.5 27.5 H36 V29.5 A3 3 0 0 1 33 32.5 H16.5 V34 A2 2 0 0 1 12.5 34 V14 A2 2 0 0 1 14.5 12 Z"/>
    <g data-part="plunger">
    <path d="M8 24 H12.5"/>
    <rect class="s a2" x="16.5" y="18" width="4" height="12" rx="1.2"/>
    <rect class="s" x="4" y="15" width="4" height="18" rx="2"/>
    </g>
    <path data-part="drop" class="s" d="M41.5 25.5 C43.3 27.5 44.5 28.8 44.5 30.5 A3 3 0 0 1 38.5 30.5 C38.5 28.8 39.7 27.5 41.5 25.5 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 1: [12.8, 6.8], 3: "M18.5 19.3 L18.5 28.7", 4: "M6 16.3 L6 31.7", 6: [0.2, 5.6] },
  parts: { base: null, plunger: "base", drop: "base", mark: null },
  motion: [
    { verb: "slide", by: [-1.6, 1.6], hold: 50, sfx: "squish", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
