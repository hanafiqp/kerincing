// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mustache", label: "Mustache", group: "Body", story: "Twitches", color: "#7A4A2C",
  body: "cloth", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="hair">
    <path class="sh" d="M24 17.6 C28 12 37 13.4 39 20 C40 23.4 42.6 24.4 45.4 23.4 C44.4 31 37 35.4 30.6 33.6 C27.4 32.6 25.4 30.6 24 28 C22.6 30.6 20.6 32.6 17.4 33.6 C11 35.4 3.6 31 2.6 23.4 C5.4 24.4 8 23.4 9 20 C11 13.4 20 12 24 17.6 Z" fill="#5e3c2d" transform="translate(0 1.6)"/>
    <path d="M24 17.6 C28 12 37 13.4 39 20 C40 23.4 42.6 24.4 45.4 23.4 C44.4 31 37 35.4 30.6 33.6 C27.4 32.6 25.4 30.6 24 28 C22.6 30.6 20.6 32.6 17.4 33.6 C11 35.4 3.6 31 2.6 23.4 C5.4 24.4 8 23.4 9 20 C11 13.4 20 12 24 17.6 Z" fill="#7A4A2C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="hair">
    <path class="gap" d="M24 17.6 C28 12 37 13.4 39 20 C40 23.4 42.6 24.4 45.4 23.4 C44.4 31 37 35.4 30.6 33.6 C27.4 32.6 25.4 30.6 24 28 C22.6 30.6 20.6 32.6 17.4 33.6 C11 35.4 3.6 31 2.6 23.4 C5.4 24.4 8 23.4 9 20 C11 13.4 20 12 24 17.6 Z"/>
    <path d="M24 17.6 C28 12 37 13.4 39 20 C40 23.4 42.6 24.4 45.4 23.4 C44.4 31 37 35.4 30.6 33.6 C27.4 32.6 25.4 30.6 24 28 C22.6 30.6 20.6 32.6 17.4 33.6 C11 35.4 3.6 31 2.6 23.4 C5.4 24.4 8 23.4 9 20 C11 13.4 20 12 24 17.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="hair">
    <path class="s" d="M24 17.6 C28 12 37 13.4 39 20 C40 23.4 42.6 24.4 45.4 23.4 C44.4 31 37 35.4 30.6 33.6 C27.4 32.6 25.4 30.6 24 28 C22.6 30.6 20.6 32.6 17.4 33.6 C11 35.4 3.6 31 2.6 23.4 C5.4 24.4 8 23.4 9 20 C11 13.4 20 12 24 17.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [12.8, 7.4] },
  parts: { all: null, hair: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
