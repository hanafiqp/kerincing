// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "music-note-clock", label: "Music note clock", group: "Sound actions", story: "Note swings, hands tick", color: "#12B8A6", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [101.6, 7.4], 1: "M17.31 35.96 L15.15 36.48 Q13 37 10.85 36.48 L8.69 35.96", 2: "M37.31 31.96 L35.15 32.48 Q33 33 30.85 32.48 L28.69 31.96", 4: [0.2, 6.2] },
  parts: { base: null, notes: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
