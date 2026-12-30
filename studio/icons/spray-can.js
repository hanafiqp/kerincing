// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spray-can", label: "Spray can", group: "Drawing tools", story: "Rattles and sprays", color: "#2FC274", accent: "#8B6CFF",
  body: "metal", size: 0.6,
  glass: { front: ["can"], back: ["mist"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mist">
    <path class="sh" d="M4.6 8 A3.4 3.4 0 1 0 11.4 8 A3.4 3.4 0 1 0 4.6 8 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M4.6 8 A3.4 3.4 0 1 0 11.4 8 A3.4 3.4 0 1 0 4.6 8 Z" fill="#8B6CFF"/>
    <path class="sh" d="M4.4 18 A3 3 0 1 0 10.4 18 A3 3 0 1 0 4.4 18 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M4.4 18 A3 3 0 1 0 10.4 18 A3 3 0 1 0 4.4 18 Z" fill="#8B6CFF"/>
    <path class="sh" d="M12.6 12.6 A3 3 0 1 0 18.6 12.6 A3 3 0 1 0 12.6 12.6 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M12.6 12.6 A3 3 0 1 0 18.6 12.6 A3 3 0 1 0 12.6 12.6 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="can">
    <path class="sh" d="M24.4 5 H29.6 A2.4 2.4 0 0 1 32 7.4 V9.6 A2.4 2.4 0 0 1 29.6 12 H24.4 A2.4 2.4 0 0 1 22 9.6 V7.4 A2.4 2.4 0 0 1 24.4 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24.4 5 H29.6 A2.4 2.4 0 0 1 32 7.4 V9.6 A2.4 2.4 0 0 1 29.6 12 H24.4 A2.4 2.4 0 0 1 22 9.6 V7.4 A2.4 2.4 0 0 1 24.4 5 Z" fill="#2FC274"/>
    <path class="sh" d="M17 22 A8 8 0 0 1 25 14 H31 A8 8 0 0 1 39 22 V40 A4.4 4.4 0 0 1 34.6 44.4 H21.4 A4.4 4.4 0 0 1 17 40 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17 22 A8 8 0 0 1 25 14 H31 A8 8 0 0 1 39 22 V40 A4.4 4.4 0 0 1 34.6 44.4 H21.4 A4.4 4.4 0 0 1 17 40 Z" fill="#2FC274"/>
    <path d="M18.2 25 H37.8 A0.8 0.8 0 0 1 38.6 25.8 V33.8 A0.8 0.8 0 0 1 37.8 34.6 H18.2 A0.8 0.8 0 0 1 17.4 33.8 V25.8 A0.8 0.8 0 0 1 18.2 25 Z" fill="#d1f2e0"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mist">
    <path class="gap" d="M4.6 8 A3.4 3.4 0 1 0 11.4 8 A3.4 3.4 0 1 0 4.6 8 Z"/>
    <path d="M4.6 8 A3.4 3.4 0 1 0 11.4 8 A3.4 3.4 0 1 0 4.6 8 Z"/>
    <path class="gap" d="M4.4 18 A3 3 0 1 0 10.4 18 A3 3 0 1 0 4.4 18 Z"/>
    <path d="M4.4 18 A3 3 0 1 0 10.4 18 A3 3 0 1 0 4.4 18 Z"/>
    <path class="gap" d="M12.6 12.6 A3 3 0 1 0 18.6 12.6 A3 3 0 1 0 12.6 12.6 Z"/>
    <path d="M12.6 12.6 A3 3 0 1 0 18.6 12.6 A3 3 0 1 0 12.6 12.6 Z"/>
    </g>
    <g data-part="can">
    <path class="gap" d="M24.4 5 H29.6 A2.4 2.4 0 0 1 32 7.4 V9.6 A2.4 2.4 0 0 1 29.6 12 H24.4 A2.4 2.4 0 0 1 22 9.6 V7.4 A2.4 2.4 0 0 1 24.4 5 Z"/>
    <path d="M24.4 5 H29.6 A2.4 2.4 0 0 1 32 7.4 V9.6 A2.4 2.4 0 0 1 29.6 12 H24.4 A2.4 2.4 0 0 1 22 9.6 V7.4 A2.4 2.4 0 0 1 24.4 5 Z"/>
    <path class="gap" d="M17 22 A8 8 0 0 1 25 14 H31 A8 8 0 0 1 39 22 V40 A4.4 4.4 0 0 1 34.6 44.4 H21.4 A4.4 4.4 0 0 1 17 40 Z"/>
    <path d="M17 22 A8 8 0 0 1 25 14 H31 A8 8 0 0 1 39 22 V40 A4.4 4.4 0 0 1 34.6 44.4 H21.4 A4.4 4.4 0 0 1 17 40 Z"/>
    <path class="ko" d="M18.2 25 H37.8 A0.8 0.8 0 0 1 38.6 25.8 V33.8 A0.8 0.8 0 0 1 37.8 34.6 H18.2 A0.8 0.8 0 0 1 17.4 33.8 V25.8 A0.8 0.8 0 0 1 18.2 25 Z"/>
    </g>`,
  line: `
    <g data-part="mist">
    <path class="s ac" d="M4.6 8 A3.4 3.4 0 1 0 11.4 8 A3.4 3.4 0 1 0 4.6 8 Z"/>
    <path class="s ac" d="M4.4 18 A3 3 0 1 0 10.4 18 A3 3 0 1 0 4.4 18 Z"/>
    <path class="s ac" d="M12.6 12.6 A3 3 0 1 0 18.6 12.6 A3 3 0 1 0 12.6 12.6 Z"/>
    </g>
    <g data-part="can">
    <path class="s" d="M24.4 5 H29.6 A2.4 2.4 0 0 1 32 7.4 V9.6 A2.4 2.4 0 0 1 29.6 12 H24.4 A2.4 2.4 0 0 1 22 9.6 V7.4 A2.4 2.4 0 0 1 24.4 5 Z"/>
    <path class="s" d="M17 22 A8 8 0 0 1 25 14 H31 A8 8 0 0 1 39 22 V40 A4.4 4.4 0 0 1 34.6 44.4 H21.4 A4.4 4.4 0 0 1 17 40 Z"/>
    <path class="s lt" d="M18.2 25 H37.8 A0.8 0.8 0 0 1 38.6 25.8 V33.8 A0.8 0.8 0 0 1 37.8 34.6 H18.2 A0.8 0.8 0 0 1 17.4 33.8 V25.8 A0.8 0.8 0 0 1 18.2 25 Z"/>
    </g>`,
  pen: { 4: [22.4, 6.7] },
  parts: { mist: null, can: null },
  motion: [
    { verb: "ring", part: "can", pivot: [28, 40], amp: 9, cycles: 2, tone: "none", sfx: "rattle", style: "rattle" },
    { verb: "pop", part: "mist", scale: 1.2, sfx: "steam", delay: 500 },
  ],
};
