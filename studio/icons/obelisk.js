// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "obelisk", label: "Obelisk", group: "Buildings", story: "Shadow tells the hour", color: "#D9B26A",
  body: "stone", size: 4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M20 12 L24 3 L28 12 L30.6 36 H17.4 Z" fill="#a5895b" transform="translate(0 1.6)"/>
    <path d="M20 12 L24 3 L28 12 L30.6 36 H17.4 Z" fill="#D9B26A"/>
    <path class="sh" d="M13 37.4 H35 A2 2 0 0 1 37 39.4 V42.4 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42.4 V39.4 A2 2 0 0 1 13 37.4 Z" fill="#a5895b" transform="translate(0 1.6)"/>
    <path d="M13 37.4 H35 A2 2 0 0 1 37 39.4 V42.4 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42.4 V39.4 A2 2 0 0 1 13 37.4 Z" fill="#D9B26A"/>
    <path d="M24 18 L24 30" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M20 12 L24 3 L28 12 L30.6 36 H17.4 Z"/>
    <path d="M20 12 L24 3 L28 12 L30.6 36 H17.4 Z"/>
    <path class="gap" d="M13 37.4 H35 A2 2 0 0 1 37 39.4 V42.4 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42.4 V39.4 A2 2 0 0 1 13 37.4 Z"/>
    <path d="M13 37.4 H35 A2 2 0 0 1 37 39.4 V42.4 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42.4 V39.4 A2 2 0 0 1 13 37.4 Z"/>
    <path class="ko" d="M23.9 18 Q22.6 18 22.6 19.3 L22.6 28.7 Q22.6 30 23.9 30 L24.1 30 Q25.4 30 25.4 28.7 L25.4 19.3 Q25.4 18 24.1 18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M20 12 L24 3 L28 12 L30.6 36 H17.4 Z"/>
    <path class="s" d="M13 37.4 H35 A2 2 0 0 1 37 39.4 V42.4 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42.4 V39.4 A2 2 0 0 1 13 37.4 Z"/>
    <path d="M24 18 L24 30"/>
    </g>
    </g>`,
  pen: { 0: [17, 6.2], 1: "M12.3 40.9 L35.7 40.9" },
  parts: { all: null, body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 4, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
