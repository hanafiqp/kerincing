// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-music", label: "Message circle music", group: "Round messages", story: "Bubble pops, note dances", color: "#5B7CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M18.9 30.48 V14.5 L35.22 12.12 V28.1 H30.8 V18.58 L22.98 19.94 V30.48 Z" fill="#dbe2ff"/>
    <path d="M12.78 30.48 A4.42 4.42 0 1 0 21.62 30.48 A4.42 4.42 0 1 0 12.78 30.48 Z" fill="#dbe2ff"/>
    <path d="M26.38 28.1 A4.42 4.42 0 1 0 35.22 28.1 A4.42 4.42 0 1 0 26.38 28.1 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.9 30.48 V14.5 L35.22 12.12 V28.1 H30.8 V18.58 L22.98 19.94 V30.48 Z"/>
    <path class="ko" d="M12.78 30.48 A4.42 4.42 0 1 0 21.62 30.48 A4.42 4.42 0 1 0 12.78 30.48 Z"/>
    <path class="ko" d="M26.38 28.1 A4.42 4.42 0 1 0 35.22 28.1 A4.42 4.42 0 1 0 26.38 28.1 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M20.94 30.48 V16.2 L34.54 13.82 V28.1"/>
    <path class="s lt" d="M12.78 30.48 A4.42 4.42 0 1 0 21.62 30.48 A4.42 4.42 0 1 0 12.78 30.48 Z"/>
    <path class="s lt" d="M26.38 28.1 A4.42 4.42 0 1 0 35.22 28.1 A4.42 4.42 0 1 0 26.38 28.1 Z"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [24, 33.2], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
