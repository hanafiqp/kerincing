// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-share", label: "Message circle share", group: "Round messages", story: "Bubble pops, share spreads", color: "#5B7CFF",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M28.93 17.9 Q28.45 16.97 27.51 17.45 L17.5 22.63 Q16.78 23 17.5 23.37 L27.51 28.55 Q28.45 29.03 28.93 28.1 L28.93 28.1 Q29.41 27.17 28.48 26.68 L22.07 23.37 Q21.36 23 22.07 22.63 L28.48 19.32 Q29.41 18.83 28.93 17.9 Z" fill="#dbe2ff"/>
    <path d="M26.3 17.9 A2.63 2.63 0 1 0 31.56 17.9 A2.63 2.63 0 1 0 26.3 17.9 Z" fill="#dbe2ff"/>
    <path d="M16.44 23 A2.63 2.63 0 1 0 21.7 23 A2.63 2.63 0 1 0 16.44 23 Z" fill="#dbe2ff"/>
    <path d="M26.3 28.1 A2.63 2.63 0 1 0 31.56 28.1 A2.63 2.63 0 1 0 26.3 28.1 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M28.93 17.9 Q28.45 16.97 27.51 17.45 L17.5 22.63 Q16.78 23 17.5 23.37 L27.51 28.55 Q28.45 29.03 28.93 28.1 L28.93 28.1 Q29.41 27.17 28.48 26.68 L22.07 23.37 Q21.36 23 22.07 22.63 L28.48 19.32 Q29.41 18.83 28.93 17.9 Z"/>
    <path class="ko" d="M26.3 17.9 A2.63 2.63 0 1 0 31.56 17.9 A2.63 2.63 0 1 0 26.3 17.9 Z"/>
    <path class="ko" d="M16.44 23 A2.63 2.63 0 1 0 21.7 23 A2.63 2.63 0 1 0 16.44 23 Z"/>
    <path class="ko" d="M26.3 28.1 A2.63 2.63 0 1 0 31.56 28.1 A2.63 2.63 0 1 0 26.3 28.1 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M28.93 17.9 L19.07 23 L28.93 28.1"/>
    <circle class="s lt" cx="28.93" cy="17.9" r="2.37"/>
    <circle class="s lt" cx="19.07" cy="23" r="2.37"/>
    <circle class="s lt" cx="28.93" cy="28.1" r="2.37"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "spread", delay: 150 },
  ],
};
