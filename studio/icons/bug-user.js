// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bug-user", label: "Bug user", group: "Tool actions", story: "Bug wriggles, face nods", color: "#34C26B", accent: "#FFC83D", accent2: "#FFB547",
  body: "creature", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="beetle">
    <path d="M22.4 8.2 L18.4 3.7 A1.2 1.2 0 0 0 16.6 5.3 L20.6 9.8 A1.2 1.2 0 0 0 22.4 8.2 Z" fill="#22974F"/>
    <path d="M27.4 9.8 L31.4 5.3 A1.2 1.2 0 0 0 29.6 3.7 L25.6 8.2 A1.2 1.2 0 0 0 27.4 9.8 Z" fill="#22974F"/>
    <path d="M13.54 20.93 L8.54 18.43 A1.2 1.2 0 0 0 7.46 20.57 L12.46 23.07 A1.2 1.2 0 0 0 13.54 20.93 Z" fill="#22974F"/>
    <path d="M12.5 27.8 L7 27.8 A1.2 1.2 0 0 0 7 30.2 L12.5 30.2 A1.2 1.2 0 0 0 12.5 27.8 Z" fill="#22974F"/>
    <path d="M12.26 34.55 L7.76 38.05 A1.2 1.2 0 0 0 9.24 39.95 L13.74 36.45 A1.2 1.2 0 0 0 12.26 34.55 Z" fill="#22974F"/>
    <path d="M35.54 23.07 L40.54 20.57 A1.2 1.2 0 0 0 39.46 18.43 L34.46 20.93 A1.2 1.2 0 0 0 35.54 23.07 Z" fill="#22974F"/>
    <path d="M35.5 30.2 L41 30.2 A1.2 1.2 0 0 0 41 27.8 L35.5 27.8 A1.2 1.2 0 0 0 35.5 30.2 Z" fill="#22974F"/>
    <path d="M34.26 36.45 L38.76 39.95 A1.2 1.2 0 0 0 40.24 38.05 L35.74 34.55 A1.2 1.2 0 0 0 34.26 36.45 Z" fill="#22974F"/>
    <path class="sh" d="M18.5 13 A5.5 5.5 0 1 0 29.5 13 A5.5 5.5 0 1 0 18.5 13 Z" fill="#22974F" transform="translate(0 1)"/>
    <path d="M18.5 13 A5.5 5.5 0 1 0 29.5 13 A5.5 5.5 0 1 0 18.5 13 Z" fill="#34C26B"/>
    <path class="sh" d="M24 16 C31 16 35.5 21 35.5 29 C35.5 37 30.5 42.5 24 42.5 C17.5 42.5 12.5 37 12.5 29 C12.5 21 17 16 24 16 Z" fill="#D98A1F" transform="translate(0 1.6)"/>
    <path d="M24 16 C31 16 35.5 21 35.5 29 C35.5 37 30.5 42.5 24 42.5 C17.5 42.5 12.5 37 12.5 29 C12.5 21 17 16 24 16 Z" fill="#FFB547"/>
    <g data-part="wingL">
    <path class="sh" d="M23.4 17.2 V42.4 C17.4 42 12.5 36.6 12.5 29 C12.5 21.6 16.6 17.4 23.4 17.2 Z" fill="#22974F" transform="translate(0 1.6)"/>
    <path d="M23.4 17.2 V42.4 C17.4 42 12.5 36.6 12.5 29 C12.5 21.6 16.6 17.4 23.4 17.2 Z" fill="#34C26B"/>
    <circle class="dt" cx="18" cy="26" r="2" fill="#D5F5E0" opacity=".7"/>
    <path class="hl" d="M15.5 27 C15.5 23 17 20.5 19.5 19.6" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round"/>
    </g>
    <g data-part="wingR">
    <path class="sh" d="M24.6 17.2 V42.4 C30.6 42 35.5 36.6 35.5 29 C35.5 21.6 31.4 17.4 24.6 17.2 Z" fill="#22974F" transform="translate(0 1.6)"/>
    <path d="M24.6 17.2 V42.4 C30.6 42 35.5 36.6 35.5 29 C35.5 21.6 31.4 17.4 24.6 17.2 Z" fill="#34C26B"/>
    <circle class="dt" cx="30" cy="33" r="2" fill="#D5F5E0" opacity=".7"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#FFC83D"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#FFC83D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="beetle">
    <path d="M22.4 8.2 L18.4 3.7 A1.2 1.2 0 0 0 16.6 5.3 L20.6 9.8 A1.2 1.2 0 0 0 22.4 8.2 Z"/>
    <path d="M27.4 9.8 L31.4 5.3 A1.2 1.2 0 0 0 29.6 3.7 L25.6 8.2 A1.2 1.2 0 0 0 27.4 9.8 Z"/>
    <path d="M13.54 20.93 L8.54 18.43 A1.2 1.2 0 0 0 7.46 20.57 L12.46 23.07 A1.2 1.2 0 0 0 13.54 20.93 Z"/>
    <path d="M12.5 27.8 L7 27.8 A1.2 1.2 0 0 0 7 30.2 L12.5 30.2 A1.2 1.2 0 0 0 12.5 27.8 Z"/>
    <path d="M12.26 34.55 L7.76 38.05 A1.2 1.2 0 0 0 9.24 39.95 L13.74 36.45 A1.2 1.2 0 0 0 12.26 34.55 Z"/>
    <path d="M35.54 23.07 L40.54 20.57 A1.2 1.2 0 0 0 39.46 18.43 L34.46 20.93 A1.2 1.2 0 0 0 35.54 23.07 Z"/>
    <path d="M35.5 30.2 L41 30.2 A1.2 1.2 0 0 0 41 27.8 L35.5 27.8 A1.2 1.2 0 0 0 35.5 30.2 Z"/>
    <path d="M34.26 36.45 L38.76 39.95 A1.2 1.2 0 0 0 40.24 38.05 L35.74 34.55 A1.2 1.2 0 0 0 34.26 36.45 Z"/>
    <path d="M18.5 13 A5.5 5.5 0 1 0 29.5 13 A5.5 5.5 0 1 0 18.5 13 Z"/>
    <path class="gap" d="M24 16 C31 16 35.5 21 35.5 29 C35.5 37 30.5 42.5 24 42.5 C17.5 42.5 12.5 37 12.5 29 C12.5 21 17 16 24 16 Z"/>
    <path class="t2" d="M24 16 C31 16 35.5 21 35.5 29 C35.5 37 30.5 42.5 24 42.5 C17.5 42.5 12.5 37 12.5 29 C12.5 21 17 16 24 16 Z"/>
    <g data-part="wingL">
    <path class="gap" d="M23.4 17.2 V42.4 C17.4 42 12.5 36.6 12.5 29 C12.5 21.6 16.6 17.4 23.4 17.2 Z"/>
    <path d="M23.4 17.2 V42.4 C17.4 42 12.5 36.6 12.5 29 C12.5 21.6 16.6 17.4 23.4 17.2 Z"/>
    </g>
    <g data-part="wingR">
    <path class="gap" d="M24.6 17.2 V42.4 C30.6 42 35.5 36.6 35.5 29 C35.5 21.6 31.4 17.4 24.6 17.2 Z"/>
    <path d="M24.6 17.2 V42.4 C30.6 42 35.5 36.6 35.5 29 C35.5 21.6 31.4 17.4 24.6 17.2 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="beetle">
    <path d="M21.5 9 L17.5 4.5 M26.5 9 L30.5 4.5 M13 22 L8 19.5 M12.5 29 L7 29 M13 35.5 L8.5 39 M35 22 L40 19.5 M35.5 29 L41 29 M35 35.5 L39.5 39"/>
    <path class="s" d="M18.5 13 A5.5 5.5 0 1 0 29.5 13 A5.5 5.5 0 1 0 18.5 13 Z"/>
    <path class="s a2" d="M24 16 C31 16 35.5 21 35.5 29 C35.5 37 30.5 42.5 24 42.5 C17.5 42.5 12.5 37 12.5 29 C12.5 21 17 16 24 16 Z"/>
    <g data-part="wingL">
    <path class="s" d="M23.4 17.2 V42.4 C17.4 42 12.5 36.6 12.5 29 C12.5 21.6 16.6 17.4 23.4 17.2 Z"/>
    </g>
    <g data-part="wingR">
    <path class="s" d="M24.6 17.2 V42.4 C30.6 42 35.5 36.6 35.5 29 C35.5 21.6 31.4 17.4 24.6 17.2 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 5: [27.2, 6.2] },
  parts: { base: null, beetle: "base", wingL: "beetle", wingR: "beetle", mark: null, face: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "buzz", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
