// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "share-circle", label: "Share circle", group: "Basic circles", story: "Button swells, share spreads", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M30.09 17.7 Q29.61 16.77 28.67 17.25 L16.34 23.63 Q15.62 24 16.34 24.37 L28.67 30.75 Q29.61 31.23 30.09 30.3 L30.09 30.3 Q30.57 29.37 29.64 28.88 L20.91 24.37 Q20.2 24 20.91 23.63 L29.64 19.12 Q30.57 18.63 30.09 17.7 Z" fill="#d5e9ff"/>
    <path d="M26.84 17.7 A3.26 3.26 0 1 0 33.34 17.7 A3.26 3.26 0 1 0 26.84 17.7 Z" fill="#d5e9ff"/>
    <path d="M14.65 24 A3.26 3.26 0 1 0 21.16 24 A3.26 3.26 0 1 0 14.65 24 Z" fill="#d5e9ff"/>
    <path d="M26.84 30.3 A3.26 3.26 0 1 0 33.34 30.3 A3.26 3.26 0 1 0 26.84 30.3 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M30.09 17.7 Q29.61 16.77 28.67 17.25 L16.34 23.63 Q15.62 24 16.34 24.37 L28.67 30.75 Q29.61 31.23 30.09 30.3 L30.09 30.3 Q30.57 29.37 29.64 28.88 L20.91 24.37 Q20.2 24 20.91 23.63 L29.64 19.12 Q30.57 18.63 30.09 17.7 Z"/>
    <path class="ko" d="M26.84 17.7 A3.26 3.26 0 1 0 33.34 17.7 A3.26 3.26 0 1 0 26.84 17.7 Z"/>
    <path class="ko" d="M14.65 24 A3.26 3.26 0 1 0 21.16 24 A3.26 3.26 0 1 0 14.65 24 Z"/>
    <path class="ko" d="M26.84 30.3 A3.26 3.26 0 1 0 33.34 30.3 A3.26 3.26 0 1 0 26.84 30.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M30.09 17.7 L17.91 24 L30.09 30.3"/>
    <circle class="s lt" cx="30.09" cy="17.7" r="2.93"/>
    <circle class="s lt" cx="17.91" cy="24" r="2.93"/>
    <circle class="s lt" cx="30.09" cy="30.3" r="2.93"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "spread", delay: 150 },
  ],
};
