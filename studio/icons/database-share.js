// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-share", label: "Database share", group: "Cloud actions", story: "Top disc lifts, share spreads", color: "#FF8A4C", accent: "#3F9BFF",
  body: "metal", size: 1.3,
  glass: { front: ["mark"], back: ["can", "top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="can">
    <path class="sh" d="M4.4 10.4 V37.6 A17 6 0 0 0 38.4 37.6 V10.4 Z" fill="#c16b45" transform="translate(0 1.6)"/>
    <path d="M4.4 10.4 V37.6 A17 6 0 0 0 38.4 37.6 V10.4 Z" fill="#FF8A4C"/>
    <path d="M4.4 18.3 A17 6 0 0 0 38.4 18.3 V20.900000000000002 A17 6 0 0 1 4.4 20.900000000000002 Z" fill="#c16b45" opacity=".55"/>
    <path d="M4.4 27.3 A17 6 0 0 0 38.4 27.3 V29.900000000000002 A17 6 0 0 1 4.4 29.900000000000002 Z" fill="#c16b45" opacity=".55"/>
    </g>
    <g data-part="top">
    <path d="M4.4 10.4 A17 6 0 1 0 38.4 10.4 A17 6 0 1 0 4.4 10.4 Z" fill="#ffe5d8"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z" fill="#3F9BFF"/>
    <path d="M38.7 31.6 Q38.3 30.83 37.53 31.23 L31.72 34.23 Q31.01 34.6 31.72 34.97 L37.53 37.97 Q38.3 38.37 38.7 37.6 L38.7 37.6 Q39.1 36.83 38.33 36.43 L35.5 34.97 Q34.79 34.6 35.5 34.23 L38.33 32.77 Q39.1 32.37 38.7 31.6 Z" fill="#fff"/>
    <path d="M37.15 31.6 A1.55 1.55 0 1 0 40.25 31.6 A1.55 1.55 0 1 0 37.15 31.6 Z" fill="#fff"/>
    <path d="M31.35 34.6 A1.55 1.55 0 1 0 34.45 34.6 A1.55 1.55 0 1 0 31.35 34.6 Z" fill="#fff"/>
    <path d="M37.15 37.6 A1.55 1.55 0 1 0 40.25 37.6 A1.55 1.55 0 1 0 37.15 37.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="can">
    <path d="M4.4 10.4 V37.6 A17 6 0 0 0 38.4 37.6 V10.4 Z"/>
    <path class="ko" d="M4.4 18.3 A17 6 0 0 0 38.4 18.3 V20.900000000000002 A17 6 0 0 1 4.4 20.900000000000002 Z"/>
    <path class="ko" d="M4.4 27.3 A17 6 0 0 0 38.4 27.3 V29.900000000000002 A17 6 0 0 1 4.4 29.900000000000002 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M4.4 10.4 A17 6 0 1 0 38.4 10.4 A17 6 0 1 0 4.4 10.4 Z"/>
    <path d="M4.4 10.4 A17 6 0 1 0 38.4 10.4 A17 6 0 1 0 4.4 10.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z"/>
    <path d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z"/>
    <path class="ko" d="M38.7 31.6 Q38.3 30.83 37.53 31.23 L31.72 34.23 Q31.01 34.6 31.72 34.97 L37.53 37.97 Q38.3 38.37 38.7 37.6 L38.7 37.6 Q39.1 36.83 38.33 36.43 L35.5 34.97 Q34.79 34.6 35.5 34.23 L38.33 32.77 Q39.1 32.37 38.7 31.6 Z"/>
    <path class="ko" d="M37.15 31.6 A1.55 1.55 0 1 0 40.25 31.6 A1.55 1.55 0 1 0 37.15 31.6 Z"/>
    <path class="ko" d="M31.35 34.6 A1.55 1.55 0 1 0 34.45 34.6 A1.55 1.55 0 1 0 31.35 34.6 Z"/>
    <path class="ko" d="M37.15 37.6 A1.55 1.55 0 1 0 40.25 37.6 A1.55 1.55 0 1 0 37.15 37.6 Z"/>
    </g>`,
  line: `
    <g data-part="can">
    <path class="s" d="M4.4 10.4 V37.6 A17 6 0 0 0 38.4 37.6 V10.4 Z"/>
    <path d="M4.4 19.6 A17 6 0 0 0 38.4 19.6 M4.4 28.6 A17 6 0 0 0 38.4 28.6"/>
    </g>
    <g data-part="top">
    <path class="s lt" d="M4.4 10.4 A17 6 0 1 0 38.4 10.4 A17 6 0 1 0 4.4 10.4 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="34.6" r="8.7"/>
    <path d="M38.7 31.6 L32.9 34.6 L38.7 37.6"/>
    <circle class="s lt" cx="38.7" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="32.9" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="38.7" cy="37.6" r="1.4"/>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { can: null, top: null, mark: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
