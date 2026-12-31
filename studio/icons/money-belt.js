// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "money-belt", label: "Money belt", group: "Trips", story: "Hidden under the shirt", color: "#FF8A3D", accent: "#7C8DB5",
  body: "cloth", size: 0.3,
  glass: { front: ["pouch"], back: ["belt"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="belt">
    <path class="sh" d="M3 17 H45 V25 H3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3 17 H45 V25 H3 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="pouch">
    <path class="sh" d="M14 11 H34 A5 5 0 0 1 39 16 V33 A5 5 0 0 1 34 38 H14 A5 5 0 0 1 9 33 V16 A5 5 0 0 1 14 11 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14 11 H34 A5 5 0 0 1 39 16 V33 A5 5 0 0 1 34 38 H14 A5 5 0 0 1 9 33 V16 A5 5 0 0 1 14 11 Z" fill="#FF8A3D"/>
    <path d="M17 25 H31 A2 2 0 0 1 33 27 V30.4 A2 2 0 0 1 31 32.4 H17 A2 2 0 0 1 15 30.4 V27 A2 2 0 0 1 17 25 Z" fill="#ffe5d4"/>
    <path d="M14 19 L34 19" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="belt">
    <path class="gap" d="M3 17 H45 V25 H3 Z"/>
    <path d="M3 17 H45 V25 H3 Z"/>
    </g>
    <g data-part="pouch">
    <path class="gap" d="M14 11 H34 A5 5 0 0 1 39 16 V33 A5 5 0 0 1 34 38 H14 A5 5 0 0 1 9 33 V16 A5 5 0 0 1 14 11 Z"/>
    <path d="M14 11 H34 A5 5 0 0 1 39 16 V33 A5 5 0 0 1 34 38 H14 A5 5 0 0 1 9 33 V16 A5 5 0 0 1 14 11 Z"/>
    <path class="ko" d="M17 25 H31 A2 2 0 0 1 33 27 V30.4 A2 2 0 0 1 31 32.4 H17 A2 2 0 0 1 15 30.4 V27 A2 2 0 0 1 17 25 Z"/>
    <path class="ko" d="M14 19.12 Q14 20.62 15.5 20.62 L32.5 20.62 Q34 20.62 34 19.12 L34 18.88 Q34 17.38 32.5 17.38 L15.5 17.38 Q14 17.38 14 18.88 Z"/>
    </g>`,
  line: `
    <g data-part="belt">
    <path class="s ac" d="M3 17 H45 V25 H3 Z"/>
    </g>
    <g data-part="pouch">
    <path class="s" d="M14 11 H34 A5 5 0 0 1 39 16 V33 A5 5 0 0 1 34 38 H14 A5 5 0 0 1 9 33 V16 A5 5 0 0 1 14 11 Z"/>
    <path class="s lt" d="M17 25 H31 A2 2 0 0 1 33 27 V30.4 A2 2 0 0 1 31 32.4 H17 A2 2 0 0 1 15 30.4 V27 A2 2 0 0 1 17 25 Z"/>
    <path d="M14 19 L34 19"/>
    </g>`,
  pen: { 1: [11, 7.3] },
  parts: { belt: null, pouch: null },
  motion: [
    { verb: "press", part: "pouch", depth: 2.4, sfx: "clasp" },
  ],
};
