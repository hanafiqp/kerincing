// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lottery-ticket", label: "Lottery ticket", group: "Games & toys", story: "Scratch and win", color: "#FF5C93",
  body: "paper", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ticket">
    <path class="sh" d="M4 12 A2.4 2.4 0 0 1 6.4 9.6 H41.6 A2.4 2.4 0 0 1 44 12 V19 A5 5 0 0 0 44 29 V36 A2.4 2.4 0 0 1 41.6 38.4 H6.4 A2.4 2.4 0 0 1 4 36 V29 A5 5 0 0 0 4 19 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M4 12 A2.4 2.4 0 0 1 6.4 9.6 H41.6 A2.4 2.4 0 0 1 44 12 V19 A5 5 0 0 0 44 29 V36 A2.4 2.4 0 0 1 41.6 38.4 H6.4 A2.4 2.4 0 0 1 4 36 V29 A5 5 0 0 0 4 19 Z" fill="#FF5C93"/>
    <path d="M11.4 24 A4.6 4.6 0 1 0 20.6 24 A4.6 4.6 0 1 0 11.4 24 Z" fill="#ffdbe7"/>
    <path d="M22.8 24 A4.6 4.6 0 1 0 32 24 A4.6 4.6 0 1 0 22.8 24 Z" fill="#ffdbe7"/>
    <path d="M35.6 17 L35.6 31" fill="none" stroke="#c14979" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ticket">
    <path class="gap" d="M4 12 A2.4 2.4 0 0 1 6.4 9.6 H41.6 A2.4 2.4 0 0 1 44 12 V19 A5 5 0 0 0 44 29 V36 A2.4 2.4 0 0 1 41.6 38.4 H6.4 A2.4 2.4 0 0 1 4 36 V29 A5 5 0 0 0 4 19 Z"/>
    <path d="M4 12 A2.4 2.4 0 0 1 6.4 9.6 H41.6 A2.4 2.4 0 0 1 44 12 V19 A5 5 0 0 0 44 29 V36 A2.4 2.4 0 0 1 41.6 38.4 H6.4 A2.4 2.4 0 0 1 4 36 V29 A5 5 0 0 0 4 19 Z"/>
    <path class="ko" d="M11.4 24 A4.6 4.6 0 1 0 20.6 24 A4.6 4.6 0 1 0 11.4 24 Z"/>
    <path class="ko" d="M22.8 24 A4.6 4.6 0 1 0 32 24 A4.6 4.6 0 1 0 22.8 24 Z"/>
    <path class="ko" d="M35.5 17 Q34.2 17 34.2 18.3 L34.2 29.7 Q34.2 31 35.5 31 L35.7 31 Q37 31 37 29.7 L37 18.3 Q37 17 35.7 17 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ticket">
    <path class="s" d="M4 12 A2.4 2.4 0 0 1 6.4 9.6 H41.6 A2.4 2.4 0 0 1 44 12 V19 A5 5 0 0 0 44 29 V36 A2.4 2.4 0 0 1 41.6 38.4 H6.4 A2.4 2.4 0 0 1 4 36 V29 A5 5 0 0 0 4 19 Z"/>
    <path class="s lt" d="M11.4 24 A4.6 4.6 0 1 0 20.6 24 A4.6 4.6 0 1 0 11.4 24 Z"/>
    <path class="s lt" d="M22.8 24 A4.6 4.6 0 1 0 32 24 A4.6 4.6 0 1 0 22.8 24 Z"/>
    <path d="M35.6 17 L35.6 31"/>
    </g>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { all: null, ticket: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "rasp" },
  ],
};
