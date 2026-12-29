// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "user-circle", label: "User circle", group: "Users", story: "Face looks round in its frame", color: "#12B5CB",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#118ba3" transform="translate(0 1.6)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#12B5CB"/>
    <path d="M11.8 37 A13.4 13.4 0 0 1 21 27.8 H27 A13.4 13.4 0 0 1 36.2 37 A18 18 0 0 1 11.8 37 Z" fill="#cbeff4"/>
    <g data-part="face">
    <path d="M17.2 18.6 A6.8 6.8 0 1 0 30.8 18.6 A6.8 6.8 0 1 0 17.2 18.6 Z" fill="#cbeff4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path class="ko" d="M11.8 37 A13.4 13.4 0 0 1 21 27.8 H27 A13.4 13.4 0 0 1 36.2 37 A18 18 0 0 1 11.8 37 Z"/>
    <g data-part="face">
    <path class="ko" d="M17.2 18.6 A6.8 6.8 0 1 0 30.8 18.6 A6.8 6.8 0 1 0 17.2 18.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="frame">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <path class="s lt" d="M11.8 37 A13.4 13.4 0 0 1 21 27.8 H27 A13.4 13.4 0 0 1 36.2 37 A18 18 0 0 1 11.8 37 Z"/>
    <g data-part="face">
    <path class="s lt" d="M17.2 18.6 A6.8 6.8 0 1 0 30.8 18.6 A6.8 6.8 0 1 0 17.2 18.6 Z"/>
    </g>
    </g>`,
  parts: { frame: null, face: "frame" },
  motion: [
    { verb: "pop", part: "frame", scale: 1.05, tone: "none", sfx: "none" },
    { verb: "ring", part: "face", pivot: [24, 28], amp: 13, cycles: 2, tone: "none", sfx: "query" },
  ],
};
