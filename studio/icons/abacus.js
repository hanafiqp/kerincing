// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "abacus", label: "Abacus", group: "School & office", story: "Beads slide across", color: "#FF8A3D",
  body: "wood", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V38 A5 5 0 0 1 39.4 43 H8.6 A5 5 0 0 1 3.6 38 V10 A5 5 0 0 1 8.6 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V38 A5 5 0 0 1 39.4 43 H8.6 A5 5 0 0 1 3.6 38 V10 A5 5 0 0 1 8.6 5 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="beads">
    <path d="M9 17 L39 17 M9 31 L39 31" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="15" cy="17" r="3.6" fill="#fff"/>
    <circle cx="23" cy="17" r="3.6" fill="#fff"/>
    <circle cx="25" cy="31" r="3.6" fill="#fff"/>
    <circle cx="33" cy="31" r="3.6" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V38 A5 5 0 0 1 39.4 43 H8.6 A5 5 0 0 1 3.6 38 V10 A5 5 0 0 1 8.6 5 Z"/>
    <path d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V38 A5 5 0 0 1 39.4 43 H8.6 A5 5 0 0 1 3.6 38 V10 A5 5 0 0 1 8.6 5 Z"/>
    </g>
    <g data-part="beads">
    <path class="ko" d="M9 17.1 Q9 18.3 10.2 18.3 L37.8 18.3 Q39 18.3 39 17.1 L39 16.9 Q39 15.7 37.8 15.7 L10.2 15.7 Q9 15.7 9 16.9 Z"/>
    <path class="ko" d="M9 31.1 Q9 32.3 10.2 32.3 L37.8 32.3 Q39 32.3 39 31.1 L39 30.9 Q39 29.7 37.8 29.7 L10.2 29.7 Q9 29.7 9 30.9 Z"/>
    <circle class="ko" cx="15" cy="17" r="3.6"/>
    <circle class="ko" cx="23" cy="17" r="3.6"/>
    <circle class="ko" cx="25" cy="31" r="3.6"/>
    <circle class="ko" cx="33" cy="31" r="3.6"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M8.6 5 H39.4 A5 5 0 0 1 44.4 10 V38 A5 5 0 0 1 39.4 43 H8.6 A5 5 0 0 1 3.6 38 V10 A5 5 0 0 1 8.6 5 Z"/>
    </g>
    <g data-part="beads">
    <path d="M9 17 L39 17 M9 31 L39 31"/>
    <circle class="dot" cx="15" cy="17" r="3.06"/>
    <circle class="dot" cx="23" cy="17" r="3.06"/>
    <circle class="dot" cx="25" cy="31" r="3.06"/>
    <circle class="dot" cx="33" cy="31" r="3.06"/>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { frame: null, beads: null },
  motion: [
    { verb: "slide", part: "beads", by: [3, 0], hold: 50, sfx: "rattle" },
  ],
};
