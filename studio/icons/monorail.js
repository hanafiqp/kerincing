// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "monorail", label: "Monorail", group: "Vehicles", story: "Hums along its beam", color: "#4A90FF", accent: "#7C8DB5",
  body: "metal", size: 8,
  glass: { front: ["train"], back: ["beam"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="beam">
    <path class="sh" d="M5 33 H43 A2 2 0 0 1 45 35 V37 A2 2 0 0 1 43 39 H5 A2 2 0 0 1 3 37 V35 A2 2 0 0 1 5 33 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M5 33 H43 A2 2 0 0 1 45 35 V37 A2 2 0 0 1 43 39 H5 A2 2 0 0 1 3 37 V35 A2 2 0 0 1 5 33 Z" fill="#7C8DB5"/>
    <path class="sh" d="M9.5 38 A2.5 2.5 0 0 1 14.5 38 L14.5 44 A2.5 2.5 0 0 1 9.5 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9.5 38 A2.5 2.5 0 0 1 14.5 38 L14.5 44 A2.5 2.5 0 0 1 9.5 44 Z" fill="#7C8DB5"/>
    <path class="sh" d="M33.5 38 A2.5 2.5 0 0 1 38.5 38 L38.5 44 A2.5 2.5 0 0 1 33.5 44 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M33.5 38 A2.5 2.5 0 0 1 38.5 38 L38.5 44 A2.5 2.5 0 0 1 33.5 44 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="train">
    <path class="sh" d="M4 14 A3 3 0 0 1 7 11 H31 C38 11 43 17 44.4 25 A4 4 0 0 1 40.4 30 H7 A3 3 0 0 1 4 27 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M4 14 A3 3 0 0 1 7 11 H31 C38 11 43 17 44.4 25 A4 4 0 0 1 40.4 30 H7 A3 3 0 0 1 4 27 Z" fill="#4A90FF"/>
    <path d="M9.4 15 H14 A1.4 1.4 0 0 1 15.4 16.4 V20.6 A1.4 1.4 0 0 1 14 22 H9.4 A1.4 1.4 0 0 1 8 20.6 V16.4 A1.4 1.4 0 0 1 9.4 15 Z" fill="#d7e7ff"/>
    <path d="M19.8 15 H24.4 A1.4 1.4 0 0 1 25.8 16.4 V20.6 A1.4 1.4 0 0 1 24.4 22 H19.8 A1.4 1.4 0 0 1 18.4 20.6 V16.4 A1.4 1.4 0 0 1 19.8 15 Z" fill="#d7e7ff"/>
    <path d="M29 15 H31.4 C35 15 38 18 39.4 22 H29 Z" fill="#d7e7ff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="beam">
    <path class="gap" d="M5 33 H43 A2 2 0 0 1 45 35 V37 A2 2 0 0 1 43 39 H5 A2 2 0 0 1 3 37 V35 A2 2 0 0 1 5 33 Z"/>
    <path d="M5 33 H43 A2 2 0 0 1 45 35 V37 A2 2 0 0 1 43 39 H5 A2 2 0 0 1 3 37 V35 A2 2 0 0 1 5 33 Z"/>
    <path class="gap" d="M9.5 38 A2.5 2.5 0 0 1 14.5 38 L14.5 44 A2.5 2.5 0 0 1 9.5 44 Z"/>
    <path d="M9.5 38 A2.5 2.5 0 0 1 14.5 38 L14.5 44 A2.5 2.5 0 0 1 9.5 44 Z"/>
    <path class="gap" d="M33.5 38 A2.5 2.5 0 0 1 38.5 38 L38.5 44 A2.5 2.5 0 0 1 33.5 44 Z"/>
    <path d="M33.5 38 A2.5 2.5 0 0 1 38.5 38 L38.5 44 A2.5 2.5 0 0 1 33.5 44 Z"/>
    </g>
    <g data-part="train">
    <path class="gap" d="M4 14 A3 3 0 0 1 7 11 H31 C38 11 43 17 44.4 25 A4 4 0 0 1 40.4 30 H7 A3 3 0 0 1 4 27 Z"/>
    <path d="M4 14 A3 3 0 0 1 7 11 H31 C38 11 43 17 44.4 25 A4 4 0 0 1 40.4 30 H7 A3 3 0 0 1 4 27 Z"/>
    <path class="ko" d="M9.4 15 H14 A1.4 1.4 0 0 1 15.4 16.4 V20.6 A1.4 1.4 0 0 1 14 22 H9.4 A1.4 1.4 0 0 1 8 20.6 V16.4 A1.4 1.4 0 0 1 9.4 15 Z"/>
    <path class="ko" d="M19.8 15 H24.4 A1.4 1.4 0 0 1 25.8 16.4 V20.6 A1.4 1.4 0 0 1 24.4 22 H19.8 A1.4 1.4 0 0 1 18.4 20.6 V16.4 A1.4 1.4 0 0 1 19.8 15 Z"/>
    <path class="ko" d="M29 15 H31.4 C35 15 38 18 39.4 22 H29 Z"/>
    </g>`,
  line: `
    <g data-part="beam">
    <path class="s ac" d="M5 33 H43 A2 2 0 0 1 45 35 V37 A2 2 0 0 1 43 39 H5 A2 2 0 0 1 3 37 V35 A2 2 0 0 1 5 33 Z"/>
    <path class="s ac" d="M9.5 38 A2.5 2.5 0 0 1 14.5 38 L14.5 44 A2.5 2.5 0 0 1 9.5 44 Z"/>
    <path class="s ac" d="M33.5 38 A2.5 2.5 0 0 1 38.5 38 L38.5 44 A2.5 2.5 0 0 1 33.5 44 Z"/>
    </g>
    <g data-part="train">
    <path class="s" d="M4 14 A3 3 0 0 1 7 11 H31 C38 11 43 17 44.4 25 A4 4 0 0 1 40.4 30 H7 A3 3 0 0 1 4 27 Z"/>
    <path class="s lt" d="M9.4 15 H14 A1.4 1.4 0 0 1 15.4 16.4 V20.6 A1.4 1.4 0 0 1 14 22 H9.4 A1.4 1.4 0 0 1 8 20.6 V16.4 A1.4 1.4 0 0 1 9.4 15 Z"/>
    <path class="s lt" d="M19.8 15 H24.4 A1.4 1.4 0 0 1 25.8 16.4 V20.6 A1.4 1.4 0 0 1 24.4 22 H19.8 A1.4 1.4 0 0 1 18.4 20.6 V16.4 A1.4 1.4 0 0 1 19.8 15 Z"/>
    <path class="s lt" d="M29 15 H31.4 C35 15 38 18 39.4 22 H29 Z"/>
    </g>`,
  pen: { 0: "M4.3 36 L43.7 36", 1: "M12 37 L12 45", 2: "M36 37 L36 45", 3: [35.6, 7.4] },
  parts: { beam: null, train: null },
  motion: [
    { verb: "slide", part: "train", by: [5, 0], hold: 100, sfx: "train" },
  ],
};
