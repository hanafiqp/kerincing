// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pencil-x", label: "Pencil x", group: "Basic tools", story: "Pencil scribbles, x shakes no", color: "#FFC234", accent: "#FF5263", accent2: "#FF8FA8",
  body: "wood", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path data-part="mark0" d="M9.5 40.60 L10 41.55 L10.5 42.25 L11 42.50 L11.5 42.25 L12 41.55 L12.5 40.60 L13 39.65 L13.5 38.95 L14 38.70 L14.5 38.95 L15 39.65 L15.5 40.60 L16 41.55 L16.5 42.25 L17 42.50 L17.5 42.25 L18 41.55 L18.5 40.60 L19 39.65 L19.5 38.95 L20 38.70 L20.5 38.95 L21 39.65 L21.5 40.60" fill="none" stroke="#5A6378" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    <g data-part="pencil">
    <g transform="rotate(45 24 24)">
    <path d="M18 11 V6.5 A4 4 0 0 1 22 2.5 H26 A4 4 0 0 1 30 6.5 V11 Z" fill="#FF8FA8"/>
    <rect class="sh" x="27.5" y="4" width="2.5" height="7" fill="#E0647F"/>
    <path d="M18 16 H30 V33 H18 Z" fill="#FFC234"/>
    <rect class="sh" x="26.8" y="16" width="3.2" height="17" fill="#D99A10"/>
    <rect class="dt" x="21.8" y="16" width="1.6" height="17" fill="#FFF0C8" opacity=".7"/>
    <path d="M18 33 H30 L26.9 39 H21.1 Z" fill="#F7D9AE"/>
    <path d="M21.1 39 H26.9 L25 43.8 Q24 45.8 23 43.8 Z" fill="#D99A10"/>
    <path d="M17.5 11 H30.5 V16 H17.5 Z" fill="#C9D2DE"/>
    <rect class="dt" x="17.5" y="13" width="13" height="1.4" fill="#98A3B3"/>
    <rect class="hl" x="19.4" y="18" width="1.6" height="12" rx=".8" fill="#fff" opacity=".45"/>
    </g>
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
    <path data-part="mark0" d="M9.5 39.50 L10 40.45 L10.5 41.15 L11 41.40 L11.5 41.15 L12 40.45 L12.5 39.50 L13 38.55 L13.5 37.85 L14 37.60 L14.5 37.85 L15 38.55 L15.5 39.50 L16 40.45 L16.5 41.15 L17 41.40 L17.5 41.15 L18 40.45 L18.5 39.50 L19 38.55 L19.5 37.85 L20 37.60 L20.5 37.85 L21 38.55 L21.5 39.50 L21.5 41.70 L21 40.75 L20.5 40.05 L20 39.80 L19.5 40.05 L19 40.75 L18.5 41.70 L18 42.65 L17.5 43.35 L17 43.60 L16.5 43.35 L16 42.65 L15.5 41.70 L15 40.75 L14.5 40.05 L14 39.80 L13.5 40.05 L13 40.75 L12.5 41.70 L12 42.65 L11.5 43.35 L11 43.60 L10.5 43.35 L10 42.65 L9.5 41.70 Z" opacity="0"/>
    <g data-part="pencil">
    <g transform="rotate(45 24 24)">
    <path d="M18 11 V6.5 A4 4 0 0 1 22 2.5 H26 A4 4 0 0 1 30 6.5 V11 Z"/>
    <path d="M18 16 H30 V33 H18 Z"/>
    <path d="M18 33 H30 L26.9 39 H21.1 Z"/>
    <path d="M21.1 39 H26.9 L25 43.8 Q24 45.8 23 43.8 Z"/>
    <path class="ko" d="M20.4 34.6 H27.6 L26 37.8 H22 Z"/>
    <path class="gap" d="M17.5 11 H30.5 V16 H17.5 Z"/>
    <path d="M17.5 11 H30.5 V16 H17.5 Z"/>
    </g>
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
    <path data-part="mark0" d="M9.5 40.60 L10 41.55 L10.5 42.25 L11 42.50 L11.5 42.25 L12 41.55 L12.5 40.60 L13 39.65 L13.5 38.95 L14 38.70 L14.5 38.95 L15 39.65 L15.5 40.60 L16 41.55 L16.5 42.25 L17 42.50 L17.5 42.25 L18 41.55 L18.5 40.60 L19 39.65 L19.5 38.95 L20 38.70 L20.5 38.95 L21 39.65 L21.5 40.60" opacity="0"/>
    <g data-part="pencil">
    <g transform="rotate(45 24 24)">
    <path class="s a2" d="M18 11 V6.5 A4 4 0 0 1 22 2.5 H26 A4 4 0 0 1 30 6.5 V11 Z"/>
    <path class="s" d="M18 16 H30 V33 H18 Z"/>
    <path class="s lt" d="M18 33 H30 L26.9 39 H21.1 Z"/>
    <path class="s" d="M21.1 39 H26.9 L25 43.8 Q24 45.8 23 43.8 Z"/>
    <path class="s lt" d="M17.5 11 H30.5 V16 H17.5 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 2: [48.8, 5.6], 5: "M18.8 13.5 L29.2 13.5", 6: [46.4, 5.6] },
  parts: { base: null, mark0: "base", pencil: "base", mark: null },
  motion: [
    { verb: "slide", by: [4, 0], hold: 50, sfx: "touch", part: "pencil" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
