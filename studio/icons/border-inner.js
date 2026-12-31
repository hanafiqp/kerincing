// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "border-inner", label: "Border inner", group: "Borders & spacing", story: "Only the cross is drawn", color: "#8B6CFF", accent: "#B4C0DC",
  body: "ui", size: 0.6,
  glass: { front: ["line"], back: ["dots"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dots">
    <path class="sh" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z" fill="#B4C0DC"/>
    <path class="sh" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z" fill="#B4C0DC"/>
    <path class="sh" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z" fill="#B4C0DC"/>
    </g>
    <g data-part="line">
    <path class="sh" d="M23.4 4 H24.6 A2.4 2.4 0 0 1 27 6.4 V21 H41.6 A2.4 2.4 0 0 1 44 23.4 V24.6 A2.4 2.4 0 0 1 41.6 27 H27 V41.6 A2.4 2.4 0 0 1 24.6 44 H23.4 A2.4 2.4 0 0 1 21 41.6 V27 H6.4 A2.4 2.4 0 0 1 4 24.6 V23.4 A2.4 2.4 0 0 1 6.4 21 H21 V6.4 A2.4 2.4 0 0 1 23.4 4 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M23.4 4 H24.6 A2.4 2.4 0 0 1 27 6.4 V21 H41.6 A2.4 2.4 0 0 1 44 23.4 V24.6 A2.4 2.4 0 0 1 41.6 27 H27 V41.6 A2.4 2.4 0 0 1 24.6 44 H23.4 A2.4 2.4 0 0 1 21 41.6 V27 H6.4 A2.4 2.4 0 0 1 4 24.6 V23.4 A2.4 2.4 0 0 1 6.4 21 H21 V6.4 A2.4 2.4 0 0 1 23.4 4 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dots">
    <path class="gap" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path class="gap" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path class="gap" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path class="gap" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    <path d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    </g>
    <g data-part="line">
    <path class="gap" d="M23.4 4 H24.6 A2.4 2.4 0 0 1 27 6.4 V21 H41.6 A2.4 2.4 0 0 1 44 23.4 V24.6 A2.4 2.4 0 0 1 41.6 27 H27 V41.6 A2.4 2.4 0 0 1 24.6 44 H23.4 A2.4 2.4 0 0 1 21 41.6 V27 H6.4 A2.4 2.4 0 0 1 4 24.6 V23.4 A2.4 2.4 0 0 1 6.4 21 H21 V6.4 A2.4 2.4 0 0 1 23.4 4 Z"/>
    <path d="M23.4 4 H24.6 A2.4 2.4 0 0 1 27 6.4 V21 H41.6 A2.4 2.4 0 0 1 44 23.4 V24.6 A2.4 2.4 0 0 1 41.6 27 H27 V41.6 A2.4 2.4 0 0 1 24.6 44 H23.4 A2.4 2.4 0 0 1 21 41.6 V27 H6.4 A2.4 2.4 0 0 1 4 24.6 V23.4 A2.4 2.4 0 0 1 6.4 21 H21 V6.4 A2.4 2.4 0 0 1 23.4 4 Z"/>
    </g>`,
  line: `
    <g data-part="dots">
    <path class="s ac" d="M3.77 7 A3.23 3.23 0 1 0 10.23 7 A3.23 3.23 0 1 0 3.77 7 Z"/>
    <path class="s ac" d="M37.77 7 A3.23 3.23 0 1 0 44.23 7 A3.23 3.23 0 1 0 37.77 7 Z"/>
    <path class="s ac" d="M3.77 41 A3.23 3.23 0 1 0 10.23 41 A3.23 3.23 0 1 0 3.77 41 Z"/>
    <path class="s ac" d="M37.77 41 A3.23 3.23 0 1 0 44.23 41 A3.23 3.23 0 1 0 37.77 41 Z"/>
    </g>
    <g data-part="line">
    <path class="s" d="M23.4 4 H24.6 A2.4 2.4 0 0 1 27 6.4 V21 H41.6 A2.4 2.4 0 0 1 44 23.4 V24.6 A2.4 2.4 0 0 1 41.6 27 H27 V41.6 A2.4 2.4 0 0 1 24.6 44 H23.4 A2.4 2.4 0 0 1 21 41.6 V27 H6.4 A2.4 2.4 0 0 1 4 24.6 V23.4 A2.4 2.4 0 0 1 6.4 21 H21 V6.4 A2.4 2.4 0 0 1 23.4 4 Z"/>
    </g>`,
  pen: { 0: "M6.5 7 L7.5 7", 1: "M40.5 7 L41.5 7", 2: "M6.5 41 L7.5 41", 3: "M40.5 41 L41.5 41", 4: "M24 7 V41 M7 24 H41" },
  parts: { dots: null, line: null },
  motion: [
    { verb: "pop", part: "line", scale: 1.05, sfx: "split" },
  ],
};
