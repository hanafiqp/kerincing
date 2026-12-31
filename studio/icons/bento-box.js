// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bento-box", label: "Bento box", group: "More food", story: "Everything in its corner", color: "#FF5263",
  body: "plastic", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="box">
    <path class="sh" d="M8.6 8 H39.4 A5 5 0 0 1 44.4 13 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V13 A5 5 0 0 1 8.6 8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8.6 8 H39.4 A5 5 0 0 1 44.4 13 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V13 A5 5 0 0 1 8.6 8 Z" fill="#FF5263"/>
    <path d="M10.4 12.4 H23.6 A2.4 2.4 0 0 1 26 14.8 V33 A2.4 2.4 0 0 1 23.6 35.4 H10.4 A2.4 2.4 0 0 1 8 33 V14.8 A2.4 2.4 0 0 1 10.4 12.4 Z" fill="#ffd9dd"/>
    <path d="M31.4 12.4 H37.6 A2.4 2.4 0 0 1 40 14.8 V19.6 A2.4 2.4 0 0 1 37.6 22 H31.4 A2.4 2.4 0 0 1 29 19.6 V14.8 A2.4 2.4 0 0 1 31.4 12.4 Z" fill="#ffd9dd"/>
    <path d="M31.4 25 H37.6 A2.4 2.4 0 0 1 40 27.4 V33 A2.4 2.4 0 0 1 37.6 35.4 H31.4 A2.4 2.4 0 0 1 29 33 V27.4 A2.4 2.4 0 0 1 31.4 25 Z" fill="#ffd9dd"/>
    <circle cx="17" cy="24" r="3.2" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="box">
    <path class="gap" d="M8.6 8 H39.4 A5 5 0 0 1 44.4 13 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V13 A5 5 0 0 1 8.6 8 Z"/>
    <path d="M8.6 8 H39.4 A5 5 0 0 1 44.4 13 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V13 A5 5 0 0 1 8.6 8 Z"/>
    <path class="ko" d="M10.4 12.4 H23.6 A2.4 2.4 0 0 1 26 14.8 V33 A2.4 2.4 0 0 1 23.6 35.4 H10.4 A2.4 2.4 0 0 1 8 33 V14.8 A2.4 2.4 0 0 1 10.4 12.4 Z"/>
    <path class="ko" d="M31.4 12.4 H37.6 A2.4 2.4 0 0 1 40 14.8 V19.6 A2.4 2.4 0 0 1 37.6 22 H31.4 A2.4 2.4 0 0 1 29 19.6 V14.8 A2.4 2.4 0 0 1 31.4 12.4 Z"/>
    <path class="ko" d="M31.4 25 H37.6 A2.4 2.4 0 0 1 40 27.4 V33 A2.4 2.4 0 0 1 37.6 35.4 H31.4 A2.4 2.4 0 0 1 29 33 V27.4 A2.4 2.4 0 0 1 31.4 25 Z"/>
    <circle class="ko" cx="17" cy="24" r="3.2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="box">
    <path class="s" d="M8.6 8 H39.4 A5 5 0 0 1 44.4 13 V35 A5 5 0 0 1 39.4 40 H8.6 A5 5 0 0 1 3.6 35 V13 A5 5 0 0 1 8.6 8 Z"/>
    <path class="s lt" d="M10.4 12.4 H23.6 A2.4 2.4 0 0 1 26 14.8 V33 A2.4 2.4 0 0 1 23.6 35.4 H10.4 A2.4 2.4 0 0 1 8 33 V14.8 A2.4 2.4 0 0 1 10.4 12.4 Z"/>
    <path class="s lt" d="M31.4 12.4 H37.6 A2.4 2.4 0 0 1 40 14.8 V19.6 A2.4 2.4 0 0 1 37.6 22 H31.4 A2.4 2.4 0 0 1 29 19.6 V14.8 A2.4 2.4 0 0 1 31.4 12.4 Z"/>
    <path class="s lt" d="M31.4 25 H37.6 A2.4 2.4 0 0 1 40 27.4 V33 A2.4 2.4 0 0 1 37.6 35.4 H31.4 A2.4 2.4 0 0 1 29 33 V27.4 A2.4 2.4 0 0 1 31.4 25 Z"/>
    <circle class="dot" cx="17" cy="24" r="2.72"/>
    </g>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { all: null, box: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "crunch" },
  ],
};
