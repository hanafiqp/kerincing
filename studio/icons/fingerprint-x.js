// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fingerprint-x", label: "Fingerprint x", group: "Device actions", story: "Finger presses, x shakes no", color: "#14B8A6", accent: "#FF5263",
  body: "creature", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="pad">
    <path class="sh" d="M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z" fill="#0E8F81" transform="translate(0 1.6)"/>
    <path d="M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z" fill="#14B8A6"/>
    <path d="M19.8 31 V25 A4.2 4.2 0 0 1 28.2 25 V29.5 H25.8 V25 A1.8 1.8 0 0 0 22.2 25 V31 Z" fill="#CFF7F1"/>
    <path d="M15.8 36 V25 A8.2 8.2 0 0 1 32.2 25 V33 H29.8 V25 A5.8 5.8 0 0 0 18.2 25 V36 Z" fill="#CFF7F1"/>
    <path d="M11.8 27.5 V25 A12.2 12.2 0 0 1 36.2 25 V29 H33.8 V25 A9.8 9.8 0 0 0 14.2 25 V27.5 Z" fill="#CFF7F1"/>
    <path class="hl" d="M14.5 17 A12 15 0 0 1 19 10.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g data-part="scan">
    <rect data-part="beam" x="6" y="5" width="36" height="3" rx="1.5" fill="#FF4D6D" opacity="0"/>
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
    <g data-part="pad">
    <path d="M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z"/>
    <path class="ko" d="M19.8 31 V25 A4.2 4.2 0 0 1 28.2 25 V29.5 H25.8 V25 A1.8 1.8 0 0 0 22.2 25 V31 Z"/>
    <path class="ko" d="M15.8 36 V25 A8.2 8.2 0 0 1 32.2 25 V33 H29.8 V25 A5.8 5.8 0 0 0 18.2 25 V36 Z"/>
    <path class="ko" d="M11.8 27.5 V25 A12.2 12.2 0 0 1 36.2 25 V29 H33.8 V25 A9.8 9.8 0 0 0 14.2 25 V27.5 Z"/>
    </g>
    <g data-part="scan">
    <rect data-part="beam" class="lit" x="6" y="5" width="36" height="3" rx="1.5" opacity="0"/>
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
    <g data-part="pad">
    <path class="s" d="M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z"/>
    <path d="M21 31 V25 A3 3 0 0 1 27 25 V29.5"/>
    <path d="M17 36 V25 A7 7 0 0 1 31 25 V33"/>
    <path d="M13 27.5 V25 A11 11 0 0 1 35 25 V29"/>
    </g>
    <g data-part="scan">
    <rect data-part="beam" class="lit" x="6" y="5" width="36" height="3" rx="1.5" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [59.6, 7.2] },
  parts: { base: null, pad: "base", scan: "base", beam: "scan", mark: null },
  motion: [
    { verb: "press", depth: 2, sfx: "query", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
