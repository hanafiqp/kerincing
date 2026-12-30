// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "headphones-x", label: "Headphones x", group: "Device actions", story: "Headphones nod, x shakes no", color: "#C026D3", accent: "#FF5263",
  body: "plastic", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="waveL" opacity="0" fill="none" stroke="#911BA0" stroke-width="2.4" stroke-linecap="round">
    <path d="M7.09 40.66 A18 18 0 0 1 7.09 28.34"/>
    <path d="M2.86 42.20 A22.5 22.5 0 0 1 2.86 26.80"/>
    </g>
    <g data-part="waveR" opacity="0" fill="none" stroke="#911BA0" stroke-width="2.4" stroke-linecap="round">
    <path d="M40.91 28.34 A18 18 0 0 1 40.91 40.66"/>
    <path d="M45.14 26.80 A22.5 22.5 0 0 1 45.14 42.20"/>
    </g>
    <g data-part="phones">
    <path class="sh" d="M10 28 A14 21 0 0 1 38 28 H34.5 A10.5 17.5 0 0 0 13.5 28 Z" fill="#911BA0" transform="translate(0 1.4)"/>
    <path d="M10 28 A14 21 0 0 1 38 28 H34.5 A10.5 17.5 0 0 0 13.5 28 Z" fill="#C026D3"/>
    <rect class="dt" x="19" y="28" width="2.4" height="13" rx="1.2" fill="#911BA0"/>
    <rect class="dt" x="26.6" y="28" width="2.4" height="13" rx="1.2" fill="#911BA0"/>
    <path class="sh" d="M14 25 H16 A4 4 0 0 1 20 29 V40 A4 4 0 0 1 16 44 H14 A4 4 0 0 1 10 40 V29 A4 4 0 0 1 14 25 Z" fill="#911BA0" transform="translate(0 2)"/>
    <path d="M14 25 H16 A4 4 0 0 1 20 29 V40 A4 4 0 0 1 16 44 H14 A4 4 0 0 1 10 40 V29 A4 4 0 0 1 14 25 Z" fill="#C026D3"/>
    <path class="sh" d="M32 25 H34 A4 4 0 0 1 38 29 V40 A4 4 0 0 1 34 44 H32 A4 4 0 0 1 28 40 V29 A4 4 0 0 1 32 25 Z" fill="#911BA0" transform="translate(0 2)"/>
    <path d="M32 25 H34 A4 4 0 0 1 38 29 V40 A4 4 0 0 1 34 44 H32 A4 4 0 0 1 28 40 V29 A4 4 0 0 1 32 25 Z" fill="#C026D3"/>
    <circle class="dt" cx="15" cy="34.5" r="1.8" fill="#F5C8FA"/>
    <circle class="dt" cx="33" cy="34.5" r="1.8" fill="#F5C8FA"/>
    <rect class="hl" x="17" y="9.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="waveL" opacity="0">
    <path d="M5.96 41.07 A19.2 19.2 0 0 1 5.96 27.93 L8.21 28.75 A16.8 16.8 0 0 0 8.21 40.25 Z"/>
    <path d="M1.73 42.61 A23.7 23.7 0 0 1 1.73 26.39 L3.98 27.21 A21.3 21.3 0 0 0 3.98 41.79 Z"/>
    </g>
    <g data-part="waveR" opacity="0">
    <path d="M42.04 27.93 A19.2 19.2 0 0 1 42.04 41.07 L39.79 40.25 A16.8 16.8 0 0 0 39.79 28.75 Z"/>
    <path d="M46.27 26.39 A23.7 23.7 0 0 1 46.27 42.61 L44.02 41.79 A21.3 21.3 0 0 0 44.02 27.21 Z"/>
    </g>
    <g data-part="phones">
    <path d="M10 28 A14 21 0 0 1 38 28 H34.5 A10.5 17.5 0 0 0 13.5 28 Z"/>
    <path class="gap" d="M14 25 H16 A4 4 0 0 1 20 29 V40 A4 4 0 0 1 16 44 H14 A4 4 0 0 1 10 40 V29 A4 4 0 0 1 14 25 Z"/>
    <path d="M14 25 H16 A4 4 0 0 1 20 29 V40 A4 4 0 0 1 16 44 H14 A4 4 0 0 1 10 40 V29 A4 4 0 0 1 14 25 Z"/>
    <path class="gap" d="M32 25 H34 A4 4 0 0 1 38 29 V40 A4 4 0 0 1 34 44 H32 A4 4 0 0 1 28 40 V29 A4 4 0 0 1 32 25 Z"/>
    <path d="M32 25 H34 A4 4 0 0 1 38 29 V40 A4 4 0 0 1 34 44 H32 A4 4 0 0 1 28 40 V29 A4 4 0 0 1 32 25 Z"/>
    <circle class="ko dt" cx="15" cy="34.5" r="1.8"/>
    <circle class="ko dt" cx="33" cy="34.5" r="1.8"/>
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
    <g data-part="waveL" opacity="0">
    <path d="M7.09 40.66 A18 18 0 0 1 7.09 28.34"/>
    <path d="M2.86 42.20 A22.5 22.5 0 0 1 2.86 26.80"/>
    </g>
    <g data-part="waveR" opacity="0">
    <path d="M40.91 28.34 A18 18 0 0 1 40.91 40.66"/>
    <path d="M45.14 26.80 A22.5 22.5 0 0 1 45.14 42.20"/>
    </g>
    <g data-part="phones">
    <path class="s" d="M10 28 A14 21 0 0 1 38 28 H34.5 A10.5 17.5 0 0 0 13.5 28 Z"/>
    <path class="s" d="M14 25 H16 A4 4 0 0 1 20 29 V40 A4 4 0 0 1 16 44 H14 A4 4 0 0 1 10 40 V29 A4 4 0 0 1 14 25 Z"/>
    <path class="s" d="M32 25 H34 A4 4 0 0 1 38 29 V40 A4 4 0 0 1 34 44 H32 A4 4 0 0 1 28 40 V29 A4 4 0 0 1 32 25 Z"/>
    <circle class="dot dt" cx="15" cy="34.5" r="1.2"/>
    <circle class="dot dt" cx="33" cy="34.5" r="1.2"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 4: "M11.72 26.97 L12.39 22.97 Q12.92 19.78 14.29 16.84 L15.05 15.2 Q15.65 13.91 16.56 12.81 L16.65 12.7 Q17.47 11.71 18.47 10.91 L18.5 10.88 Q19.47 10.11 20.6 9.6 L20.68 9.56 Q21.73 9.08 22.86 8.92 Q24 8.75 25.14 8.92 Q26.27 9.08 27.32 9.56 L27.4 9.6 Q28.53 10.11 29.5 10.88 L29.53 10.91 Q30.53 11.71 31.35 12.7 L31.44 12.81 Q32.35 13.91 32.95 15.2 L33.71 16.84 Q35.08 19.78 35.61 22.97 L36.28 26.97", 5: [9.8, 5.6], 9: [48.8, 5.6] },
  parts: { base: null, waveL: "base", waveR: "base", phones: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "music", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
