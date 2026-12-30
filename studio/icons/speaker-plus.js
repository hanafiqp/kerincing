// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "speaker-plus", label: "Speaker plus", group: "Device actions", story: "Cone thumps, plus spins in", color: "#F5B000", accent: "#5B7CFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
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
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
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
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 4: [25.4, 7.4] },
  parts: { base: null, waveL: "base", waveR: "base", box: "base", cone: "box", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "boot", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
