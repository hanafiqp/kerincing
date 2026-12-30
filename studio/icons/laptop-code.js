// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "laptop-code", label: "Laptop code", group: "Device actions", story: "Laptop hops, brackets type", color: "#5B6CFF", accent: "#B98CFF",
  body: "metal", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="screen">
    <path class="sh" d="M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z" fill="#3D4CD1" transform="translate(0 1.2)"/>
    <path d="M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z" fill="#5B6CFF"/>
    <rect x="10.5" y="12.5" width="27" height="16" rx="1.5" fill="#DCE6FF"/>
    <rect class="dt" x="13.5" y="16" width="12" height="2.2" rx="1.1" fill="#8C9BFF"/>
    <rect class="dt" x="13.5" y="20.5" width="18" height="2.2" rx="1.1" fill="#8C9BFF" opacity=".6"/>
    <rect data-part="glare" x="10.5" y="12.5" width="27" height="16" rx="1.5" fill="#fff" opacity="0"/>
    </g>
    <g data-part="deck">
    <path class="sh" d="M4 31 H44 V34 A3 3 0 0 1 41 37 H7 A3 3 0 0 1 4 34 Z" fill="#3D4CD1" transform="translate(0 2)"/>
    <path d="M4 31 H44 V34 A3 3 0 0 1 41 37 H7 A3 3 0 0 1 4 34 Z" fill="#5B6CFF"/>
    <rect class="dt" x="19" y="31" width="10" height="1.8" rx=".9" fill="#3D4CD1"/>
    </g>
    <g data-part="shell" opacity="0">
    <path d="M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z" fill="#3D4CD1"/>
    <circle class="dt" cx="24" cy="20" r="2.4" fill="#5B6CFF"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#B98CFF"/>
    <path d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z" fill="#fff"/>
    <path d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z" fill="#fff"/>
    <path d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z" fill="#fff"/>
    <path d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="screen">
    <path d="M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z"/>
    <rect class="ko" x="10.5" y="12.5" width="27" height="15.5" rx="1.5"/>
    <rect class="dt" x="13.5" y="16" width="11" height="2.6" rx="1.3"/>
    <rect class="dt" x="13.5" y="21" width="17" height="2.6" rx="1.3"/>
    <rect data-part="glare" x="10.5" y="12.5" width="27" height="15.5" rx="1.5" opacity="0"/>
    </g>
    <g data-part="deck">
    <path class="gap" d="M6 31 H42 A2 2 0 0 1 44 33 V34 A3 3 0 0 1 41 37 H7 A3 3 0 0 1 4 34 V33 A2 2 0 0 1 6 31 Z"/>
    <path d="M6 31 H42 A2 2 0 0 1 44 33 V34 A3 3 0 0 1 41 37 H7 A3 3 0 0 1 4 34 V33 A2 2 0 0 1 6 31 Z"/>
    <rect class="ko dt" x="19" y="31" width="10" height="2.2" rx="1.1"/>
    </g>
    <g data-part="shell" opacity="0">
    <path class="gap" d="M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z"/>
    <path d="M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z"/>
    <circle class="ko" cx="24" cy="20" r="2.6"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z"/>
    <path class="ko" d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z"/>
    <path class="ko" d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z"/>
    <path class="ko" d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="screen">
    <path class="s" d="M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z"/>
    <rect class="s lt" x="12" y="13.5" width="24" height="13.5" rx="2"/>
    <rect data-part="glare" class="lit" x="12" y="13.5" width="24" height="13.5" rx="2" opacity="0"/>
    </g>
    <g data-part="deck">
    <path class="s" d="M6 31 H42 A2 2 0 0 1 44 33 V34 A3 3 0 0 1 41 37 H7 A3 3 0 0 1 4 34 V33 A2 2 0 0 1 6 31 Z"/>
    <path class="dt" d="M20 31 H28"/>
    </g>
    <g data-part="shell" opacity="0">
    <path class="s" d="M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z"/>
    <circle class="dot" cx="24" cy="20" r="2"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.7 31.7 L30.9 34.6 L33.7 37.5 M37.5 31.7 L40.3 34.6 L37.5 37.5"/>
    </g>`,
  pen: { 0: [34.4, 7.4], 3: "M5.3 33.98 L42.7 33.98", 7: [0.2, 5.6] },
  parts: { base: null, screen: "base", glare: "screen", deck: "base", shell: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
