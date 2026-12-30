// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "town-hall", label: "Town hall", group: "Buildings", story: "The clock strikes", color: "#16B8C4", accent: "#FF5263",
  body: "stone", size: 5,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M6.6 24 H41.4 A2.6 2.6 0 0 1 44 26.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V26.6 A2.6 2.6 0 0 1 6.6 24 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6.6 24 H41.4 A2.6 2.6 0 0 1 44 26.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V26.6 A2.6 2.6 0 0 1 6.6 24 Z" fill="#16B8C4"/>
    <path class="sh" d="M18 11 H30 A2 2 0 0 1 32 13 V29 A2 2 0 0 1 30 31 H18 A2 2 0 0 1 16 29 V13 A2 2 0 0 1 18 11 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M18 11 H30 A2 2 0 0 1 32 13 V29 A2 2 0 0 1 30 31 H18 A2 2 0 0 1 16 29 V13 A2 2 0 0 1 18 11 Z" fill="#16B8C4"/>
    <path d="M19 20 A5 5 0 1 0 29 20 A5 5 0 1 0 19 20 Z" fill="#cceff2"/>
    <path d="M20 44 V37 A4 4 0 0 1 28 37 V44 Z" fill="#cceff2"/>
    <circle cx="10" cy="33.4" r="2.4" fill="#26315C"/>
    <circle cx="38" cy="33.4" r="2.4" fill="#26315C"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M22.08 4.15 Q24 2.4 25.92 4.15 L33.67 11.19 Q35 12.4 33.2 12.4 L14.8 12.4 Q13 12.4 14.33 11.19 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22.08 4.15 Q24 2.4 25.92 4.15 L33.67 11.19 Q35 12.4 33.2 12.4 L14.8 12.4 Q13 12.4 14.33 11.19 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M6.6 24 H41.4 A2.6 2.6 0 0 1 44 26.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V26.6 A2.6 2.6 0 0 1 6.6 24 Z"/>
    <path d="M6.6 24 H41.4 A2.6 2.6 0 0 1 44 26.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V26.6 A2.6 2.6 0 0 1 6.6 24 Z"/>
    <path class="gap" d="M18 11 H30 A2 2 0 0 1 32 13 V29 A2 2 0 0 1 30 31 H18 A2 2 0 0 1 16 29 V13 A2 2 0 0 1 18 11 Z"/>
    <path d="M18 11 H30 A2 2 0 0 1 32 13 V29 A2 2 0 0 1 30 31 H18 A2 2 0 0 1 16 29 V13 A2 2 0 0 1 18 11 Z"/>
    <path class="ko" d="M19 20 A5 5 0 1 0 29 20 A5 5 0 1 0 19 20 Z"/>
    <path class="ko" d="M20 44 V37 A4 4 0 0 1 28 37 V44 Z"/>
    <circle class="ko" cx="10" cy="33.4" r="2.4"/>
    <circle class="ko" cx="38" cy="33.4" r="2.4"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M22.08 4.15 Q24 2.4 25.92 4.15 L33.67 11.19 Q35 12.4 33.2 12.4 L14.8 12.4 Q13 12.4 14.33 11.19 Z"/>
    <path d="M22.08 4.15 Q24 2.4 25.92 4.15 L33.67 11.19 Q35 12.4 33.2 12.4 L14.8 12.4 Q13 12.4 14.33 11.19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M6.6 24 H41.4 A2.6 2.6 0 0 1 44 26.6 V41.4 A2.6 2.6 0 0 1 41.4 44 H6.6 A2.6 2.6 0 0 1 4 41.4 V26.6 A2.6 2.6 0 0 1 6.6 24 Z"/>
    <path class="s" d="M18 11 H30 A2 2 0 0 1 32 13 V29 A2 2 0 0 1 30 31 H18 A2 2 0 0 1 16 29 V13 A2 2 0 0 1 18 11 Z"/>
    <path class="s lt" d="M19 20 A5 5 0 1 0 29 20 A5 5 0 1 0 19 20 Z"/>
    <path class="s lt" d="M20 44 V37 A4 4 0 0 1 28 37 V44 Z"/>
    <circle class="dot" cx="10" cy="33.4" r="2.04"/>
    <circle class="dot" cx="38" cy="33.4" r="2.04"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M22.08 4.15 Q24 2.4 25.92 4.15 L33.67 11.19 Q35 12.4 33.2 12.4 L14.8 12.4 Q13 12.4 14.33 11.19 Z"/>
    </g>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { all: null, body: "all", top: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 3, cycles: 2, tone: "none", sfx: "tram-bell" },
  ],
};
