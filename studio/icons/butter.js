// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "butter", label: "Butter", group: "Food", story: "A curl slides off", color: "#FFBE2E", accent: "#4A90FF",
  body: "food", size: 0.3,
  glass: { front: ["butter", "slice"], back: ["dish"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="dish">
    <path class="sh" d="M7.2 34 H40.8 A3.6 3.6 0 0 1 44.4 37.6 V38.8 A3.6 3.6 0 0 1 40.8 42.4 H7.2 A3.6 3.6 0 0 1 3.6 38.8 V37.6 A3.6 3.6 0 0 1 7.2 34 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7.2 34 H40.8 A3.6 3.6 0 0 1 44.4 37.6 V38.8 A3.6 3.6 0 0 1 40.8 42.4 H7.2 A3.6 3.6 0 0 1 3.6 38.8 V37.6 A3.6 3.6 0 0 1 7.2 34 Z" fill="#4A90FF"/>
    </g>
    <g data-part="butter">
    <path class="sh" d="M8 20 A3 3 0 0 1 11 17 H37 A3 3 0 0 1 40 20 V33 H8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 20 A3 3 0 0 1 11 17 H37 A3 3 0 0 1 40 20 V33 H8 Z" fill="#FFBE2E"/>
    <path d="M28 18.4 L28 31" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="slice">
    <path class="sh" d="M12 14.6 C12 8 18 5 23 8 C27 10.4 25 14.6 21.4 14.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M12 14.6 C12 8 18 5 23 8 C27 10.4 25 14.6 21.4 14.6 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="dish">
    <path class="gap" d="M7.2 34 H40.8 A3.6 3.6 0 0 1 44.4 37.6 V38.8 A3.6 3.6 0 0 1 40.8 42.4 H7.2 A3.6 3.6 0 0 1 3.6 38.8 V37.6 A3.6 3.6 0 0 1 7.2 34 Z"/>
    <path d="M7.2 34 H40.8 A3.6 3.6 0 0 1 44.4 37.6 V38.8 A3.6 3.6 0 0 1 40.8 42.4 H7.2 A3.6 3.6 0 0 1 3.6 38.8 V37.6 A3.6 3.6 0 0 1 7.2 34 Z"/>
    </g>
    <g data-part="butter">
    <path class="gap" d="M8 20 A3 3 0 0 1 11 17 H37 A3 3 0 0 1 40 20 V33 H8 Z"/>
    <path d="M8 20 A3 3 0 0 1 11 17 H37 A3 3 0 0 1 40 20 V33 H8 Z"/>
    <path class="ko" d="M27.9 18.4 Q26.6 18.4 26.6 19.7 L26.6 29.7 Q26.6 31 27.9 31 L28.1 31 Q29.4 31 29.4 29.7 L29.4 19.7 Q29.4 18.4 28.1 18.4 Z"/>
    </g>
    <g data-part="slice">
    <path class="gap" d="M12 14.6 C12 8 18 5 23 8 C27 10.4 25 14.6 21.4 14.6 Z"/>
    <path d="M12 14.6 C12 8 18 5 23 8 C27 10.4 25 14.6 21.4 14.6 Z"/>
    </g>`,
  line: `
    <g data-part="dish">
    <path class="s ac" d="M7.2 34 H40.8 A3.6 3.6 0 0 1 44.4 37.6 V38.8 A3.6 3.6 0 0 1 40.8 42.4 H7.2 A3.6 3.6 0 0 1 3.6 38.8 V37.6 A3.6 3.6 0 0 1 7.2 34 Z"/>
    </g>
    <g data-part="butter">
    <path class="s" d="M8 20 A3 3 0 0 1 11 17 H37 A3 3 0 0 1 40 20 V33 H8 Z"/>
    <path d="M28 18.4 L28 31"/>
    </g>
    <g data-part="slice">
    <path class="s" d="M12 14.6 C12 8 18 5 23 8 C27 10.4 25 14.6 21.4 14.6 Z"/>
    </g>`,
  pen: { 0: [47.6, 6.6], 1: [35, 6.7] },
  parts: { dish: null, butter: null, slice: null },
  motion: [
    { verb: "slide", part: "slice", by: [-3, -2], hold: 50, sfx: "squish" },
    { verb: "press", part: "butter", depth: 1, sfx: "none" },
  ],
};
