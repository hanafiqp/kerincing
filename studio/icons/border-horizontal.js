// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "border-horizontal", label: "Border horizontal", group: "Borders & spacing", story: "The horizontal line is drawn", color: "#FF6B5E", accent: "#B4C0DC",
  body: "ui", size: 0.6,
  glass: { front: ["line"], back: ["dots"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dots">
    <path class="sh" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z" fill="#B4C0DC"/>
    <path class="sh" d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z" fill="#B4C0DC"/>
    </g>
    <g data-part="line">
    <path class="sh" d="M6.6 21 H41.4 A2.6 2.6 0 0 1 44 23.6 V24.4 A2.6 2.6 0 0 1 41.4 27 H6.6 A2.6 2.6 0 0 1 4 24.4 V23.6 A2.6 2.6 0 0 1 6.6 21 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M6.6 21 H41.4 A2.6 2.6 0 0 1 44 23.6 V24.4 A2.6 2.6 0 0 1 41.4 27 H6.6 A2.6 2.6 0 0 1 4 24.4 V23.6 A2.6 2.6 0 0 1 6.6 21 Z" fill="#FF6B5E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dots">
    <path class="gap" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path class="gap" d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z"/>
    <path d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z"/>
    <path class="gap" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path class="gap" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path class="gap" d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z"/>
    <path d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z"/>
    <path class="gap" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    <path d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    </g>
    <g data-part="line">
    <path class="gap" d="M6.6 21 H41.4 A2.6 2.6 0 0 1 44 23.6 V24.4 A2.6 2.6 0 0 1 41.4 27 H6.6 A2.6 2.6 0 0 1 4 24.4 V23.6 A2.6 2.6 0 0 1 6.6 21 Z"/>
    <path d="M6.6 21 H41.4 A2.6 2.6 0 0 1 44 23.6 V24.4 A2.6 2.6 0 0 1 41.4 27 H6.6 A2.6 2.6 0 0 1 4 24.4 V23.6 A2.6 2.6 0 0 1 6.6 21 Z"/>
    </g>`,
  line: `
    <g data-part="dots">
    <path class="s ac" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path class="s ac" d="M20.77 7 A3.23 3.23 0 1 0 27.23 7 A3.23 3.23 0 1 0 20.77 7 Z"/>
    <path class="s ac" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path class="s ac" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path class="s ac" d="M20.77 41 A3.23 3.23 0 1 0 27.23 41 A3.23 3.23 0 1 0 20.77 41 Z"/>
    <path class="s ac" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    </g>
    <g data-part="line">
    <path class="s" d="M6.6 21 H41.4 A2.6 2.6 0 0 1 44 23.6 V24.4 A2.6 2.6 0 0 1 41.4 27 H6.6 A2.6 2.6 0 0 1 4 24.4 V23.6 A2.6 2.6 0 0 1 6.6 21 Z"/>
    </g>`,
  pen: { 0: "M6.5 7 L7.5 7", 1: "M23.5 7 L24.5 7", 2: "M40.5 7 L41.5 7", 3: "M6.5 41 L7.5 41", 4: "M23.5 41 L24.5 41", 5: "M40.5 41 L41.5 41", 6: "M42.7 24 L5.3 24" },
  parts: { dots: null, line: null },
  motion: [
    { verb: "slide", part: "line", by: [2, 0], hold: 90, sfx: "swipe" },
  ],
};
