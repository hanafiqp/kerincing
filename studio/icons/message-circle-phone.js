// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-phone", label: "Message circle phone", group: "Round messages", story: "Bubble pops, phone rings", color: "#5B7CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M19.32 15.91 H20.86 A1.46 1.46 0 0 1 22.25 16.96 L22.89 19.34 A1.46 1.46 0 0 1 22.47 20.81 L21.3 21.83 A9.5 9.5 0 0 0 25.17 25.7 L26.19 24.53 A1.46 1.46 0 0 1 27.66 24.11 L30.04 24.75 A1.46 1.46 0 0 1 31.09 26.14 V27.68 A2.41 2.41 0 0 1 28.54 30.09 C22.18 29.65 17.35 24.82 16.91 18.46 A2.41 2.41 0 0 1 19.32 15.91 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.32 15.91 H20.86 A1.46 1.46 0 0 1 22.25 16.96 L22.89 19.34 A1.46 1.46 0 0 1 22.47 20.81 L21.3 21.83 A9.5 9.5 0 0 0 25.17 25.7 L26.19 24.53 A1.46 1.46 0 0 1 27.66 24.11 L30.04 24.75 A1.46 1.46 0 0 1 31.09 26.14 V27.68 A2.41 2.41 0 0 1 28.54 30.09 C22.18 29.65 17.35 24.82 16.91 18.46 A2.41 2.41 0 0 1 19.32 15.91 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M19.32 15.91 H20.86 A1.46 1.46 0 0 1 22.25 16.96 L22.89 19.34 A1.46 1.46 0 0 1 22.47 20.81 L21.3 21.83 A9.5 9.5 0 0 0 25.17 25.7 L26.19 24.53 A1.46 1.46 0 0 1 27.66 24.11 L30.04 24.75 A1.46 1.46 0 0 1 31.09 26.14 V27.68 A2.41 2.41 0 0 1 28.54 30.09 C22.18 29.65 17.35 24.82 16.91 18.46 A2.41 2.41 0 0 1 19.32 15.91 Z"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { part: "mark", verb: "ring", pivot: [24, 23], amp: 14, cycles: 3, tone: "none", style: "rattle", sfx: "phone-ring", delay: 150 },
  ],
};
