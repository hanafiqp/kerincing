// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "speaker-bluetooth", label: "Speaker bluetooth", group: "Device actions", story: "Cone thumps, rune pulses", color: "#F5B000", accent: "#3F9BFF",
  body: "wood", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="waveL" opacity="0" fill="none" stroke="#C98A00" stroke-width="2.4" stroke-linecap="round">
    <path d="M8.96 35.47 A16 16 0 0 1 8.96 24.53"/>
    <path d="M4.74 37.01 A20.5 20.5 0 0 1 4.74 22.99"/>
    </g>
    <g data-part="waveR" opacity="0" fill="none" stroke="#C98A00" stroke-width="2.4" stroke-linecap="round">
    <path d="M39.04 24.53 A16 16 0 0 1 39.04 35.47"/>
    <path d="M43.26 22.99 A20.5 20.5 0 0 1 43.26 37.01"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M16 4 H32 A5 5 0 0 1 37 9 V39 A5 5 0 0 1 32 44 H16 A5 5 0 0 1 11 39 V9 A5 5 0 0 1 16 4 Z" fill="#C98A00" transform="translate(0 2)"/>
    <path d="M16 4 H32 A5 5 0 0 1 37 9 V39 A5 5 0 0 1 32 44 H16 A5 5 0 0 1 11 39 V9 A5 5 0 0 1 16 4 Z" fill="#F5B000"/>
    <circle cx="24" cy="13.5" r="4.2" fill="#FFF0C2"/>
    <circle class="dt" cx="24" cy="13.5" r="1.6" fill="#C98A00"/>
    <g data-part="cone">
    <circle cx="24" cy="30" r="8.5" fill="#FFF0C2"/>
    <circle cx="24" cy="30" r="3.2" fill="#C98A00"/>
    </g>
    <rect class="hl" x="14" y="6" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M33.2 32.3 Q32.44 33.1 33.23 33.86 L36.11 36.61 Q36.31 36.8 36.5 36.61 L36.5 36.61 Q36.7 36.42 36.7 36.15 L36.7 33.05 Q36.7 32.78 36.5 32.59 L36.5 32.59 Q36.31 32.4 36.11 32.59 L33.23 35.34 Q32.44 36.1 33.2 36.9 L33.2 36.9 Q33.96 37.7 34.76 36.93 L38.92 32.95 Q39.49 32.4 38.92 31.85 L35.08 28.17 Q34.5 27.62 34.5 28.42 L34.5 40.78 Q34.5 41.58 35.08 41.03 L38.92 37.35 Q39.49 36.8 38.92 36.25 L34.76 32.27 Q33.96 31.5 33.2 32.3 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="waveL" opacity="0">
    <path d="M7.84 35.88 A17.2 17.2 0 0 1 7.84 24.12 L10.09 24.94 A14.8 14.8 0 0 0 10.09 35.06 Z"/>
    <path d="M3.61 37.42 A21.7 21.7 0 0 1 3.61 22.58 L5.86 23.40 A19.3 19.3 0 0 0 5.86 36.60 Z"/>
    </g>
    <g data-part="waveR" opacity="0">
    <path d="M40.16 24.12 A17.2 17.2 0 0 1 40.16 35.88 L37.91 35.06 A14.8 14.8 0 0 0 37.91 24.94 Z"/>
    <path d="M44.39 22.58 A21.7 21.7 0 0 1 44.39 37.42 L42.14 36.60 A19.3 19.3 0 0 0 42.14 23.40 Z"/>
    </g>
    <g data-part="box">
    <path d="M16 4 H32 A5 5 0 0 1 37 9 V39 A5 5 0 0 1 32 44 H16 A5 5 0 0 1 11 39 V9 A5 5 0 0 1 16 4 Z"/>
    <circle class="ko" cx="24" cy="13.5" r="4.2"/>
    <g data-part="cone">
    <circle class="ko" cx="24" cy="30" r="8.5"/>
    <circle cx="24" cy="30" r="3.2"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M33.2 32.3 Q32.44 33.1 33.23 33.86 L36.11 36.61 Q36.31 36.8 36.5 36.61 L36.5 36.61 Q36.7 36.42 36.7 36.15 L36.7 33.05 Q36.7 32.78 36.5 32.59 L36.5 32.59 Q36.31 32.4 36.11 32.59 L33.23 35.34 Q32.44 36.1 33.2 36.9 L33.2 36.9 Q33.96 37.7 34.76 36.93 L38.92 32.95 Q39.49 32.4 38.92 31.85 L35.08 28.17 Q34.5 27.62 34.5 28.42 L34.5 40.78 Q34.5 41.58 35.08 41.03 L38.92 37.35 Q39.49 36.8 38.92 36.25 L34.76 32.27 Q33.96 31.5 33.2 32.3 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="waveL" opacity="0">
    <path d="M8.96 35.47 A16 16 0 0 1 8.96 24.53"/>
    <path d="M4.74 37.01 A20.5 20.5 0 0 1 4.74 22.99"/>
    </g>
    <g data-part="waveR" opacity="0">
    <path d="M39.04 24.53 A16 16 0 0 1 39.04 35.47"/>
    <path d="M43.26 22.99 A20.5 20.5 0 0 1 43.26 37.01"/>
    </g>
    <g data-part="box">
    <path class="s" d="M16 4 H32 A5 5 0 0 1 37 9 V39 A5 5 0 0 1 32 44 H16 A5 5 0 0 1 11 39 V9 A5 5 0 0 1 16 4 Z"/>
    <circle class="s lt" cx="24" cy="13.5" r="4.2"/>
    <g data-part="cone">
    <circle class="s lt" cx="24" cy="30" r="8.5"/>
    <circle class="s" cx="24" cy="30" r="3.2"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.2 32.3 L37.9 36.8 L35.6 39 L35.6 30.2 L37.9 32.4 L33.2 36.9"/>
    </g>`,
  pen: { 4: [25.4, 7.4] },
  parts: { base: null, waveL: "base", waveR: "base", box: "base", cone: "box", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "boot", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 160, sfx: "connect", delay: 150 },
  ],
};
