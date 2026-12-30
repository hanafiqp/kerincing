// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smartwatch-bolt", label: "Smartwatch bolt", group: "Device actions", story: "Watch taps the wrist, bolt zaps", color: "#FF8A3D", accent: "#5B7CFF", accent2: "#5B6CFF",
  body: "glass", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="watch">
    <rect x="15" y="4" width="18" height="11" rx="3" fill="#5B6CFF"/>
    <rect x="15" y="33" width="18" height="11" rx="3" fill="#5B6CFF"/>
    <rect class="dt" x="22.5" y="39" width="3" height="3" rx="1.5" fill="#3D4CD1"/>
    <rect x="35" y="20" width="5" height="8" rx="1.8" fill="#D9661C"/>
    <path class="sh" d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z" fill="#D9661C" transform="translate(0 1.4)"/>
    <path d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z" fill="#FF8A3D"/>
    <rect x="14.5" y="14.5" width="19" height="19" rx="4" fill="#FFE6D2"/>
    <path data-part="heart" d="M24 29 C20 26.2 18.5 24 18.5 22 A2.75 2.75 0 0 1 24 21 A2.75 2.75 0 0 1 29.5 22 C29.5 24 28 26.2 24 29 Z" fill="#FF8A3D"/>
    <rect class="hl" x="16.5" y="16" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.1 25.85 L29.35 36.35 H34.85 L33.1 43.35 L41.85 32.6 H36.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M38.1 25.85 L29.35 36.35 H34.85 L33.1 43.35 L41.85 32.6 H36.6 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="watch">
    <rect x="15" y="4" width="18" height="11" rx="3"/>
    <rect x="15" y="33" width="18" height="11" rx="3"/>
    <rect class="ko dt" x="22.5" y="39" width="3" height="3" rx="1.5"/>
    <rect x="35" y="20" width="5" height="8" rx="1.8"/>
    <path class="gap" d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z"/>
    <path d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z"/>
    <rect class="ko" x="14.5" y="14.5" width="19" height="19" rx="4"/>
    <path data-part="heart" d="M24 29 C20 26.2 18.5 24 18.5 22 A2.75 2.75 0 0 1 24 21 A2.75 2.75 0 0 1 29.5 22 C29.5 24 28 26.2 24 29 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.1 25.85 L29.35 36.35 H34.85 L33.1 43.35 L41.85 32.6 H36.6 Z"/>
    <path d="M38.1 25.85 L29.35 36.35 H34.85 L33.1 43.35 L41.85 32.6 H36.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="watch">
    <rect class="s a2" x="15" y="4" width="18" height="11" rx="3"/>
    <rect class="s a2" x="15" y="33" width="18" height="11" rx="3"/>
    <rect class="s" x="35" y="20" width="5" height="8" rx="1.8"/>
    <path class="s" d="M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z"/>
    <rect class="s lt" x="14.5" y="14.5" width="19" height="19" rx="4"/>
    <path data-part="heart" class="s" d="M24 29 C20 26.2 18.5 24 18.5 22 A2.75 2.75 0 0 1 24 21 A2.75 2.75 0 0 1 29.5 22 C29.5 24 28 26.2 24 29 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.1 25.85 L29.35 36.35 H34.85 L33.1 43.35 L41.85 32.6 H36.6 Z"/>
    </g>`,
  pen: { 3: [3.2, 6.6], 4: 0 },
  parts: { base: null, watch: "base", heart: "watch", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "beep", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150 },
  ],
};
