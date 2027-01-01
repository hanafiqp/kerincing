// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "vending-machine-settings", label: "Vending machine settings", group: "Checkout actions", story: "Can drops, gear turns", color: "#12B886", accent: "#B98CFF", accent2: "#FF6B6B",
  body: "metal", size: 3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M11 4 H37 A3 3 0 0 1 40 7 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 V7 A3 3 0 0 1 11 4 Z" fill="#0B8A64" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A3 3 0 0 1 40 7 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 V7 A3 3 0 0 1 11 4 Z" fill="#12B886"/>
    <path d="M13.5 8 H27.5 A2 2 0 0 1 29.5 10 V29 A2 2 0 0 1 27.5 31 H13.5 A2 2 0 0 1 11.5 29 V10 A2 2 0 0 1 13.5 8 Z" fill="#E6FBF3"/>
    <path d="M13.5 34 H27.5 A2 2 0 0 1 29.5 36 V39 A2 2 0 0 1 27.5 41 H13.5 A2 2 0 0 1 11.5 39 V36 A2 2 0 0 1 13.5 34 Z" fill="#0B6E50"/>
    <path d="M14 11.5 H19.5 V18.5 H14 Z M22 11.5 H27.5 V18.5 H22 Z" fill="#FFC94D"/>
    <rect class="dt" x="12.5" y="19" width="16" height="1.4" rx=".7" fill="#0B8A64" opacity=".5"/>
    <rect class="dt" x="12.5" y="30" width="16" height="1" rx=".5" fill="#0B8A64" opacity=".5"/>
    <path d="M23 22.5 H27 A1.2 1.2 0 0 1 28.2 23.7 V29.5 A1 1 0 0 1 27.2 30.5 H22.8 A1 1 0 0 1 21.8 29.5 V23.7 A1.2 1.2 0 0 1 23 22.5 Z" fill="#FF6B6B"/>
    <rect class="dt" x="21.8" y="25" width="6.4" height="1.6" fill="#E6FBF3" opacity=".7"/>
    <rect x="32.5" y="9" width="3" height="7" rx="1.5" fill="#0B6E50"/>
    <rect class="dt" x="31.5" y="27" width="5" height="1.6" rx=".8" fill="#E6FBF3" opacity=".7"/>
    <rect class="dt" x="31.5" y="30.5" width="5" height="1.6" rx=".8" fill="#E6FBF3" opacity=".7"/>
    <g data-part="button">
    <rect x="31" y="19" width="6" height="5" rx="1.6" fill="#FFC94D"/>
    <rect data-part="glow" x="31" y="19" width="6" height="5" rx="1.6" fill="#fff" opacity="0"/>
    </g>
    <rect class="hl" x="10.5" y="6" width="1.6" height="12" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="can">
    <path d="M15.5 22.5 H19.5 A1.2 1.2 0 0 1 20.7 23.7 V29.5 A1 1 0 0 1 19.7 30.5 H15.3 A1 1 0 0 1 14.3 29.5 V23.7 A1.2 1.2 0 0 1 15.5 22.5 Z" fill="#FF6B6B"/>
    <rect class="dt" x="14.3" y="25" width="6.4" height="1.6" fill="#E6FBF3" opacity=".7"/>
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
    <path d="M11 4 H37 A3 3 0 0 1 40 7 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 V7 A3 3 0 0 1 11 4 Z"/>
    <path class="ko" d="M13.5 8 H27.5 A2 2 0 0 1 29.5 10 V29 A2 2 0 0 1 27.5 31 H13.5 A2 2 0 0 1 11.5 29 V10 A2 2 0 0 1 13.5 8 Z"/>
    <path class="ko" d="M13.5 34 H27.5 A2 2 0 0 1 29.5 36 V39 A2 2 0 0 1 27.5 41 H13.5 A2 2 0 0 1 11.5 39 V36 A2 2 0 0 1 13.5 34 Z"/>
    <path class="dt" d="M14 11.5 H19.5 V18.5 H14 Z M22 11.5 H27.5 V18.5 H22 Z"/>
    <path d="M23 22.5 H27 A1.2 1.2 0 0 1 28.2 23.7 V29.5 A1 1 0 0 1 27.2 30.5 H22.8 A1 1 0 0 1 21.8 29.5 V23.7 A1.2 1.2 0 0 1 23 22.5 Z"/>
    <rect class="ko" x="32.5" y="9" width="3" height="7" rx="1.5"/>
    <g data-part="button">
    <rect class="ko" x="31" y="19" width="6" height="5" rx="1.6"/>
    <rect data-part="glow" class="lit" x="31" y="19" width="6" height="5" rx="1.6" opacity="0"/>
    </g>
    <g data-part="can">
    <path d="M15.5 22.5 H19.5 A1.2 1.2 0 0 1 20.7 23.7 V29.5 A1 1 0 0 1 19.7 30.5 H15.3 A1 1 0 0 1 14.3 29.5 V23.7 A1.2 1.2 0 0 1 15.5 22.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M11 4 H37 A3 3 0 0 1 40 7 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 V7 A3 3 0 0 1 11 4 Z"/>
    <path class="s lt" d="M13.5 8 H27.5 A2 2 0 0 1 29.5 10 V29 A2 2 0 0 1 27.5 31 H13.5 A2 2 0 0 1 11.5 29 V10 A2 2 0 0 1 13.5 8 Z"/>
    <path class="s lt" d="M13.5 34 H27.5 A2 2 0 0 1 29.5 36 V39 A2 2 0 0 1 27.5 41 H13.5 A2 2 0 0 1 11.5 39 V36 A2 2 0 0 1 13.5 34 Z"/>
    <path d="M12 19 H29"/>
    <path class="s a2" d="M23 22.5 H27 A1.2 1.2 0 0 1 28.2 23.7 V29.5 A1 1 0 0 1 27.2 30.5 H22.8 A1 1 0 0 1 21.8 29.5 V23.7 A1.2 1.2 0 0 1 23 22.5 Z"/>
    <path d="M34 10 V15"/>
    <g data-part="button">
    <rect class="s lt" x="31" y="19" width="6" height="5" rx="2"/>
    <rect data-part="glow" class="lit" x="31" y="19" width="6" height="5" rx="2" opacity="0"/>
    </g>
    <g data-part="can">
    <path class="s a2" d="M15.5 22.5 H19.5 A1.2 1.2 0 0 1 20.7 23.7 V29.5 A1 1 0 0 1 19.7 30.5 H15.3 A1 1 0 0 1 14.3 29.5 V23.7 A1.2 1.2 0 0 1 15.5 22.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { base: null, button: "base", glow: "button", can: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "drop", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
