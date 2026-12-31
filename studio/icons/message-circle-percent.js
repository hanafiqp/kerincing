// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-percent", label: "Message circle percent", group: "Round messages", story: "Bubble pops, percent tilts", color: "#8B6CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#6b55c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M18.9 29.12 Q20.24 30.24 21.36 28.9 L29.32 19.34 Q30.44 18 29.1 16.88 L29.1 16.88 Q27.76 15.76 26.64 17.1 L18.68 26.66 Q17.56 28 18.9 29.12 Z" fill="#e5dfff"/>
    <path d="M16.86 18.92 A2.55 2.55 0 1 0 21.96 18.92 A2.55 2.55 0 1 0 16.86 18.92 Z" fill="#e5dfff"/>
    <path d="M26.04 27.08 A2.55 2.55 0 1 0 31.14 27.08 A2.55 2.55 0 1 0 26.04 27.08 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.9 29.12 Q20.24 30.24 21.36 28.9 L29.32 19.34 Q30.44 18 29.1 16.88 L29.1 16.88 Q27.76 15.76 26.64 17.1 L18.68 26.66 Q17.56 28 18.9 29.12 Z"/>
    <path class="ko" d="M16.86 18.92 A2.55 2.55 0 1 0 21.96 18.92 A2.55 2.55 0 1 0 16.86 18.92 Z"/>
    <path class="ko" d="M26.04 27.08 A2.55 2.55 0 1 0 31.14 27.08 A2.55 2.55 0 1 0 26.04 27.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M18.9 29.12 L29.1 16.88"/>
    <circle class="s lt" cx="19.41" cy="18.92" r="2.29"/>
    <circle class="s lt" cx="28.59" cy="27.08" r="2.29"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { part: "mark", verb: "ring", pivot: [24, 23], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
