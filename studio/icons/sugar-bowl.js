// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sugar-bowl", label: "Sugar bowl", group: "Kitchen things", story: "One lump or two?", color: "#FF5C93", accent: "#16B8C4",
  body: "ceramic", size: 0.4,
  glass: { front: ["bowl"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lid">
    <path class="sh" d="M10 17 A14 9 0 0 1 38 17 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 17 A14 9 0 0 1 38 17 Z" fill="#16B8C4"/>
    <path class="sh" d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z" fill="#16B8C4"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M7 19 H41 C42 31 37 37 32 39.4 V44 H16 V39.4 C11 37 6 31 7 19 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M7 19 H41 C42 31 37 37 32 39.4 V44 H16 V39.4 C11 37 6 31 7 19 Z" fill="#FF5C93"/>
    <path d="M16.6 25 H21 A1.6 1.6 0 0 1 22.6 26.6 V31 A1.6 1.6 0 0 1 21 32.6 H16.6 A1.6 1.6 0 0 1 15 31 V26.6 A1.6 1.6 0 0 1 16.6 25 Z" fill="#fff"/>
    <path d="M27 25 H31.4 A1.6 1.6 0 0 1 33 26.6 V31 A1.6 1.6 0 0 1 31.4 32.6 H27 A1.6 1.6 0 0 1 25.4 31 V26.6 A1.6 1.6 0 0 1 27 25 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lid">
    <path class="gap" d="M10 17 A14 9 0 0 1 38 17 Z"/>
    <path d="M10 17 A14 9 0 0 1 38 17 Z"/>
    <path class="gap" d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z"/>
    <path d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M7 19 H41 C42 31 37 37 32 39.4 V44 H16 V39.4 C11 37 6 31 7 19 Z"/>
    <path d="M7 19 H41 C42 31 37 37 32 39.4 V44 H16 V39.4 C11 37 6 31 7 19 Z"/>
    <path class="ko" d="M16.6 25 H21 A1.6 1.6 0 0 1 22.6 26.6 V31 A1.6 1.6 0 0 1 21 32.6 H16.6 A1.6 1.6 0 0 1 15 31 V26.6 A1.6 1.6 0 0 1 16.6 25 Z"/>
    <path class="ko" d="M27 25 H31.4 A1.6 1.6 0 0 1 33 26.6 V31 A1.6 1.6 0 0 1 31.4 32.6 H27 A1.6 1.6 0 0 1 25.4 31 V26.6 A1.6 1.6 0 0 1 27 25 Z"/>
    </g>`,
  line: `
    <g data-part="lid">
    <path class="s ac" d="M10 17 A14 9 0 0 1 38 17 Z"/>
    <path class="s ac" d="M20.6 6 A3.4 3.4 0 1 0 27.4 6 A3.4 3.4 0 1 0 20.6 6 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s" d="M7 19 H41 C42 31 37 37 32 39.4 V44 H16 V39.4 C11 37 6 31 7 19 Z"/>
    <path class="s lt" d="M16.6 25 H21 A1.6 1.6 0 0 1 22.6 26.6 V31 A1.6 1.6 0 0 1 21 32.6 H16.6 A1.6 1.6 0 0 1 15 31 V26.6 A1.6 1.6 0 0 1 16.6 25 Z"/>
    <path class="s lt" d="M27 25 H31.4 A1.6 1.6 0 0 1 33 26.6 V31 A1.6 1.6 0 0 1 31.4 32.6 H27 A1.6 1.6 0 0 1 25.4 31 V26.6 A1.6 1.6 0 0 1 27 25 Z"/>
    </g>`,
  pen: { 0: "M10.96 13.99 L17.42 13.25 Q23.88 12.5 30.34 13.22 L37.03 13.96", 2: [35.6, 7.3] },
  parts: { lid: null, bowl: null },
  motion: [
    { verb: "slide", part: "lid", by: [0, -3.6], hold: 120, sfx: "clink" },
  ],
};
