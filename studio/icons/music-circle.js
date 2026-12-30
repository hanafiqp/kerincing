// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "music-circle", label: "Music circle", group: "Basic circles", story: "Button swells, note dances", color: "#FF5C93",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14979" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5C93"/>
    <g data-part="mark">
    <path d="M19.8 30.16 V17 L33.24 15.04 V28.2 H29.6 V20.36 L23.16 21.48 V30.16 Z" fill="#ffdbe7"/>
    <path d="M14.76 30.16 A3.64 3.64 0 1 0 22.04 30.16 A3.64 3.64 0 1 0 14.76 30.16 Z" fill="#ffdbe7"/>
    <path d="M25.96 28.2 A3.64 3.64 0 1 0 33.24 28.2 A3.64 3.64 0 1 0 25.96 28.2 Z" fill="#ffdbe7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.8 30.16 V17 L33.24 15.04 V28.2 H29.6 V20.36 L23.16 21.48 V30.16 Z"/>
    <path class="ko" d="M14.76 30.16 A3.64 3.64 0 1 0 22.04 30.16 A3.64 3.64 0 1 0 14.76 30.16 Z"/>
    <path class="ko" d="M25.96 28.2 A3.64 3.64 0 1 0 33.24 28.2 A3.64 3.64 0 1 0 25.96 28.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M21.48 30.16 V18.4 L32.68 16.44 V28.2"/>
    <path class="s lt" d="M14.76 30.16 A3.64 3.64 0 1 0 22.04 30.16 A3.64 3.64 0 1 0 14.76 30.16 Z"/>
    <path class="s lt" d="M25.96 28.2 A3.64 3.64 0 1 0 33.24 28.2 A3.64 3.64 0 1 0 25.96 28.2 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 32.4], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
