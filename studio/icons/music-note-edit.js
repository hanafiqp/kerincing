// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "music-note-edit", label: "Music note edit", group: "Sound actions", story: "Note swings, pencil scribbles", color: "#12B8A6", accent: "#FF8F4A",
  body: "ui", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="notes">
    <path class="sh" d="M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z" fill="#0B8A7C" transform="translate(0 1.4)"/>
    <path d="M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z" fill="#12B8A6"/>
    <ellipse class="sh" cx="13" cy="38.4" rx="5.8" ry="4.4" transform="rotate(-20 13 37)" fill="#0B8A7C"/>
    <ellipse cx="13" cy="37" rx="5.8" ry="4.4" transform="rotate(-20 13 37)" fill="#12B8A6"/>
    <ellipse class="sh" cx="33" cy="34.4" rx="5.8" ry="4.4" transform="rotate(-20 33 33)" fill="#0B8A7C"/>
    <ellipse cx="33" cy="33" rx="5.8" ry="4.4" transform="rotate(-20 33 33)" fill="#12B8A6"/>
    <path class="hl" d="M10 35.5 A4 3 -20 0 1 13.5 33.6 M30 31.5 A4 3 -20 0 1 33.5 29.6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/>
    <rect class="hl" x="20.5" y="13.2" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35" transform="rotate(-14.7 20.5 13.2)"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="notes">
    <path d="M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z"/>
    <ellipse cx="13" cy="37" rx="5.8" ry="4.4" transform="rotate(-20 13 37)"/>
    <ellipse cx="33" cy="33" rx="5.8" ry="4.4" transform="rotate(-20 33 33)"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="notes">
    <path class="s" d="M15.6 36 V11.6 A2 2 0 0 1 17.1 9.7 L36.1 4.7 A2 2 0 0 1 38.6 6.6 V32.5 H35.6 V12.1 L18.6 16.5 V36 Z"/>
    <ellipse class="s" cx="13" cy="37" rx="5.8" ry="4.4" transform="rotate(-20 13 37)"/>
    <ellipse class="s" cx="33" cy="33" rx="5.8" ry="4.4" transform="rotate(-20 33 33)"/>
    <path class="dt" d="M10.2 35.6 A4 3 -20 0 1 13.4 33.8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [101.6, 7.4], 1: "M17.31 35.96 L15.15 36.48 Q13 37 10.85 36.48 L8.69 35.96", 2: "M37.31 31.96 L35.15 32.48 Q33 33 30.85 32.48 L28.69 31.96" },
  parts: { base: null, notes: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
