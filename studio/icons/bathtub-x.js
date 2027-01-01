// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bathtub-x", label: "Bathtub x", group: "Room & key actions", story: "Water laps, x shakes no", color: "#FF9F43", accent: "#FF5263", accent2: "#4fb3ee",
  body: "ceramic", size: 2.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="11" y="33" width="5" height="8" rx="2" fill="#7D899D"/>
    <rect x="32" y="33" width="5" height="8" rx="2" fill="#7D899D"/>
    <rect data-part="water" x="16" y="11.5" width="3" height="10" rx="1.5" fill="#6CC4FF" opacity="0"/>
    <g data-part="foam">
    <path d="M22 22.5 C22 19.5 24 17.5 26.5 18 C27.5 15 31.5 14 33.5 16.5 C35.5 14.5 39.5 15.5 39.5 18.5 C42 18.5 43 20.5 42.5 22.5 Z" fill="#F2F9FF"/>
    <circle class="dt" cx="31" cy="11" r="1.3" fill="#F2F9FF"/>
    <circle class="dt" cx="37" cy="12.5" r="1" fill="#F2F9FF"/>
    </g>
    <path class="sh" d="M5.5 21 H42.5 A1.5 1.5 0 0 1 44 22.5 V24 A1.5 1.5 0 0 1 42.5 25.5 H41.5 C40.5 33 36 37 29 37 H19 C12 37 7.5 33 6.5 25.5 H5.5 A1.5 1.5 0 0 1 4 24 V22.5 A1.5 1.5 0 0 1 5.5 21 Z" fill="#D97A1E" transform="translate(0 1.5)"/>
    <path d="M5.5 21 H42.5 A1.5 1.5 0 0 1 44 22.5 V24 A1.5 1.5 0 0 1 42.5 25.5 H41.5 C40.5 33 36 37 29 37 H19 C12 37 7.5 33 6.5 25.5 H5.5 A1.5 1.5 0 0 1 4 24 V22.5 A1.5 1.5 0 0 1 5.5 21 Z" fill="#FF9F43"/>
    <rect class="hl" x="12" y="27.5" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="6" y="22.4" width="36" height="1.6" rx=".8" fill="#FFE0BF" opacity=".6"/>
    <path class="sh" d="M7.5 21 V10 A5 5 0 0 1 12.5 5 H15 A4 4 0 0 1 19 9 V11 H16 V9.5 A1.5 1.5 0 0 0 14.5 8 H12.5 A2 2 0 0 0 10.5 10 V21 Z" fill="#7D899D" transform="translate(0 1)"/>
    <path d="M7.5 21 V10 A5 5 0 0 1 12.5 5 H15 A4 4 0 0 1 19 9 V11 H16 V9.5 A1.5 1.5 0 0 0 14.5 8 H12.5 A2 2 0 0 0 10.5 10 V21 Z" fill="#A3AEC0"/>
    <path data-part="handle" d="M7.7 11 H10.3 V13.7 H13 V16.3 H10.3 V19 H7.7 V16.3 H5 V13.7 H7.7 Z" fill="#7D899D"/>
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
    <rect x="11" y="33" width="5" height="8" rx="2"/>
    <rect x="32" y="33" width="5" height="8" rx="2"/>
    <rect data-part="water" x="16" y="11.5" width="3" height="10" rx="1.5" opacity="0"/>
    <g data-part="foam">
    <path d="M22 22.5 C22 19.5 24 17.5 26.5 18 C27.5 15 31.5 14 33.5 16.5 C35.5 14.5 39.5 15.5 39.5 18.5 C42 18.5 43 20.5 42.5 22.5 Z"/>
    </g>
    <path class="gap" d="M5.5 21 H42.5 A1.5 1.5 0 0 1 44 22.5 V24 A1.5 1.5 0 0 1 42.5 25.5 H41.5 C40.5 33 36 37 29 37 H19 C12 37 7.5 33 6.5 25.5 H5.5 A1.5 1.5 0 0 1 4 24 V22.5 A1.5 1.5 0 0 1 5.5 21 Z"/>
    <path d="M5.5 21 H42.5 A1.5 1.5 0 0 1 44 22.5 V24 A1.5 1.5 0 0 1 42.5 25.5 H41.5 C40.5 33 36 37 29 37 H19 C12 37 7.5 33 6.5 25.5 H5.5 A1.5 1.5 0 0 1 4 24 V22.5 A1.5 1.5 0 0 1 5.5 21 Z"/>
    <path class="gap" d="M7.5 21 V10 A5 5 0 0 1 12.5 5 H15 A4 4 0 0 1 19 9 V11 H16 V9.5 A1.5 1.5 0 0 0 14.5 8 H12.5 A2 2 0 0 0 10.5 10 V21 Z"/>
    <path d="M7.5 21 V10 A5 5 0 0 1 12.5 5 H15 A4 4 0 0 1 19 9 V11 H16 V9.5 A1.5 1.5 0 0 0 14.5 8 H12.5 A2 2 0 0 0 10.5 10 V21 Z"/>
    <g data-part="handle">
    <path class="gap" d="M7.7 11 H10.3 V13.7 H13 V16.3 H10.3 V19 H7.7 V16.3 H5 V13.7 H7.7 Z"/>
    <path d="M7.7 11 H10.3 V13.7 H13 V16.3 H10.3 V19 H7.7 V16.3 H5 V13.7 H7.7 Z"/>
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
    <rect class="s" x="11" y="33" width="5" height="8" rx="2.5"/>
    <rect class="s" x="32" y="33" width="5" height="8" rx="2.5"/>
    <path data-part="water" class="liq" d="M17.5 13 V20" opacity="0"/>
    <path data-part="foam" class="s lt" d="M22 22.5 C22 19.5 24 17.5 26.5 18 C27.5 15 31.5 14 33.5 16.5 C35.5 14.5 39.5 15.5 39.5 18.5 C42 18.5 43 20.5 42.5 22.5 Z"/>
    <path class="s" d="M5.5 21 H42.5 A1.5 1.5 0 0 1 44 22.5 V24 A1.5 1.5 0 0 1 42.5 25.5 H41.5 C40.5 33 36 37 29 37 H19 C12 37 7.5 33 6.5 25.5 H5.5 A1.5 1.5 0 0 1 4 24 V22.5 A1.5 1.5 0 0 1 5.5 21 Z"/>
    <path d="M9 21 V10 A3.5 3.5 0 0 1 12.5 6.5 H14.5 A3 3 0 0 1 17.5 9.5 V11"/>
    <path data-part="handle" class="s" d="M7.7 11 H10.3 V13.7 H13 V16.3 H10.3 V19 H7.7 V16.3 H5 V13.7 H7.7 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 7: [0.2, 6.2] },
  parts: { base: null, water: "base", foam: "base", handle: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "bubble", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
