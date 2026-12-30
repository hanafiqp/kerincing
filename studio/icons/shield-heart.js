// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-heart", label: "Shield heart", group: "Money actions", story: "Shield takes a hit, heart beats", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M24 35.21 C17.08 30.33 9.75 24.63 9.75 18.12 C9.75 9.57 20.34 7.94 24 15.67 C27.66 7.94 38.25 9.57 38.25 18.12 C38.25 24.63 30.92 30.33 24 35.21 Z" fill="#dfe6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 35.21 C17.08 30.33 9.75 24.63 9.75 18.12 C9.75 9.57 20.34 7.94 24 15.67 C27.66 7.94 38.25 9.57 38.25 18.12 C38.25 24.63 30.92 30.33 24 35.21 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 35.21 C17.08 30.33 9.75 24.63 9.75 18.12 C9.75 9.57 20.34 7.94 24 15.67 C27.66 7.94 38.25 9.57 38.25 18.12 C38.25 24.63 30.92 30.33 24 35.21 Z"/>
    </g>
    </g>`,
  pen: { 0: [5.6, 7.4] },
  parts: { shield: null, mark: "shield" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
