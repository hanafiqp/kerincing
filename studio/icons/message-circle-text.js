// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-text", label: "Message circle text", group: "Round messages", story: "Bubble pops, lines write", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M12.98 17.81 A1.75 1.75 0 0 1 12.98 14.31 L35.02 14.31 A1.75 1.75 0 0 1 35.02 17.81 Z" fill="#cceff2"/>
    <path d="M12.98 25.97 A1.75 1.75 0 0 1 12.98 22.47 L31.34 22.47 A1.75 1.75 0 0 1 31.34 25.97 Z" fill="#cceff2"/>
    <path d="M12.98 34.13 A1.75 1.75 0 0 1 12.98 30.63 L22.78 30.63 A1.75 1.75 0 0 1 22.78 34.13 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M12.98 17.81 A1.75 1.75 0 0 1 12.98 14.31 L35.02 14.31 A1.75 1.75 0 0 1 35.02 17.81 Z"/>
    <path class="ko" d="M12.98 25.97 A1.75 1.75 0 0 1 12.98 22.47 L31.34 22.47 A1.75 1.75 0 0 1 31.34 25.97 Z"/>
    <path class="ko" d="M12.98 34.13 A1.75 1.75 0 0 1 12.98 30.63 L22.78 30.63 A1.75 1.75 0 0 1 22.78 34.13 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M12.98 16.06 L35.02 16.06 M12.98 24.22 L31.34 24.22 M12.98 32.38 L22.78 32.38"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "slide", part: "mark", by: [3, 0], hold: 60, sfx: "write", delay: 150 },
  ],
};
