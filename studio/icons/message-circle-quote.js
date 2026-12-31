// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-quote", label: "Message circle quote", group: "Round messages", story: "Bubble pops, quotes hop", color: "#5B7CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M17.03 23.68 V20.62 A4.08 4.08 0 0 1 21.11 16.88 V19.6 A2.04 2.04 0 0 0 19.75 20.96 H21.28 A1.53 1.53 0 0 1 22.81 22.49 V26.4 A1.53 1.53 0 0 1 21.28 27.93 H18.56 A1.53 1.53 0 0 1 17.03 26.4 Z" fill="#dbe2ff"/>
    <path d="M25.02 23.68 V20.62 A4.08 4.08 0 0 1 29.1 16.88 V19.6 A2.04 2.04 0 0 0 27.74 20.96 H29.27 A1.53 1.53 0 0 1 30.8 22.49 V26.4 A1.53 1.53 0 0 1 29.27 27.93 H26.55 A1.53 1.53 0 0 1 25.02 26.4 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.03 23.68 V20.62 A4.08 4.08 0 0 1 21.11 16.88 V19.6 A2.04 2.04 0 0 0 19.75 20.96 H21.28 A1.53 1.53 0 0 1 22.81 22.49 V26.4 A1.53 1.53 0 0 1 21.28 27.93 H18.56 A1.53 1.53 0 0 1 17.03 26.4 Z"/>
    <path class="ko" d="M25.02 23.68 V20.62 A4.08 4.08 0 0 1 29.1 16.88 V19.6 A2.04 2.04 0 0 0 27.74 20.96 H29.27 A1.53 1.53 0 0 1 30.8 22.49 V26.4 A1.53 1.53 0 0 1 29.27 27.93 H26.55 A1.53 1.53 0 0 1 25.02 26.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.03 23.68 V20.62 A4.08 4.08 0 0 1 21.11 16.88 V19.6 A2.04 2.04 0 0 0 19.75 20.96 H21.28 A1.53 1.53 0 0 1 22.81 22.49 V26.4 A1.53 1.53 0 0 1 21.28 27.93 H18.56 A1.53 1.53 0 0 1 17.03 26.4 Z"/>
    <path class="s lt" d="M25.02 23.68 V20.62 A4.08 4.08 0 0 1 29.1 16.88 V19.6 A2.04 2.04 0 0 0 27.74 20.96 H29.27 A1.53 1.53 0 0 1 30.8 22.49 V26.4 A1.53 1.53 0 0 1 29.27 27.93 H26.55 A1.53 1.53 0 0 1 25.02 26.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 150, sfx: "pair", delay: 150 },
  ],
};
