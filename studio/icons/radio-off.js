// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "radio-off", label: "Radio off", group: "Basic devices", story: "Radio crackles, line strikes it out", color: "#F25F5C", accent: "#FFC83D",
  body: "wood", size: 1.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path data-part="waveL" d="M4 23 Q1 29 4 35" fill="none" stroke="#C63E3B" stroke-width="2.2" stroke-linecap="round" opacity="0"/>
    <path data-part="waveR" d="M44 23 Q47 29 44 35" fill="none" stroke="#C63E3B" stroke-width="2.2" stroke-linecap="round" opacity="0"/>
    <g data-part="radio">
    <path d="M31 16.5 L39.5 5" stroke="#C63E3B" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="39.5" cy="5" r="1.6" fill="#C63E3B"/>
    <path class="sh" d="M10 16 H38 A4 4 0 0 1 42 20 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V20 A4 4 0 0 1 10 16 Z" fill="#C63E3B" transform="translate(0 1.6)"/>
    <path d="M10 16 H38 A4 4 0 0 1 42 20 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V20 A4 4 0 0 1 10 16 Z" fill="#F25F5C"/>
    <circle cx="17" cy="29" r="7.5" fill="#FFF3E0"/>
    <path d="M12 26.5 H22 M12 31.5 H22" stroke="#C63E3B" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="28" y="21" width="10" height="6.5" rx="1.5" fill="#FFF3E0"/>
    <path class="dt" d="M30 25.5 V27 M33 25.5 V27 M36 25.5 V27" stroke="#C63E3B" stroke-width=".8"/>
    <rect data-part="needle" x="29.6" y="22" width="1.4" height="4.5" rx=".7" fill="#C63E3B"/>
    <g data-part="knob">
    <circle cx="33" cy="34.5" r="3.6" fill="#C63E3B"/>
    <rect x="32.3" y="31.2" width="1.4" height="3.2" rx=".7" fill="#FFF3E0"/>
    </g>
    <rect class="hl" x="10" y="17.6" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path data-part="waveL" d="M4.6 22.4 Q-0.6 29 4.6 35.6 Q2.2 29 4.6 22.4 Z" opacity="0"/>
    <path data-part="waveR" d="M43.4 22.4 Q48.6 29 43.4 35.6 Q45.8 29 43.4 22.4 Z" opacity="0"/>
    <g data-part="radio">
    <path d="M30.2 16 L38.7 4.5 L40.3 5.5 L31.8 17 Z"/>
    <circle cx="39.5" cy="5" r="1.8"/>
    <path d="M10 16 H38 A4 4 0 0 1 42 20 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V20 A4 4 0 0 1 10 16 Z"/>
    <circle class="ko" cx="17" cy="29" r="7.5"/>
    <rect x="11.5" y="25.6" width="11" height="1.8" rx=".9"/>
    <rect x="11.5" y="30.6" width="11" height="1.8" rx=".9"/>
    <rect class="ko" x="28" y="21" width="10" height="6.5" rx="1.5"/>
    <rect data-part="needle" x="29.6" y="22" width="1.6" height="4.5" rx=".8"/>
    <g data-part="knob">
    <circle class="ko" cx="33" cy="34.5" r="3.6"/>
    <rect x="32.2" y="31.2" width="1.6" height="3.4" rx=".8"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path data-part="waveL" d="M4 23 Q1 29 4 35" opacity="0"/>
    <path data-part="waveR" d="M44 23 Q47 29 44 35" opacity="0"/>
    <g data-part="radio">
    <path d="M31 16 L39.5 5"/>
    <circle class="dot" cx="39.5" cy="5" r="1"/>
    <path class="s" d="M10 16 H38 A4 4 0 0 1 42 20 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V20 A4 4 0 0 1 10 16 Z"/>
    <circle class="s lt" cx="17" cy="29" r="7.5"/>
    <path d="M13 26.5 H21 M13 31.5 H21"/>
    <rect class="s lt" x="28" y="21" width="10" height="6.5" rx="1.5"/>
    <path data-part="needle" d="M30.5 23.2 V25.3"/>
    <g data-part="knob">
    <circle class="s" cx="33" cy="34.5" r="3.6"/>
    <path d="M33 34.5 V32"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 4: [35.6, 7.4], 11: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, waveL: "base", waveR: "base", radio: "base", needle: "radio", knob: "radio", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 24], amp: 3, cycles: 3, tone: "none", sfx: "touch", style: "rattle", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
