// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "golf-ball", label: "Golf ball", group: "Sports", story: "Sits on the tee", color: "#4A90FF", accent: "#FF5263",
  body: "plastic", size: 0.1,
  glass: { front: ["ball"], back: ["tee"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tee">
    <path class="sh" d="M16 33 H32 L26.6 37 V45 H21.4 V37 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M16 33 H32 L26.6 37 V45 H21.4 V37 Z" fill="#FF5263"/>
    </g>
    <g data-part="ball">
    <path class="sh" d="M8.4 19 A15.6 15.6 0 1 0 39.6 19 A15.6 15.6 0 1 0 8.4 19 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8.4 19 A15.6 15.6 0 1 0 39.6 19 A15.6 15.6 0 1 0 8.4 19 Z" fill="#4A90FF"/>
    <circle cx="19" cy="13" r="1.7" fill="#fff"/>
    <circle cx="27" cy="11.4" r="1.7" fill="#fff"/>
    <circle cx="31.6" cy="18" r="1.7" fill="#fff"/>
    <circle cx="23.4" cy="19" r="1.7" fill="#fff"/>
    <circle cx="17" cy="22" r="1.7" fill="#fff"/>
    <circle cx="27.6" cy="26" r="1.7" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tee">
    <path class="gap" d="M16 33 H32 L26.6 37 V45 H21.4 V37 Z"/>
    <path d="M16 33 H32 L26.6 37 V45 H21.4 V37 Z"/>
    </g>
    <g data-part="ball">
    <path class="gap" d="M8.4 19 A15.6 15.6 0 1 0 39.6 19 A15.6 15.6 0 1 0 8.4 19 Z"/>
    <path d="M8.4 19 A15.6 15.6 0 1 0 39.6 19 A15.6 15.6 0 1 0 8.4 19 Z"/>
    <circle class="ko" cx="19" cy="13" r="1.7"/>
    <circle class="ko" cx="27" cy="11.4" r="1.7"/>
    <circle class="ko" cx="31.6" cy="18" r="1.7"/>
    <circle class="ko" cx="23.4" cy="19" r="1.7"/>
    <circle class="ko" cx="17" cy="22" r="1.7"/>
    <circle class="ko" cx="27.6" cy="26" r="1.7"/>
    </g>`,
  line: `
    <g data-part="tee">
    <path class="s ac" d="M16 33 H32 L26.6 37 V45 H21.4 V37 Z"/>
    </g>
    <g data-part="ball">
    <path class="s" d="M8.4 19 A15.6 15.6 0 1 0 39.6 19 A15.6 15.6 0 1 0 8.4 19 Z"/>
    <circle class="dot" cx="19" cy="13" r="1.44"/>
    <circle class="dot" cx="27" cy="11.4" r="1.44"/>
    <circle class="dot" cx="31.6" cy="18" r="1.44"/>
    <circle class="dot" cx="23.4" cy="19" r="1.44"/>
    <circle class="dot" cx="17" cy="22" r="1.44"/>
    <circle class="dot" cx="27.6" cy="26" r="1.44"/>
    </g>`,
  pen: { 1: [54.8, 6.9] },
  parts: { tee: null, ball: null },
  motion: [
    { verb: "slide", part: "ball", by: [0, -4], hold: 50, sfx: "click" },
  ],
};
