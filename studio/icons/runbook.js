// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "runbook", label: "Runbook", group: "Running & uptime", story: "Step one: stay calm", color: "#2FC274", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["book"], back: [], top: ["play"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="book">
    <path class="sh" d="M10 3.4 H40 A3 3 0 0 1 43 6.4 V41.6 A3 3 0 0 1 40 44.6 H10 A5 5 0 0 1 5 39.6 V8.4 A5 5 0 0 1 10 3.4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 3.4 H40 A3 3 0 0 1 43 6.4 V41.6 A3 3 0 0 1 40 44.6 H10 A5 5 0 0 1 5 39.6 V8.4 A5 5 0 0 1 10 3.4 Z" fill="#2FC274"/>
    <path d="M7 37 L42 37" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="play">
    <path class="sh" d="M18.6 13.6 Q18.6 11 20.8 12.38 L30.8 18.62 Q33 20 30.8 21.38 L20.8 27.62 Q18.6 29 18.6 26.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M18.6 13.6 Q18.6 11 20.8 12.38 L30.8 18.62 Q33 20 30.8 21.38 L20.8 27.62 Q18.6 29 18.6 26.4 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="book">
    <path class="gap" d="M10 3.4 H40 A3 3 0 0 1 43 6.4 V41.6 A3 3 0 0 1 40 44.6 H10 A5 5 0 0 1 5 39.6 V8.4 A5 5 0 0 1 10 3.4 Z"/>
    <path d="M10 3.4 H40 A3 3 0 0 1 43 6.4 V41.6 A3 3 0 0 1 40 44.6 H10 A5 5 0 0 1 5 39.6 V8.4 A5 5 0 0 1 10 3.4 Z"/>
    <path class="ko" d="M7 37.11 Q7 38.51 8.4 38.51 L40.6 38.51 Q42 38.51 42 37.11 L42 36.89 Q42 35.49 40.6 35.49 L8.4 35.49 Q7 35.49 7 36.89 Z"/>
    </g>
    <g data-part="play">
    <path class="gap" d="M18.6 13.6 Q18.6 11 20.8 12.38 L30.8 18.62 Q33 20 30.8 21.38 L20.8 27.62 Q18.6 29 18.6 26.4 Z"/>
    <path d="M18.6 13.6 Q18.6 11 20.8 12.38 L30.8 18.62 Q33 20 30.8 21.38 L20.8 27.62 Q18.6 29 18.6 26.4 Z"/>
    </g>`,
  line: `
    <g data-part="book">
    <path class="s" d="M10 3.4 H40 A3 3 0 0 1 43 6.4 V41.6 A3 3 0 0 1 40 44.6 H10 A5 5 0 0 1 5 39.6 V8.4 A5 5 0 0 1 10 3.4 Z"/>
    <path d="M7 37 L42 37"/>
    </g>
    <g data-part="play">
    <path class="s ac" d="M18.6 13.6 Q18.6 11 20.8 12.38 L30.8 18.62 Q33 20 30.8 21.38 L20.8 27.62 Q18.6 29 18.6 26.4 Z"/>
    </g>`,
  pen: { 0: [36.8, 7.4] },
  parts: { book: null, play: null },
  motion: [
    { verb: "pop", part: "play", scale: 1.16, sfx: "play" },
  ],
};
