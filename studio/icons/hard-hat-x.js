// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hard-hat-x", label: "Hard hat x", group: "Tool actions", story: "Hat goes on, x shakes no", color: "#FFC21A", accent: "#FF5263", accent2: "#8FA6CC",
  body: "plastic", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="hat">
    <path class="sh" d="M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z" fill="#D99A00" transform="translate(0 0)"/>
    <path d="M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z" fill="#FFC21A"/>
    <path class="dt" d="M21.5 11.4 V31 H26.5 V11.4 Q24 11 21.5 11.4 Z" fill="#D99A00" opacity=".5"/>
    <path class="hl" d="M12 25 C12.5 20 15 16.5 18 14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <path class="sh" d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z" fill="#D99A00" transform="translate(0 1.4)"/>
    <path d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z" fill="#FFC21A"/>
    <path d="M21 18 H27 A2.5 2.5 0 0 1 29.5 20.5 V24.5 A2.5 2.5 0 0 1 27 27 H21 A2.5 2.5 0 0 1 18.5 24.5 V20.5 A2.5 2.5 0 0 1 21 18 Z" fill="#3D4A66"/>
    <circle cx="24" cy="22.5" r="3" fill="#8FA6CC"/>
    <circle data-part="lamp" cx="24" cy="22.5" r="3.6" fill="#FFF08A" opacity="0"/>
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
    <g data-part="hat">
    <path d="M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z"/>
    <path class="gap" d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z"/>
    <path d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z"/>
    <path class="ko" d="M21 18 H27 A2.5 2.5 0 0 1 29.5 20.5 V24.5 A2.5 2.5 0 0 1 27 27 H21 A2.5 2.5 0 0 1 18.5 24.5 V20.5 A2.5 2.5 0 0 1 21 18 Z"/>
    <circle cx="24" cy="22.5" r="2.4"/>
    <circle data-part="lamp" class="lit" cx="24" cy="22.5" r="3.6" opacity="0"/>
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
    <g data-part="hat">
    <path class="s" d="M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z"/>
    <path class="dt" d="M24 13 V18"/>
    <path class="s" d="M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z"/>
    <path class="s a2" d="M21 18 H27 A2.5 2.5 0 0 1 29.5 20.5 V24.5 A2.5 2.5 0 0 1 27 27 H21 A2.5 2.5 0 0 1 18.5 24.5 V20.5 A2.5 2.5 0 0 1 21 18 Z"/>
    <rect data-part="lamp" class="lit" x="19.5" y="19" width="9" height="7" rx="1.6" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [38.6, 6.5], 2: "M42.7 33.49 L5.3 33.49", 5: [5, 6.2] },
  parts: { base: null, hat: "base", lamp: "hat", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "knock", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
