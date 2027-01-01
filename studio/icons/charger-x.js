// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "charger-x", label: "Charger x", group: "Device states", story: "Power flows, x shakes no", color: "#34C759", accent: "#FF5263", accent2: "#C9D3E0",
  body: "plastic", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="16.5" y="4" width="4" height="8" rx="1.2" fill="#C9D3E0"/>
    <rect x="27.5" y="4" width="4" height="8" rx="1.2" fill="#C9D3E0"/>
    <rect x="21.5" y="32" width="5" height="8" fill="#23963F"/>
    <rect x="19" y="38" width="10" height="6" rx="2" fill="#34C759"/>
    <path class="sh" d="M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z" fill="#23963F" transform="translate(0 1.6)"/>
    <path d="M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z" fill="#34C759"/>
    <path d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z" fill="#D9F7E1"/>
    <path data-part="boltGlow" d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z" fill="#FFE45C" opacity="0"/>
    <rect class="hl" x="14" y="12" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <rect x="16.5" y="4" width="4" height="8" rx="1.2"/>
    <rect x="27.5" y="4" width="4" height="8" rx="1.2"/>
    <rect x="21.5" y="32" width="5" height="8"/>
    <rect x="19" y="38" width="10" height="6" rx="2"/>
    <path d="M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z"/>
    <path class="ko" d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z"/>
    <path data-part="boltGlow" d="M24.6 17.5 L21.5 22 H24.5 L23.8 25.5 L27 21.2 H24.2 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <rect class="s a2" x="16.5" y="4" width="4" height="8" rx="1.2"/>
    <rect class="s a2" x="27.5" y="4" width="4" height="8" rx="1.2"/>
    <rect class="s" x="21.5" y="32" width="5" height="8"/>
    <rect class="s" x="19" y="38" width="10" height="6" rx="2"/>
    <path class="s" d="M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z"/>
    <path class="s lt" d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z"/>
    <path data-part="boltGlow" class="lit" d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: "M18.5 5.3 L18.5 10.7", 1: "M29.5 5.3 L29.5 10.7", 4: [20.6, 6.6], 7: [48.2, 6.2] },
  parts: { base: null, boltGlow: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "charge", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
