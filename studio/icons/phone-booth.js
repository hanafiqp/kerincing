// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-booth", label: "Phone booth", group: "Street", story: "Somebody's calling", color: "#FF5263", accent: "#7C8DB5",
  body: "metal", size: 4,
  glass: { front: ["booth"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M10 39.6 H38 A2 2 0 0 1 40 41.6 V42.6 A2 2 0 0 1 38 44.6 H10 A2 2 0 0 1 8 42.6 V41.6 A2 2 0 0 1 10 39.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 39.6 H38 A2 2 0 0 1 40 41.6 V42.6 A2 2 0 0 1 38 44.6 H10 A2 2 0 0 1 8 42.6 V41.6 A2 2 0 0 1 10 39.6 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="booth">
    <path class="sh" d="M12 8 A12 6 0 0 1 36 8 H38 V40 H10 V8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M12 8 A12 6 0 0 1 36 8 H38 V40 H10 V8 Z" fill="#FF5263"/>
    <path d="M16.2 15 H21.4 A1.2 1.2 0 0 1 22.6 16.2 V22.8 A1.2 1.2 0 0 1 21.4 24 H16.2 A1.2 1.2 0 0 1 15 22.8 V16.2 A1.2 1.2 0 0 1 16.2 15 Z" fill="#ffd9dd"/>
    <path d="M26.6 15 H31.8 A1.2 1.2 0 0 1 33 16.2 V22.8 A1.2 1.2 0 0 1 31.8 24 H26.6 A1.2 1.2 0 0 1 25.4 22.8 V16.2 A1.2 1.2 0 0 1 26.6 15 Z" fill="#ffd9dd"/>
    <path d="M16.2 27 H21.4 A1.2 1.2 0 0 1 22.6 28.2 V34.8 A1.2 1.2 0 0 1 21.4 36 H16.2 A1.2 1.2 0 0 1 15 34.8 V28.2 A1.2 1.2 0 0 1 16.2 27 Z" fill="#ffd9dd"/>
    <path d="M26.6 27 H31.8 A1.2 1.2 0 0 1 33 28.2 V34.8 A1.2 1.2 0 0 1 31.8 36 H26.6 A1.2 1.2 0 0 1 25.4 34.8 V28.2 A1.2 1.2 0 0 1 26.6 27 Z" fill="#ffd9dd"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M10 39.6 H38 A2 2 0 0 1 40 41.6 V42.6 A2 2 0 0 1 38 44.6 H10 A2 2 0 0 1 8 42.6 V41.6 A2 2 0 0 1 10 39.6 Z"/>
    <path d="M10 39.6 H38 A2 2 0 0 1 40 41.6 V42.6 A2 2 0 0 1 38 44.6 H10 A2 2 0 0 1 8 42.6 V41.6 A2 2 0 0 1 10 39.6 Z"/>
    </g>
    <g data-part="booth">
    <path class="gap" d="M12 8 A12 6 0 0 1 36 8 H38 V40 H10 V8 Z"/>
    <path d="M12 8 A12 6 0 0 1 36 8 H38 V40 H10 V8 Z"/>
    <path class="ko" d="M16.2 15 H21.4 A1.2 1.2 0 0 1 22.6 16.2 V22.8 A1.2 1.2 0 0 1 21.4 24 H16.2 A1.2 1.2 0 0 1 15 22.8 V16.2 A1.2 1.2 0 0 1 16.2 15 Z"/>
    <path class="ko" d="M26.6 15 H31.8 A1.2 1.2 0 0 1 33 16.2 V22.8 A1.2 1.2 0 0 1 31.8 24 H26.6 A1.2 1.2 0 0 1 25.4 22.8 V16.2 A1.2 1.2 0 0 1 26.6 15 Z"/>
    <path class="ko" d="M16.2 27 H21.4 A1.2 1.2 0 0 1 22.6 28.2 V34.8 A1.2 1.2 0 0 1 21.4 36 H16.2 A1.2 1.2 0 0 1 15 34.8 V28.2 A1.2 1.2 0 0 1 16.2 27 Z"/>
    <path class="ko" d="M26.6 27 H31.8 A1.2 1.2 0 0 1 33 28.2 V34.8 A1.2 1.2 0 0 1 31.8 36 H26.6 A1.2 1.2 0 0 1 25.4 34.8 V28.2 A1.2 1.2 0 0 1 26.6 27 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M10 39.6 H38 A2 2 0 0 1 40 41.6 V42.6 A2 2 0 0 1 38 44.6 H10 A2 2 0 0 1 8 42.6 V41.6 A2 2 0 0 1 10 39.6 Z"/>
    </g>
    <g data-part="booth">
    <path class="s" d="M12 8 A12 6 0 0 1 36 8 H38 V40 H10 V8 Z"/>
    <path class="s lt" d="M16.2 15 H21.4 A1.2 1.2 0 0 1 22.6 16.2 V22.8 A1.2 1.2 0 0 1 21.4 24 H16.2 A1.2 1.2 0 0 1 15 22.8 V16.2 A1.2 1.2 0 0 1 16.2 15 Z"/>
    <path class="s lt" d="M26.6 15 H31.8 A1.2 1.2 0 0 1 33 16.2 V22.8 A1.2 1.2 0 0 1 31.8 24 H26.6 A1.2 1.2 0 0 1 25.4 22.8 V16.2 A1.2 1.2 0 0 1 26.6 15 Z"/>
    <path class="s lt" d="M16.2 27 H21.4 A1.2 1.2 0 0 1 22.6 28.2 V34.8 A1.2 1.2 0 0 1 21.4 36 H16.2 A1.2 1.2 0 0 1 15 34.8 V28.2 A1.2 1.2 0 0 1 16.2 27 Z"/>
    <path class="s lt" d="M26.6 27 H31.8 A1.2 1.2 0 0 1 33 28.2 V34.8 A1.2 1.2 0 0 1 31.8 36 H26.6 A1.2 1.2 0 0 1 25.4 34.8 V28.2 A1.2 1.2 0 0 1 26.6 27 Z"/>
    </g>`,
  pen: { 0: "M9.3 42.1 L38.7 42.1", 1: [33.2, 7.4] },
  parts: { base: null, booth: null },
  motion: [
    { verb: "ring", part: "booth", pivot: [24, 44], style: "rattle", amp: 3, cycles: 3, tone: "none", sfx: "phone-ring" },
  ],
};
