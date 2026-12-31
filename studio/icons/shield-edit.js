// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-edit", label: "Shield edit", group: "Locks & keys", story: "Shield takes a hit, pencil scribbles", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M12.23 34.37 L12.93 25.66 L28.71 9.88 Q31.3 7.29 33.89 9.88 L36.72 12.71 Q39.31 15.3 36.72 17.89 L20.94 33.67 Z" fill="#dfe6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M12.23 34.37 L12.93 25.66 L28.71 9.88 Q31.3 7.29 33.89 9.88 L36.72 12.71 Q39.31 15.3 36.72 17.89 L20.94 33.67 Z"/>
    <path d="M25.01 14.06 A.9 .9 0 0 1 26.29 12.78 L33.82 20.31 A.9 .9 0 0 1 32.54 21.59 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M12.23 34.37 L12.93 25.66 L28.71 9.88 Q31.3 7.29 33.89 9.88 L36.72 12.71 Q39.31 15.3 36.72 17.89 L20.94 33.67 Z"/>
    <path class="dt" d="M12.93 25.66 L20.94 33.67"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { shield: null, mark: "shield" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "ring", part: "mark", pivot: [33.99, 12.610000000000001], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
