// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "domino", label: "Domino", group: "Dice & chess", story: "Tips and falls", color: "#4B5BD6",
  body: "stone", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tile">
    <path class="sh" d="M16.4 3.4 H31.6 A5.4 5.4 0 0 1 37 8.8 V39.2 A5.4 5.4 0 0 1 31.6 44.6 H16.4 A5.4 5.4 0 0 1 11 39.2 V8.8 A5.4 5.4 0 0 1 16.4 3.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M16.4 3.4 H31.6 A5.4 5.4 0 0 1 37 8.8 V39.2 A5.4 5.4 0 0 1 31.6 44.6 H16.4 A5.4 5.4 0 0 1 11 39.2 V8.8 A5.4 5.4 0 0 1 16.4 3.4 Z" fill="#4B5BD6"/>
    <path d="M15 24 L33 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="18" cy="10.4" r="2.6" fill="#fff"/>
    <circle cx="30" cy="17.6" r="2.6" fill="#fff"/>
    <circle cx="24" cy="14" r="2.6" fill="#fff"/>
    <circle cx="18" cy="30.6" r="2.6" fill="#fff"/>
    <circle cx="30" cy="37.6" r="2.6" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tile">
    <path class="gap" d="M16.4 3.4 H31.6 A5.4 5.4 0 0 1 37 8.8 V39.2 A5.4 5.4 0 0 1 31.6 44.6 H16.4 A5.4 5.4 0 0 1 11 39.2 V8.8 A5.4 5.4 0 0 1 16.4 3.4 Z"/>
    <path d="M16.4 3.4 H31.6 A5.4 5.4 0 0 1 37 8.8 V39.2 A5.4 5.4 0 0 1 31.6 44.6 H16.4 A5.4 5.4 0 0 1 11 39.2 V8.8 A5.4 5.4 0 0 1 16.4 3.4 Z"/>
    <path class="ko" d="M15 24.1 Q15 25.4 16.3 25.4 L31.7 25.4 Q33 25.4 33 24.1 L33 23.9 Q33 22.6 31.7 22.6 L16.3 22.6 Q15 22.6 15 23.9 Z"/>
    <circle class="ko" cx="18" cy="10.4" r="2.6"/>
    <circle class="ko" cx="30" cy="17.6" r="2.6"/>
    <circle class="ko" cx="24" cy="14" r="2.6"/>
    <circle class="ko" cx="18" cy="30.6" r="2.6"/>
    <circle class="ko" cx="30" cy="37.6" r="2.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tile">
    <path class="s" d="M16.4 3.4 H31.6 A5.4 5.4 0 0 1 37 8.8 V39.2 A5.4 5.4 0 0 1 31.6 44.6 H16.4 A5.4 5.4 0 0 1 11 39.2 V8.8 A5.4 5.4 0 0 1 16.4 3.4 Z"/>
    <path d="M15 24 L33 24"/>
    <circle class="dot" cx="18" cy="10.4" r="2.21"/>
    <circle class="dot" cx="30" cy="17.6" r="2.21"/>
    <circle class="dot" cx="24" cy="14" r="2.21"/>
    <circle class="dot" cx="18" cy="30.6" r="2.21"/>
    <circle class="dot" cx="30" cy="37.6" r="2.21"/>
    </g>
    </g>`,
  pen: { 0: [25.4, 7.4] },
  parts: { all: null, tile: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [34, 44], amp: 13, cycles: 1, tone: "none", sfx: "chop" },
  ],
};
