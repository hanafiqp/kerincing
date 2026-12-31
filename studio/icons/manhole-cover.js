// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "manhole-cover", label: "Manhole cover", group: "Street", story: "Clanks underfoot", color: "#7C8DB5", accent: "#A9B6CE",
  body: "metal", size: 3,
  glass: { front: ["rim"], back: [], top: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rim">
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#A9B6CE"/>
    </g>
    <g data-part="lid">
    <path class="sh" d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z" fill="#7C8DB5"/>
    <path d="M17 17 L31 17 M14 24 L34 24 M17 31 L31 31" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rim">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    </g>
    <g data-part="lid">
    <path class="gap" d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z"/>
    <path d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z"/>
    <path class="ko" d="M17 17.14 Q17 18.84 18.7 18.84 L29.3 18.84 Q31 18.84 31 17.14 L31 16.86 Q31 15.16 29.3 15.16 L18.7 15.16 Q17 15.16 17 16.86 Z"/>
    <path class="ko" d="M14 24.14 Q14 25.84 15.7 25.84 L32.3 25.84 Q34 25.84 34 24.14 L34 23.86 Q34 22.16 32.3 22.16 L15.7 22.16 Q14 22.16 14 23.86 Z"/>
    <path class="ko" d="M17 31.14 Q17 32.84 18.7 32.84 L29.3 32.84 Q31 32.84 31 31.14 L31 30.86 Q31 29.16 29.3 29.16 L18.7 29.16 Q17 29.16 17 30.86 Z"/>
    </g>`,
  line: `
    <g data-part="rim">
    <path class="s ac" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    </g>
    <g data-part="lid">
    <path class="s" d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z"/>
    <path d="M17 17 L31 17 M14 24 L34 24 M17 31 L31 31"/>
    </g>`,
  pen: { 0: [73.4, 7.4] },
  parts: { rim: null, lid: null },
  motion: [
    { verb: "spin", part: "lid", pivot: [24, 24], turns: 0.25, duration: 800, sfx: "clink" },
  ],
};
