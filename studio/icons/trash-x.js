// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trash-x", label: "Trash x", group: "Basic tools", story: "Lid clangs, x shakes no", color: "#FF8FB8", accent: "#FFC83D",
  body: "metal", size: 1.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect data-part="pedal" x="6" y="39" width="10" height="3.2" rx="1.6" fill="#8E99A7"/>
    <path class="sh" d="M13 15.5 H35 L33.3 41 A3 3 0 0 1 30.3 44 H17.7 A3 3 0 0 1 14.7 41 Z" fill="#E0608F" transform="translate(0 2)"/>
    <path d="M13 15.5 H35 L33.3 41 A3 3 0 0 1 30.3 44 H17.7 A3 3 0 0 1 14.7 41 Z" fill="#FF8FB8"/>
    <rect class="dt" x="19" y="20" width="2" height="18" rx="1" fill="#E0608F"/>
    <rect class="dt" x="27" y="20" width="2" height="18" rx="1" fill="#E0608F"/>
    <rect class="hl" x="16" y="18" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="lid">
    <path class="sh" d="M21.5 7 H26.5 A1.5 1.5 0 0 1 28 8.5 V10 H33.5 A2.5 2.5 0 0 1 33.5 15 H14.5 A2.5 2.5 0 0 1 14.5 10 H20 V8.5 A1.5 1.5 0 0 1 21.5 7 Z" fill="#E0608F" transform="translate(0 1.4)"/>
    <path d="M21.5 7 H26.5 A1.5 1.5 0 0 1 28 8.5 V10 H33.5 A2.5 2.5 0 0 1 33.5 15 H14.5 A2.5 2.5 0 0 1 14.5 10 H20 V8.5 A1.5 1.5 0 0 1 21.5 7 Z" fill="#FF8FB8"/>
    <circle class="dt" cx="34" cy="12.5" r="1.2" fill="#E0608F"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect data-part="pedal" x="6" y="39" width="10" height="3.2" rx="1.6"/>
    <path d="M13 15.5 H35 L33.3 41 A3 3 0 0 1 30.3 44 H17.7 A3 3 0 0 1 14.7 41 Z"/>
    <rect class="ko dt" x="19" y="20" width="2" height="18" rx="1"/>
    <rect class="ko dt" x="27" y="20" width="2" height="18" rx="1"/>
    <g data-part="lid">
    <path class="gap" d="M21.5 7 H26.5 A1.5 1.5 0 0 1 28 8.5 V10 H33.5 A2.5 2.5 0 0 1 33.5 15 H14.5 A2.5 2.5 0 0 1 14.5 10 H20 V8.5 A1.5 1.5 0 0 1 21.5 7 Z"/>
    <path d="M21.5 7 H26.5 A1.5 1.5 0 0 1 28 8.5 V10 H33.5 A2.5 2.5 0 0 1 33.5 15 H14.5 A2.5 2.5 0 0 1 14.5 10 H20 V8.5 A1.5 1.5 0 0 1 21.5 7 Z"/>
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
    <path data-part="pedal" d="M7 40.6 H15"/>
    <path class="s" d="M13 15.5 H35 L33.3 41 A3 3 0 0 1 30.3 44 H17.7 A3 3 0 0 1 14.7 41 Z"/>
    <path class="dt" d="M20 21 V37 M28 21 V37"/>
    <g data-part="lid">
    <path class="s" d="M21.5 7 H26.5 A1.5 1.5 0 0 1 28 8.5 V10 H33.5 A2.5 2.5 0 0 1 33.5 15 H14.5 A2.5 2.5 0 0 1 14.5 10 H20 V8.5 A1.5 1.5 0 0 1 21.5 7 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 1: [81.2, 6.8], 4: [46.4, 6.2] },
  parts: { base: null, pedal: "base", lid: "base", mark: null },
  motion: [
    { verb: "open", part: "lid", hinge: [35.5, 15], angle: 16, hold: 60, material: "hard", sfx: "touch" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
