// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "newtons-cradle", label: "Newtons cradle", group: "Science", story: "Ball clicks, the last one flies", color: "#7C8DB5", accent: "#5B7CFF",
  body: "metal", size: 0.5,
  glass: { front: ["b1", "mid", "b2"], back: ["frame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M5.8 3.4 H42.2 A2.4 2.4 0 0 1 44.6 5.8 V8.4 A2.4 2.4 0 0 1 42.2 10.8 H5.8 A2.4 2.4 0 0 1 3.4 8.4 V5.8 A2.4 2.4 0 0 1 5.8 3.4 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M5.8 3.4 H42.2 A2.4 2.4 0 0 1 44.6 5.8 V8.4 A2.4 2.4 0 0 1 42.2 10.8 H5.8 A2.4 2.4 0 0 1 3.4 8.4 V5.8 A2.4 2.4 0 0 1 5.8 3.4 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="b1">
    <path class="sh" d="M8.7 9 A1.9 1.9 0 0 1 12.5 9 L12.5 30 A1.9 1.9 0 0 1 8.7 30 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8.7 9 A1.9 1.9 0 0 1 12.5 9 L12.5 30 A1.9 1.9 0 0 1 8.7 30 Z" fill="#7C8DB5"/>
    <path class="sh" d="M3.6 35 A7 7 0 1 0 17.6 35 A7 7 0 1 0 3.6 35 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3.6 35 A7 7 0 1 0 17.6 35 A7 7 0 1 0 3.6 35 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M22.3 9 A1.9 1.9 0 0 1 26.1 9 L26.1 30 A1.9 1.9 0 0 1 22.3 30 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M22.3 9 A1.9 1.9 0 0 1 26.1 9 L26.1 30 A1.9 1.9 0 0 1 22.3 30 Z" fill="#7C8DB5"/>
    <path class="sh" d="M17.2 35 A7 7 0 1 0 31.2 35 A7 7 0 1 0 17.2 35 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M17.2 35 A7 7 0 1 0 31.2 35 A7 7 0 1 0 17.2 35 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="b2">
    <path class="sh" d="M35.9 9 A1.9 1.9 0 0 1 39.7 9 L39.7 30 A1.9 1.9 0 0 1 35.9 30 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M35.9 9 A1.9 1.9 0 0 1 39.7 9 L39.7 30 A1.9 1.9 0 0 1 35.9 30 Z" fill="#7C8DB5"/>
    <path class="sh" d="M30.8 35 A7 7 0 1 0 44.8 35 A7 7 0 1 0 30.8 35 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M30.8 35 A7 7 0 1 0 44.8 35 A7 7 0 1 0 30.8 35 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M5.8 3.4 H42.2 A2.4 2.4 0 0 1 44.6 5.8 V8.4 A2.4 2.4 0 0 1 42.2 10.8 H5.8 A2.4 2.4 0 0 1 3.4 8.4 V5.8 A2.4 2.4 0 0 1 5.8 3.4 Z"/>
    <path d="M5.8 3.4 H42.2 A2.4 2.4 0 0 1 44.6 5.8 V8.4 A2.4 2.4 0 0 1 42.2 10.8 H5.8 A2.4 2.4 0 0 1 3.4 8.4 V5.8 A2.4 2.4 0 0 1 5.8 3.4 Z"/>
    </g>
    <g data-part="b1">
    <path class="gap" d="M8.7 9 A1.9 1.9 0 0 1 12.5 9 L12.5 30 A1.9 1.9 0 0 1 8.7 30 Z"/>
    <path d="M8.7 9 A1.9 1.9 0 0 1 12.5 9 L12.5 30 A1.9 1.9 0 0 1 8.7 30 Z"/>
    <path class="gap" d="M3.6 35 A7 7 0 1 0 17.6 35 A7 7 0 1 0 3.6 35 Z"/>
    <path d="M3.6 35 A7 7 0 1 0 17.6 35 A7 7 0 1 0 3.6 35 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M22.3 9 A1.9 1.9 0 0 1 26.1 9 L26.1 30 A1.9 1.9 0 0 1 22.3 30 Z"/>
    <path d="M22.3 9 A1.9 1.9 0 0 1 26.1 9 L26.1 30 A1.9 1.9 0 0 1 22.3 30 Z"/>
    <path class="gap" d="M17.2 35 A7 7 0 1 0 31.2 35 A7 7 0 1 0 17.2 35 Z"/>
    <path d="M17.2 35 A7 7 0 1 0 31.2 35 A7 7 0 1 0 17.2 35 Z"/>
    </g>
    <g data-part="b2">
    <path class="gap" d="M35.9 9 A1.9 1.9 0 0 1 39.7 9 L39.7 30 A1.9 1.9 0 0 1 35.9 30 Z"/>
    <path d="M35.9 9 A1.9 1.9 0 0 1 39.7 9 L39.7 30 A1.9 1.9 0 0 1 35.9 30 Z"/>
    <path class="gap" d="M30.8 35 A7 7 0 1 0 44.8 35 A7 7 0 1 0 30.8 35 Z"/>
    <path d="M30.8 35 A7 7 0 1 0 44.8 35 A7 7 0 1 0 30.8 35 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s ac" d="M5.8 3.4 H42.2 A2.4 2.4 0 0 1 44.6 5.8 V8.4 A2.4 2.4 0 0 1 42.2 10.8 H5.8 A2.4 2.4 0 0 1 3.4 8.4 V5.8 A2.4 2.4 0 0 1 5.8 3.4 Z"/>
    </g>
    <g data-part="b1">
    <path class="s" d="M8.7 9 A1.9 1.9 0 0 1 12.5 9 L12.5 30 A1.9 1.9 0 0 1 8.7 30 Z"/>
    <path class="s" d="M3.6 35 A7 7 0 1 0 17.6 35 A7 7 0 1 0 3.6 35 Z"/>
    </g>
    <g data-part="mid">
    <path class="s" d="M22.3 9 A1.9 1.9 0 0 1 26.1 9 L26.1 30 A1.9 1.9 0 0 1 22.3 30 Z"/>
    <path class="s" d="M17.2 35 A7 7 0 1 0 31.2 35 A7 7 0 1 0 17.2 35 Z"/>
    </g>
    <g data-part="b2">
    <path class="s" d="M35.9 9 A1.9 1.9 0 0 1 39.7 9 L39.7 30 A1.9 1.9 0 0 1 35.9 30 Z"/>
    <path class="s" d="M30.8 35 A7 7 0 1 0 44.8 35 A7 7 0 1 0 30.8 35 Z"/>
    </g>`,
  pen: { 0: "M4.7 7.1 L43.3 7.1", 1: "M10.6 8.6 L10.6 30.4", 2: [6.2, 6.2], 3: "M24.2 8.6 L24.2 30.4", 5: "M37.8 8.6 L37.8 30.4", 6: [19.4, 6.2] },
  parts: { frame: null, b1: null, mid: null, b2: null },
  motion: [
    { verb: "ring", part: "b1", pivot: [10.6, 8], amp: 14, cycles: 1, tone: "none", sfx: "clink" },
    { verb: "ring", part: "b2", pivot: [37.8, 8], amp: -14, cycles: 1, tone: "none", sfx: "none", delay: 260 },
  ],
};
