// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "filing-cabinet", label: "Filing cabinet", group: "Home things", story: "Third drawer down", color: "#7C8DB5", accent: "#FF8A3D",
  body: "metal", size: 2.4,
  glass: { front: ["cabinet"], back: [], top: ["drawer", "low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cabinet">
    <path class="sh" d="M12 3.4 H36 A4 4 0 0 1 40 7.4 V40.4 A4 4 0 0 1 36 44.4 H12 A4 4 0 0 1 8 40.4 V7.4 A4 4 0 0 1 12 3.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 3.4 H36 A4 4 0 0 1 40 7.4 V40.4 A4 4 0 0 1 36 44.4 H12 A4 4 0 0 1 8 40.4 V7.4 A4 4 0 0 1 12 3.4 Z" fill="#7C8DB5"/>
    <path d="M9 17 L39 17 M20 10.4 L28 10.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="drawer">
    <path class="sh" d="M7.6 19 H40.4 A2.6 2.6 0 0 1 43 21.6 V27.4 A2.6 2.6 0 0 1 40.4 30 H7.6 A2.6 2.6 0 0 1 5 27.4 V21.6 A2.6 2.6 0 0 1 7.6 19 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7.6 19 H40.4 A2.6 2.6 0 0 1 43 21.6 V27.4 A2.6 2.6 0 0 1 40.4 30 H7.6 A2.6 2.6 0 0 1 5 27.4 V21.6 A2.6 2.6 0 0 1 7.6 19 Z" fill="#FF8A3D"/>
    <path d="M20 24.6 L28 24.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="low">
    <path d="M20 37 L28 37" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cabinet">
    <path class="gap" d="M12 3.4 H36 A4 4 0 0 1 40 7.4 V40.4 A4 4 0 0 1 36 44.4 H12 A4 4 0 0 1 8 40.4 V7.4 A4 4 0 0 1 12 3.4 Z"/>
    <path d="M12 3.4 H36 A4 4 0 0 1 40 7.4 V40.4 A4 4 0 0 1 36 44.4 H12 A4 4 0 0 1 8 40.4 V7.4 A4 4 0 0 1 12 3.4 Z"/>
    <path class="ko" d="M9 17.12 Q9 18.62 10.5 18.62 L37.5 18.62 Q39 18.62 39 17.12 L39 16.88 Q39 15.38 37.5 15.38 L10.5 15.38 Q9 15.38 9 16.88 Z"/>
    <path class="ko" d="M20 10.52 Q20 12.02 21.5 12.02 L26.5 12.02 Q28 12.02 28 10.52 L28 10.28 Q28 8.78 26.5 8.78 L21.5 8.78 Q20 8.78 20 10.28 Z"/>
    </g>
    <g data-part="drawer">
    <path class="gap" d="M7.6 19 H40.4 A2.6 2.6 0 0 1 43 21.6 V27.4 A2.6 2.6 0 0 1 40.4 30 H7.6 A2.6 2.6 0 0 1 5 27.4 V21.6 A2.6 2.6 0 0 1 7.6 19 Z"/>
    <path d="M7.6 19 H40.4 A2.6 2.6 0 0 1 43 21.6 V27.4 A2.6 2.6 0 0 1 40.4 30 H7.6 A2.6 2.6 0 0 1 5 27.4 V21.6 A2.6 2.6 0 0 1 7.6 19 Z"/>
    <path class="ko" d="M20 24.72 Q20 26.22 21.5 26.22 L26.5 26.22 Q28 26.22 28 24.72 L28 24.48 Q28 22.98 26.5 22.98 L21.5 22.98 Q20 22.98 20 24.48 Z"/>
    </g>
    <g data-part="low">
    <path class="ko" d="M20 37.12 Q20 38.62 21.5 38.62 L26.5 38.62 Q28 38.62 28 37.12 L28 36.88 Q28 35.38 26.5 35.38 L21.5 35.38 Q20 35.38 20 36.88 Z"/>
    </g>`,
  line: `
    <g data-part="cabinet">
    <path class="s" d="M12 3.4 H36 A4 4 0 0 1 40 7.4 V40.4 A4 4 0 0 1 36 44.4 H12 A4 4 0 0 1 8 40.4 V7.4 A4 4 0 0 1 12 3.4 Z"/>
    <path d="M9 17 L39 17 M20 10.4 L28 10.4"/>
    </g>
    <g data-part="drawer">
    <path class="s ac" d="M7.6 19 H40.4 A2.6 2.6 0 0 1 43 21.6 V27.4 A2.6 2.6 0 0 1 40.4 30 H7.6 A2.6 2.6 0 0 1 5 27.4 V21.6 A2.6 2.6 0 0 1 7.6 19 Z"/>
    <path d="M20 24.6 L28 24.6"/>
    </g>
    <g data-part="low">
    <path d="M20 37 L28 37"/>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { cabinet: null, drawer: null, low: null },
  motion: [
    { verb: "slide", part: "drawer", by: [0, 2.4], hold: 140, sfx: "latch" },
  ],
};
