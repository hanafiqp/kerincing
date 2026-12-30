// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "set-square", label: "Set square", group: "School & office", story: "Straight corners", color: "#FFBE2E",
  body: "plastic", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M8 5 A3 3 0 0 1 13 3.6 L43.4 38 A3.6 3.6 0 0 1 41 44 H11 A3 3 0 0 1 8 41 Z M15.4 19 V36.6 H31 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 5 A3 3 0 0 1 13 3.6 L43.4 38 A3.6 3.6 0 0 1 41 44 H11 A3 3 0 0 1 8 41 Z M15.4 19 V36.6 H31 Z" fill="#FFBE2E"/>
    <path d="M9 13 L11.4 13 M9 40 L11.4 40" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M8 5 A3 3 0 0 1 13 3.6 L43.4 38 A3.6 3.6 0 0 1 41 44 H11 A3 3 0 0 1 8 41 Z M15.4 19 V36.6 H31 Z"/>
    <path d="M8 5 A3 3 0 0 1 13 3.6 L43.4 38 A3.6 3.6 0 0 1 41 44 H11 A3 3 0 0 1 8 41 Z M15.4 19 V36.6 H31 Z"/>
    <path class="ko" d="M9 13.2 Q9 14.4 10.2 14.4 L10.2 14.4 Q11.4 14.4 11.4 13.2 L11.4 12.8 Q11.4 11.6 10.2 11.6 L10.2 11.6 Q9 11.6 9 12.8 Z"/>
    <path class="ko" d="M9 40.2 Q9 41.4 10.2 41.4 L10.2 41.4 Q11.4 41.4 11.4 40.2 L11.4 39.8 Q11.4 38.6 10.2 38.6 L10.2 38.6 Q9 38.6 9 39.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M8 5 A3 3 0 0 1 13 3.6 L43.4 38 A3.6 3.6 0 0 1 41 44 H11 A3 3 0 0 1 8 41 Z M15.4 19 V36.6 H31 Z"/>
    <path d="M9 13 L11.4 13 M9 40 L11.4 40"/>
    </g>
    </g>`,
  pen: {},
  parts: { all: null, body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [10, 42], amp: 8, cycles: 2, tone: "none", sfx: "chop" },
  ],
};
