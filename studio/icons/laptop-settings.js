// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "laptop-settings", label: "Laptop settings", group: "Device actions", story: "Laptop hops, gear turns", color: "#5B6CFF", accent: "#B98CFF",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [34.4, 7.4], 3: "M5.3 33.98 L42.7 33.98" },
  parts: { base: null, screen: "base", glare: "screen", deck: "base", shell: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
