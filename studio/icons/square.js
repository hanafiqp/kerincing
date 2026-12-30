// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "square", label: "Square", group: "Basics", story: "Tips onto a corner", color: "#FF8F4A",
  body: "wood", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z"/>
    <path d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M13 6 H35 A7 7 0 0 1 42 13 V35 A7 7 0 0 1 35 42 H13 A7 7 0 0 1 6 35 V13 A7 7 0 0 1 13 6 Z"/>
    </g>`,
  pen: { 0: [34.4, 7.4] },
  parts: { sign: null },
  motion: [
    { verb: "ring", part: "sign", pivot: [24, 24], amp: 14, cycles: 1, tone: "none", sfx: "corners" },
  ],
};
