// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-broken", label: "Heart broken", group: "Everyday things", story: "Splits down the middle", color: "#FF5263", accent: "#FF5C93",
  body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M22 13 C18 5 4 6 4 18 C4 29 14 36 21 42.6 L23.4 33 L18 26 L24.6 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M22 13 C18 5 4 6 4 18 C4 29 14 36 21 42.6 L23.4 33 L18 26 L24.6 20 Z" fill="#FF5263"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M27 10.6 C32 4.6 44 7 44 18 C44 29 33 37 25.6 43.4 L28.4 32 L23.6 26.6 L30 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M27 10.6 C32 4.6 44 7 44 18 C44 29 33 37 25.6 43.4 L28.4 32 L23.6 26.6 L30 20 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M22 13 C18 5 4 6 4 18 C4 29 14 36 21 42.6 L23.4 33 L18 26 L24.6 20 Z"/>
    <path d="M22 13 C18 5 4 6 4 18 C4 29 14 36 21 42.6 L23.4 33 L18 26 L24.6 20 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M27 10.6 C32 4.6 44 7 44 18 C44 29 33 37 25.6 43.4 L28.4 32 L23.6 26.6 L30 20 Z"/>
    <path d="M27 10.6 C32 4.6 44 7 44 18 C44 29 33 37 25.6 43.4 L28.4 32 L23.6 26.6 L30 20 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M22 13 C18 5 4 6 4 18 C4 29 14 36 21 42.6 L23.4 33 L18 26 L24.6 20 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M27 10.6 C32 4.6 44 7 44 18 C44 29 33 37 25.6 43.4 L28.4 32 L23.6 26.6 L30 20 Z"/>
    </g>`,
  pen: { 0: [0.2, 6.6], 1: [17, 6.7] },
  parts: { left: null, right: null },
  motion: [
    { verb: "ring", part: "left", pivot: [22, 43], amp: 8, cycles: 1, tone: "none", sfx: "crack" },
    { verb: "ring", part: "right", pivot: [25, 43], amp: -8, cycles: 1, tone: "none", sfx: "none" },
  ],
};
