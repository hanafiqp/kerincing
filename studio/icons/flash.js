// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flash", label: "Flash", group: "Photo & video", story: "Pops", color: "#FFBE2E", accent: "#7C8DB5",
  body: "plastic", size: 0.3,
  glass: { front: ["head"], back: ["neck"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="head">
    <path class="sh" d="M13.6 4 H34.4 A3.6 3.6 0 0 1 38 7.6 V17.4 A3.6 3.6 0 0 1 34.4 21 H13.6 A3.6 3.6 0 0 1 10 17.4 V7.6 A3.6 3.6 0 0 1 13.6 4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13.6 4 H34.4 A3.6 3.6 0 0 1 38 7.6 V17.4 A3.6 3.6 0 0 1 34.4 21 H13.6 A3.6 3.6 0 0 1 10 17.4 V7.6 A3.6 3.6 0 0 1 13.6 4 Z" fill="#FFBE2E"/>
    <path d="M16.2 8.4 H31.8 A1.6 1.6 0 0 1 33.4 10 V15.2 A1.6 1.6 0 0 1 31.8 16.8 H16.2 A1.6 1.6 0 0 1 14.6 15.2 V10 A1.6 1.6 0 0 1 16.2 8.4 Z" fill="#fff1d1"/>
    </g>
    <g data-part="neck">
    <path class="sh" d="M17 22 H31 V38 H17 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M17 22 H31 V38 H17 Z" fill="#7C8DB5"/>
    <path class="sh" d="M15 37 H33 A2 2 0 0 1 35 39 V42 A2 2 0 0 1 33 44 H15 A2 2 0 0 1 13 42 V39 A2 2 0 0 1 15 37 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M15 37 H33 A2 2 0 0 1 35 39 V42 A2 2 0 0 1 33 44 H15 A2 2 0 0 1 13 42 V39 A2 2 0 0 1 15 37 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="head">
    <path class="gap" d="M13.6 4 H34.4 A3.6 3.6 0 0 1 38 7.6 V17.4 A3.6 3.6 0 0 1 34.4 21 H13.6 A3.6 3.6 0 0 1 10 17.4 V7.6 A3.6 3.6 0 0 1 13.6 4 Z"/>
    <path d="M13.6 4 H34.4 A3.6 3.6 0 0 1 38 7.6 V17.4 A3.6 3.6 0 0 1 34.4 21 H13.6 A3.6 3.6 0 0 1 10 17.4 V7.6 A3.6 3.6 0 0 1 13.6 4 Z"/>
    <path class="ko" d="M16.2 8.4 H31.8 A1.6 1.6 0 0 1 33.4 10 V15.2 A1.6 1.6 0 0 1 31.8 16.8 H16.2 A1.6 1.6 0 0 1 14.6 15.2 V10 A1.6 1.6 0 0 1 16.2 8.4 Z"/>
    </g>
    <g data-part="neck">
    <path class="gap" d="M17 22 H31 V38 H17 Z"/>
    <path d="M17 22 H31 V38 H17 Z"/>
    <path class="gap" d="M15 37 H33 A2 2 0 0 1 35 39 V42 A2 2 0 0 1 33 44 H15 A2 2 0 0 1 13 42 V39 A2 2 0 0 1 15 37 Z"/>
    <path d="M15 37 H33 A2 2 0 0 1 35 39 V42 A2 2 0 0 1 33 44 H15 A2 2 0 0 1 13 42 V39 A2 2 0 0 1 15 37 Z"/>
    </g>`,
  line: `
    <g data-part="head">
    <path class="s" d="M13.6 4 H34.4 A3.6 3.6 0 0 1 38 7.6 V17.4 A3.6 3.6 0 0 1 34.4 21 H13.6 A3.6 3.6 0 0 1 10 17.4 V7.6 A3.6 3.6 0 0 1 13.6 4 Z"/>
    <path class="s lt" d="M16.2 8.4 H31.8 A1.6 1.6 0 0 1 33.4 10 V15.2 A1.6 1.6 0 0 1 31.8 16.8 H16.2 A1.6 1.6 0 0 1 14.6 15.2 V10 A1.6 1.6 0 0 1 16.2 8.4 Z"/>
    </g>
    <g data-part="neck">
    <path class="s ac" d="M17 22 H31 V38 H17 Z"/>
    <path class="s ac" d="M15 37 H33 A2 2 0 0 1 35 39 V42 A2 2 0 0 1 33 44 H15 A2 2 0 0 1 13 42 V39 A2 2 0 0 1 15 37 Z"/>
    </g>`,
  pen: { 0: [27.8, 6.2], 2: [19.4, 6.2], 3: "M14.3 40.5 L33.7 40.5" },
  parts: { head: null, neck: null },
  motion: [
    { verb: "pop", part: "head", scale: 1.14, sfx: "shutter" },
  ],
};
