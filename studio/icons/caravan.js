// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "caravan", label: "Caravan", group: "Vehicles", story: "Rocks behind the car", color: "#FF5C93", accent: "#7A88B8",
  body: "metal", size: 3,
  glass: { front: ["body"], back: ["hitch", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hitch">
    <path class="sh" d="M38 35 A2 2 0 0 1 38 31 L45 31 A2 2 0 0 1 45 35 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M38 35 A2 2 0 0 1 38 31 L45 31 A2 2 0 0 1 45 35 Z" fill="#7A88B8"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M4 17 C4 10 9 7 16 7 H33 C38 7 41 10 41 15 V31 A3 3 0 0 1 38 34 H7 A3 3 0 0 1 4 31 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M4 17 C4 10 9 7 16 7 H33 C38 7 41 10 41 15 V31 A3 3 0 0 1 38 34 H7 A3 3 0 0 1 4 31 Z" fill="#FF5C93"/>
    <path d="M10.8 13 H18.2 A1.8 1.8 0 0 1 20 14.8 V19.2 A1.8 1.8 0 0 1 18.2 21 H10.8 A1.8 1.8 0 0 1 9 19.2 V14.8 A1.8 1.8 0 0 1 10.8 13 Z" fill="#ffdbe7"/>
    <path d="M27 13 H35 V33 H27 Z" fill="#ffdbe7"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M12.2 37.4 A5.8 5.8 0 1 0 23.8 37.4 A5.8 5.8 0 1 0 12.2 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M12.2 37.4 A5.8 5.8 0 1 0 23.8 37.4 A5.8 5.8 0 1 0 12.2 37.4 Z" fill="#7A88B8"/>
    <circle cx="18" cy="37.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hitch">
    <path class="gap" d="M38 35 A2 2 0 0 1 38 31 L45 31 A2 2 0 0 1 45 35 Z"/>
    <path d="M38 35 A2 2 0 0 1 38 31 L45 31 A2 2 0 0 1 45 35 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M4 17 C4 10 9 7 16 7 H33 C38 7 41 10 41 15 V31 A3 3 0 0 1 38 34 H7 A3 3 0 0 1 4 31 Z"/>
    <path d="M4 17 C4 10 9 7 16 7 H33 C38 7 41 10 41 15 V31 A3 3 0 0 1 38 34 H7 A3 3 0 0 1 4 31 Z"/>
    <path class="ko" d="M10.8 13 H18.2 A1.8 1.8 0 0 1 20 14.8 V19.2 A1.8 1.8 0 0 1 18.2 21 H10.8 A1.8 1.8 0 0 1 9 19.2 V14.8 A1.8 1.8 0 0 1 10.8 13 Z"/>
    <path class="ko" d="M27 13 H35 V33 H27 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M12.2 37.4 A5.8 5.8 0 1 0 23.8 37.4 A5.8 5.8 0 1 0 12.2 37.4 Z"/>
    <path d="M12.2 37.4 A5.8 5.8 0 1 0 23.8 37.4 A5.8 5.8 0 1 0 12.2 37.4 Z"/>
    <circle class="ko" cx="18" cy="37.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="hitch">
    <path class="s ac" d="M38 35 A2 2 0 0 1 38 31 L45 31 A2 2 0 0 1 45 35 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M4 17 C4 10 9 7 16 7 H33 C38 7 41 10 41 15 V31 A3 3 0 0 1 38 34 H7 A3 3 0 0 1 4 31 Z"/>
    <path class="s lt" d="M10.8 13 H18.2 A1.8 1.8 0 0 1 20 14.8 V19.2 A1.8 1.8 0 0 1 18.2 21 H10.8 A1.8 1.8 0 0 1 9 19.2 V14.8 A1.8 1.8 0 0 1 10.8 13 Z"/>
    <path class="s lt" d="M27 13 H35 V33 H27 Z"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M12.2 37.4 A5.8 5.8 0 1 0 23.8 37.4 A5.8 5.8 0 1 0 12.2 37.4 Z"/>
    <circle class="dot" cx="18" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: "M37.5 33 L45.5 33", 1: [44.6, 7.4] },
  parts: { hitch: null, body: null, wheels: null },
  motion: [
    { verb: "ring", part: "body", pivot: [18, 40], amp: 4, cycles: 2, tone: "none", sfx: "rattle" },
    { verb: "slide", part: "hitch", by: [1, 0], hold: 50, sfx: "none" },
  ],
};
