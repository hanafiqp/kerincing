// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paint-roller-x", label: "Paint roller x", group: "Tool actions", story: "Paint goes on, x shakes no", color: "#7C5CFF", accent: "#FF5263", accent2: "#FF9F1C",
  body: "metal", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path data-part="paint" d="M9 5 H30 A3 3 0 0 1 33 8 V23 A3 3 0 0 1 30 26 H9 A3 3 0 0 1 6 23 V8 A3 3 0 0 1 9 5 Z" fill="#FF9F1C" opacity="0"/>
    <g data-part="roller">
    <path d="M34 18.3 H42.2 V31.2 H25.7 V34 H23.3 V28.8 H39.8 V20.7 H34 Z" fill="#8A93A8"/>
    <path class="sh" d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z" fill="#5A3BD9" transform="translate(0 1.2)"/>
    <path d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z" fill="#7C5CFF"/>
    <path class="sh" d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z" fill="#D97C00" transform="translate(0 1.4)"/>
    <path d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z" fill="#FF9F1C"/>
    <rect class="dt" x="10" y="15" width="20" height="1.4" rx=".7" fill="#fff" opacity=".4"/>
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
    <path data-part="paint" d="M9 5 H30 A3 3 0 0 1 33 8 V23 A3 3 0 0 1 30 26 H9 A3 3 0 0 1 6 23 V8 A3 3 0 0 1 9 5 Z" opacity="0"/>
    <g data-part="roller">
    <path class="gap" d="M34 18.3 H42.2 V31.2 H25.7 V34 H23.3 V28.8 H39.8 V20.7 H34 Z"/>
    <path class="gap" d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z"/>
    <path d="M34 18.3 H42.2 V31.2 H25.7 V34 H23.3 V28.8 H39.8 V20.7 H34 Z"/>
    <path d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z"/>
    <path class="gap" d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z"/>
    <path d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z"/>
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
    <path data-part="paint" class="s a2" d="M9 5 H30 A3 3 0 0 1 33 8 V23 A3 3 0 0 1 30 26 H9 A3 3 0 0 1 6 23 V8 A3 3 0 0 1 9 5 Z" opacity="0"/>
    <g data-part="roller">
    <path d="M35 19.5 H41 V30 H24.5 V33"/>
    <path class="s" d="M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z"/>
    <path class="s a2" d="M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 3: [14, 6.2], 4: [0.2, 6.2] },
  parts: { base: null, paint: "base", roller: "base", mark: null },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "swipe", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
