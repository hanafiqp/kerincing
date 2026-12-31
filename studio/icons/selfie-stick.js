// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "selfie-stick", label: "Selfie stick", group: "Trips", story: "Everyone in the frame", color: "#FF5263", accent: "#7C8DB5",
  body: "metal", size: 0.4,
  glass: { front: ["phone"], back: ["stick"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stick">
    <path class="sh" d="M6.77 44.77 A2.5 2.5 0 0 1 3.23 41.23 L25.23 19.23 A2.5 2.5 0 0 1 28.77 22.77 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6.77 44.77 A2.5 2.5 0 0 1 3.23 41.23 L25.23 19.23 A2.5 2.5 0 0 1 28.77 22.77 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="phone">
    <path class="sh" d="M37.08 3.28 L44.01 10.21 A3.6 3.6 45 0 1 44.01 15.3 L29.3 30.01 A3.6 3.6 45 0 1 24.21 30.01 L17.28 23.08 A3.6 3.6 45 0 1 17.28 17.99 L31.99 3.28 A3.6 3.6 45 0 1 37.08 3.28 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M37.08 3.28 L44.01 10.21 A3.6 3.6 45 0 1 44.01 15.3 L29.3 30.01 A3.6 3.6 45 0 1 24.21 30.01 L17.28 23.08 A3.6 3.6 45 0 1 17.28 17.99 L31.99 3.28 A3.6 3.6 45 0 1 37.08 3.28 Z" fill="#FF5263"/>
    <path d="M34.68 7.1 L40.19 12.62 A1.6 1.6 45 0 1 40.19 14.88 L30.43 24.64 A1.6 1.6 45 0 1 28.17 24.64 L22.66 19.12 A1.6 1.6 45 0 1 22.66 16.86 L32.41 7.1 A1.6 1.6 45 0 1 34.68 7.1 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stick">
    <path class="gap" d="M6.77 44.77 A2.5 2.5 0 0 1 3.23 41.23 L25.23 19.23 A2.5 2.5 0 0 1 28.77 22.77 Z"/>
    <path d="M6.77 44.77 A2.5 2.5 0 0 1 3.23 41.23 L25.23 19.23 A2.5 2.5 0 0 1 28.77 22.77 Z"/>
    </g>
    <g data-part="phone">
    <path class="gap" d="M37.08 3.28 L44.01 10.21 A3.6 3.6 45 0 1 44.01 15.3 L29.3 30.01 A3.6 3.6 45 0 1 24.21 30.01 L17.28 23.08 A3.6 3.6 45 0 1 17.28 17.99 L31.99 3.28 A3.6 3.6 45 0 1 37.08 3.28 Z"/>
    <path d="M37.08 3.28 L44.01 10.21 A3.6 3.6 45 0 1 44.01 15.3 L29.3 30.01 A3.6 3.6 45 0 1 24.21 30.01 L17.28 23.08 A3.6 3.6 45 0 1 17.28 17.99 L31.99 3.28 A3.6 3.6 45 0 1 37.08 3.28 Z"/>
    <path class="ko" d="M34.68 7.1 L40.19 12.62 A1.6 1.6 45 0 1 40.19 14.88 L30.43 24.64 A1.6 1.6 45 0 1 28.17 24.64 L22.66 19.12 A1.6 1.6 45 0 1 22.66 16.86 L32.41 7.1 A1.6 1.6 45 0 1 34.68 7.1 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stick">
    <path class="s ac" d="M6.77 44.77 A2.5 2.5 0 0 1 3.23 41.23 L25.23 19.23 A2.5 2.5 0 0 1 28.77 22.77 Z"/>
    </g>
    <g data-part="phone">
    <path class="s" d="M37.08 3.28 L44.01 10.21 A3.6 3.6 45 0 1 44.01 15.3 L29.3 30.01 A3.6 3.6 45 0 1 24.21 30.01 L17.28 23.08 A3.6 3.6 45 0 1 17.28 17.99 L31.99 3.28 A3.6 3.6 45 0 1 37.08 3.28 Z"/>
    <path class="s lt" d="M34.68 7.1 L40.19 12.62 A1.6 1.6 45 0 1 40.19 14.88 L30.43 24.64 A1.6 1.6 45 0 1 28.17 24.64 L22.66 19.12 A1.6 1.6 45 0 1 22.66 16.86 L32.41 7.1 A1.6 1.6 45 0 1 34.68 7.1 Z"/>
    </g>
    </g>`,
  pen: { 0: "M4.29 43.71 L27.71 20.29", 1: [2, 6.2] },
  parts: { all: null, stick: "all", phone: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [5, 43], amp: 8, cycles: 2, tone: "none", sfx: "shutter" },
  ],
};
