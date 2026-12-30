// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "easter-egg", label: "Easter egg", group: "Holidays", story: "Rolls down the hill", color: "#FF5C93",
  body: "ceramic", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="egg">
    <path class="sh" d="M24 3 C33 3 40 16 40 27 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 27 C8 16 15 3 24 3 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M24 3 C33 3 40 16 40 27 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 27 C8 16 15 3 24 3 Z" fill="#FF5C93"/>
    <path d="M8.4 24 L14 19 L19 24 L24 19 L29 24 L34 19 L39.6 24 V30.6 L34 26 L29 31 L24 26 L19 31 L14 26 L8.4 30.6 Z" fill="#ffdbe7"/>
    <circle cx="24" cy="11.4" r="2.2" fill="#c14979"/>
    <circle cx="18" cy="37.4" r="2.2" fill="#c14979"/>
    <circle cx="30" cy="37.4" r="2.2" fill="#c14979"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="egg">
    <path class="gap" d="M24 3 C33 3 40 16 40 27 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 27 C8 16 15 3 24 3 Z"/>
    <path d="M24 3 C33 3 40 16 40 27 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 27 C8 16 15 3 24 3 Z"/>
    <path class="ko" d="M8.4 24 L14 19 L19 24 L24 19 L29 24 L34 19 L39.6 24 V30.6 L34 26 L29 31 L24 26 L19 31 L14 26 L8.4 30.6 Z"/>
    <circle class="ko" cx="24" cy="11.4" r="2.2"/>
    <circle class="ko" cx="18" cy="37.4" r="2.2"/>
    <circle class="ko" cx="30" cy="37.4" r="2.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="egg">
    <path class="s" d="M24 3 C33 3 40 16 40 27 C40 38 33 44.6 24 44.6 C15 44.6 8 38 8 27 C8 16 15 3 24 3 Z"/>
    <path class="s lt" d="M8.4 24 L14 19 L19 24 L24 19 L29 24 L34 19 L39.6 24 V30.6 L34 26 L29 31 L24 26 L19 31 L14 26 L8.4 30.6 Z"/>
    <circle class="dot" cx="24" cy="11.4" r="1.87"/>
    <circle class="dot" cx="18" cy="37.4" r="1.87"/>
    <circle class="dot" cx="30" cy="37.4" r="1.87"/>
    </g>
    </g>`,
  pen: { 0: [9.2, 7.4] },
  parts: { all: null, egg: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 14, cycles: 2, tone: "none", sfx: "chop" },
  ],
};
