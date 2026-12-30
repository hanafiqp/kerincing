// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coffin", label: "Coffin", group: "Holidays", story: "The lid creaks", color: "#C98A3A",
  body: "wood", size: 3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="box">
    <path class="sh" d="M17 3 H31 L39 14 L33 45 H15 L9 14 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M17 3 H31 L39 14 L33 45 H15 L9 14 Z" fill="#C98A3A"/>
    <path d="M24 13 L24 28 M18.6 18 L29.4 18" fill="none" stroke="#996b37" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="box">
    <path class="gap" d="M17 3 H31 L39 14 L33 45 H15 L9 14 Z"/>
    <path d="M17 3 H31 L39 14 L33 45 H15 L9 14 Z"/>
    <path class="ko" d="M23.88 13 Q22.38 13 22.38 14.5 L22.38 26.5 Q22.38 28 23.88 28 L24.12 28 Q25.62 28 25.62 26.5 L25.62 14.5 Q25.62 13 24.12 13 Z"/>
    <path class="ko" d="M18.6 18.12 Q18.6 19.62 20.1 19.62 L27.9 19.62 Q29.4 19.62 29.4 18.12 L29.4 17.88 Q29.4 16.38 27.9 16.38 L20.1 16.38 Q18.6 16.38 18.6 17.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="box">
    <path class="s" d="M17 3 H31 L39 14 L33 45 H15 L9 14 Z"/>
    <path d="M24 13 L24 28 M18.6 18 L29.4 18"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { all: null, box: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "squeak" },
  ],
};
