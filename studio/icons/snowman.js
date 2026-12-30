// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "snowman", label: "Snowman", group: "Weather", story: "Tips over a little", color: "#7FC4F2", accent: "#FF5263",
  body: "stone", size: 1.6,
  glass: { front: ["body", "head"], back: ["hat"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M12.4 33 A11.6 11.6 0 1 0 35.6 33 A11.6 11.6 0 1 0 12.4 33 Z" fill="#6296c0" transform="translate(0 1.6)"/>
    <path d="M12.4 33 A11.6 11.6 0 1 0 35.6 33 A11.6 11.6 0 1 0 12.4 33 Z" fill="#7FC4F2"/>
    <circle cx="24" cy="30" r="1.8" fill="#1F3B63"/>
    <circle cx="24" cy="36" r="1.8" fill="#1F3B63"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M16 15.4 A8 8 0 1 0 32 15.4 A8 8 0 1 0 16 15.4 Z" fill="#6296c0" transform="translate(0 1.6)"/>
    <path d="M16 15.4 A8 8 0 1 0 32 15.4 A8 8 0 1 0 16 15.4 Z" fill="#7FC4F2"/>
    <circle cx="21" cy="14.4" r="1.5" fill="#1F3B63"/>
    <circle cx="27" cy="14.4" r="1.5" fill="#1F3B63"/>
    </g>
    <g data-part="hat">
    <path class="sh" d="M14.8 5.4 H33.2 A1.8 1.8 0 0 1 35 7.2 V7.8 A1.8 1.8 0 0 1 33.2 9.6 H14.8 A1.8 1.8 0 0 1 13 7.8 V7.2 A1.8 1.8 0 0 1 14.8 5.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M14.8 5.4 H33.2 A1.8 1.8 0 0 1 35 7.2 V7.8 A1.8 1.8 0 0 1 33.2 9.6 H14.8 A1.8 1.8 0 0 1 13 7.8 V7.2 A1.8 1.8 0 0 1 14.8 5.4 Z" fill="#FF5263"/>
    <path class="sh" d="M18.8 .6 H29.2 A1.8 1.8 0 0 1 31 2.4 V5.8 A1.8 1.8 0 0 1 29.2 7.6 H18.8 A1.8 1.8 0 0 1 17 5.8 V2.4 A1.8 1.8 0 0 1 18.8 .6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18.8 .6 H29.2 A1.8 1.8 0 0 1 31 2.4 V5.8 A1.8 1.8 0 0 1 29.2 7.6 H18.8 A1.8 1.8 0 0 1 17 5.8 V2.4 A1.8 1.8 0 0 1 18.8 .6 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M12.4 33 A11.6 11.6 0 1 0 35.6 33 A11.6 11.6 0 1 0 12.4 33 Z"/>
    <path d="M12.4 33 A11.6 11.6 0 1 0 35.6 33 A11.6 11.6 0 1 0 12.4 33 Z"/>
    <circle class="ko" cx="24" cy="30" r="1.8"/>
    <circle class="ko" cx="24" cy="36" r="1.8"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M16 15.4 A8 8 0 1 0 32 15.4 A8 8 0 1 0 16 15.4 Z"/>
    <path d="M16 15.4 A8 8 0 1 0 32 15.4 A8 8 0 1 0 16 15.4 Z"/>
    <circle class="ko" cx="21" cy="14.4" r="1.5"/>
    <circle class="ko" cx="27" cy="14.4" r="1.5"/>
    </g>
    <g data-part="hat">
    <path class="gap" d="M14.8 5.4 H33.2 A1.8 1.8 0 0 1 35 7.2 V7.8 A1.8 1.8 0 0 1 33.2 9.6 H14.8 A1.8 1.8 0 0 1 13 7.8 V7.2 A1.8 1.8 0 0 1 14.8 5.4 Z"/>
    <path d="M14.8 5.4 H33.2 A1.8 1.8 0 0 1 35 7.2 V7.8 A1.8 1.8 0 0 1 33.2 9.6 H14.8 A1.8 1.8 0 0 1 13 7.8 V7.2 A1.8 1.8 0 0 1 14.8 5.4 Z"/>
    <path class="gap" d="M18.8 .6 H29.2 A1.8 1.8 0 0 1 31 2.4 V5.8 A1.8 1.8 0 0 1 29.2 7.6 H18.8 A1.8 1.8 0 0 1 17 5.8 V2.4 A1.8 1.8 0 0 1 18.8 .6 Z"/>
    <path d="M18.8 .6 H29.2 A1.8 1.8 0 0 1 31 2.4 V5.8 A1.8 1.8 0 0 1 29.2 7.6 H18.8 A1.8 1.8 0 0 1 17 5.8 V2.4 A1.8 1.8 0 0 1 18.8 .6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M12.4 33 A11.6 11.6 0 1 0 35.6 33 A11.6 11.6 0 1 0 12.4 33 Z"/>
    <circle class="dot" cx="24" cy="30" r="1.53"/>
    <circle class="dot" cx="24" cy="36" r="1.53"/>
    </g>
    <g data-part="head">
    <path class="s" d="M16 15.4 A8 8 0 1 0 32 15.4 A8 8 0 1 0 16 15.4 Z"/>
    <circle class="dot" cx="21" cy="14.4" r="1.3"/>
    <circle class="dot" cx="27" cy="14.4" r="1.3"/>
    </g>
    <g data-part="hat">
    <path class="s ac" d="M14.8 5.4 H33.2 A1.8 1.8 0 0 1 35 7.2 V7.8 A1.8 1.8 0 0 1 33.2 9.6 H14.8 A1.8 1.8 0 0 1 13 7.8 V7.2 A1.8 1.8 0 0 1 14.8 5.4 Z"/>
    <path class="s ac" d="M18.8 .6 H29.2 A1.8 1.8 0 0 1 31 2.4 V5.8 A1.8 1.8 0 0 1 29.2 7.6 H18.8 A1.8 1.8 0 0 1 17 5.8 V2.4 A1.8 1.8 0 0 1 18.8 .6 Z"/>
    </g>
    </g>`,
  pen: { 0: [37.4, 5.6], 3: [23, 5.6], 6: "M14.3 7.5 L33.7 7.5" },
  parts: { all: null, body: "all", head: "all", hat: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 6, cycles: 2, tone: "none", sfx: "ice" },
    { verb: "slide", part: "hat", by: [0, -2.4], hold: 50, sfx: "none", delay: 200 },
  ],
};
