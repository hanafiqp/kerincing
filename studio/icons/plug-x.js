// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "plug-x", label: "Plug x", group: "Hardware", story: "Plug pulls out, x shakes no", color: "#FFC233", accent: "#FF5263", accent2: "#C9D3E0",
  body: "rubber", size: 0.7,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g transform="rotate(30 24 24)">
    <g data-part="plug">
    <g data-part="sparks" opacity="0" fill="none" stroke="#FF8A3D" stroke-width="2.2" stroke-linecap="round">
    <path d="M14.5 6 L11.5 4.5"/>
    <path d="M24 5 V2"/>
    <path d="M33.5 6 L36.5 4.5"/>
    </g>
    <rect x="16.5" y="3" width="4.5" height="10" rx="2.2" fill="#C9D3E0"/>
    <rect x="27" y="3" width="4.5" height="10" rx="2.2" fill="#C9D3E0"/>
    <rect x="21.5" y="35" width="5" height="10" rx="2" fill="#D99A0B"/>
    <path class="sh" d="M16 11 H32 A4 4 0 0 1 36 15 V22 C36 28 32.5 31.5 28.5 32.5 V37 H19.5 V32.5 C15.5 31.5 12 28 12 22 V15 A4 4 0 0 1 16 11 Z" fill="#D99A0B" transform="translate(0 1.4)"/>
    <path d="M16 11 H32 A4 4 0 0 1 36 15 V22 C36 28 32.5 31.5 28.5 32.5 V37 H19.5 V32.5 C15.5 31.5 12 28 12 22 V15 A4 4 0 0 1 16 11 Z" fill="#FFC233"/>
    <rect x="16" y="15.5" width="16" height="8" rx="3" fill="#FFF0C7"/>
    <rect class="dt" x="19" y="18.6" width="10" height="1.8" rx=".9" fill="#D99A0B" opacity=".5"/>
    <rect class="hl" x="15" y="12.6" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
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
    <g transform="rotate(30 24 24)">
    <g data-part="plug">
    <g data-part="sparks" opacity="0">
    <rect x="10.222949016875157" y="4.15" width="5.554101966249685" height="2.2" rx="1.1" transform="rotate(-153.43 13 5.25)"/>
    <rect x="21.4" y="2.4" width="5.2" height="2.2" rx="1.1" transform="rotate(-90.00 24 3.5)"/>
    <rect x="32.222949016875155" y="4.15" width="5.554101966249685" height="2.2" rx="1.1" transform="rotate(-26.57 35 5.25)"/>
    </g>
    <rect x="16.5" y="3" width="4.5" height="10" rx="2.2"/>
    <rect x="27" y="3" width="4.5" height="10" rx="2.2"/>
    <rect x="21.5" y="35" width="5" height="10" rx="2"/>
    <path class="gap" d="M16 11 H32 A4 4 0 0 1 36 15 V22 C36 28 32.5 31.5 28.5 32.5 V37 H19.5 V32.5 C15.5 31.5 12 28 12 22 V15 A4 4 0 0 1 16 11 Z"/>
    <path d="M16 11 H32 A4 4 0 0 1 36 15 V22 C36 28 32.5 31.5 28.5 32.5 V37 H19.5 V32.5 C15.5 31.5 12 28 12 22 V15 A4 4 0 0 1 16 11 Z"/>
    <rect class="ko" x="16" y="15.5" width="16" height="8" rx="3"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g transform="rotate(30 24 24)">
    <g data-part="plug">
    <g data-part="sparks" opacity="0">
    <path d="M14.5 6 L11.5 4.5"/>
    <path d="M24 5 V2"/>
    <path d="M33.5 6 L36.5 4.5"/>
    </g>
    <rect class="s a2" x="16.5" y="3" width="4.5" height="10" rx="2.2"/>
    <rect class="s a2" x="27" y="3" width="4.5" height="10" rx="2.2"/>
    <rect class="s" x="21.5" y="35" width="5" height="10" rx="2"/>
    <path class="s" d="M16 11 H32 A4 4 0 0 1 36 15 V22 C36 28 32.5 31.5 28.5 32.5 V37 H19.5 V32.5 C15.5 31.5 12 28 12 22 V15 A4 4 0 0 1 16 11 Z"/>
    <rect class="s lt" x="16" y="15.5" width="16" height="8" rx="3"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 3: "M18.75 4.3 L18.75 11.7", 4: "M29.25 4.3 L29.25 11.7", 5: "M24 36.3 L24 43.7", 6: [74, 6.4] },
  parts: { base: null, plug: "base", sparks: "plug", mark: null },
  motion: [
    { verb: "slide", by: [0, -3.4], hold: 50, material: "switch", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
