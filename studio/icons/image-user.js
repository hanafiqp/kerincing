// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "image-user", label: "Image user", group: "Photo & film actions", story: "Sun hops, face nods", color: "#3F9BFF", accent: "#20C997",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["frame", "sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#3F9BFF"/>
    <path d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="sun">
    <path d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z" fill="#FFE08A"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path class="ko" d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z"/>
    </g>
    <g data-part="sun">
    <path class="ko" d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z"/>
    <path d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z"/>
    <path d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 6 H35 A6 6 0 0 1 41 12 V32 A6 6 0 0 1 35 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/>
    <path class="s lt" d="M8.8 30.8 L15.4 21.8 Q17 20 18.8 21.6 L23.4 26 L27 22.2 Q28.6 20.6 30.2 22.2 L36 28.6 V30 A2.8 2.8 0 0 1 33.2 32.8 H10.8 Q7.6 32.8 8.8 30.8 Z"/>
    </g>
    <g data-part="sun">
    <path class="s lt" d="M10 14.4 A3.4 3.4 0 1 0 16.8 14.4 A3.4 3.4 0 1 0 10 14.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z"/>
    </g>
    </g>`,
  pen: { 0: [35, 7.4] },
  parts: { frame: null, sun: null, mark: null, face: "mark" },
  motion: [
    { verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter" },
    { verb: "ring", part: "face", pivot: [35.8, 34.4], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
