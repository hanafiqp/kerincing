// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "perfume", label: "Perfume", group: "Home & furniture", story: "Sprays a cloud", color: "#8B5CF6", accent: "#FF5C93",
  body: "glass", size: 0.4,
  glass: { front: ["bottle"], back: ["mist", "cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mist">
    <path class="sh" d="M5.4 8 A2.6 2.6 0 1 0 10.6 8 A2.6 2.6 0 1 0 5.4 8 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M5.4 8 A2.6 2.6 0 1 0 10.6 8 A2.6 2.6 0 1 0 5.4 8 Z" fill="#FF5C93"/>
    <path class="sh" d="M5.4 16 A2.6 2.6 0 1 0 10.6 16 A2.6 2.6 0 1 0 5.4 16 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M5.4 16 A2.6 2.6 0 1 0 10.6 16 A2.6 2.6 0 1 0 5.4 16 Z" fill="#FF5C93"/>
    <path class="sh" d="M12.4 11.6 A2.6 2.6 0 1 0 17.6 11.6 A2.6 2.6 0 1 0 12.4 11.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M12.4 11.6 A2.6 2.6 0 1 0 17.6 11.6 A2.6 2.6 0 1 0 12.4 11.6 Z" fill="#FF5C93"/>
    </g>
    <g data-part="cap">
    <path class="sh" d="M23.4 6 H30.6 A2.4 2.4 0 0 1 33 8.4 V13.6 A2.4 2.4 0 0 1 30.6 16 H23.4 A2.4 2.4 0 0 1 21 13.6 V8.4 A2.4 2.4 0 0 1 23.4 6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M23.4 6 H30.6 A2.4 2.4 0 0 1 33 8.4 V13.6 A2.4 2.4 0 0 1 30.6 16 H23.4 A2.4 2.4 0 0 1 21 13.6 V8.4 A2.4 2.4 0 0 1 23.4 6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bottle">
    <path class="sh" d="M17 17.6 H37 A6 6 0 0 1 43 23.6 V38.4 A6 6 0 0 1 37 44.4 H17 A6 6 0 0 1 11 38.4 V23.6 A6 6 0 0 1 17 17.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M17 17.6 H37 A6 6 0 0 1 43 23.6 V38.4 A6 6 0 0 1 37 44.4 H17 A6 6 0 0 1 11 38.4 V23.6 A6 6 0 0 1 17 17.6 Z" fill="#8B5CF6"/>
    <path d="M20.8 25 H33.2 A2.4 2.4 0 0 1 35.6 27.4 V33.6 A2.4 2.4 0 0 1 33.2 36 H20.8 A2.4 2.4 0 0 1 18.4 33.6 V27.4 A2.4 2.4 0 0 1 20.8 25 Z" fill="#e5dbfd"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mist">
    <path class="gap" d="M5.4 8 A2.6 2.6 0 1 0 10.6 8 A2.6 2.6 0 1 0 5.4 8 Z"/>
    <path d="M5.4 8 A2.6 2.6 0 1 0 10.6 8 A2.6 2.6 0 1 0 5.4 8 Z"/>
    <path class="gap" d="M5.4 16 A2.6 2.6 0 1 0 10.6 16 A2.6 2.6 0 1 0 5.4 16 Z"/>
    <path d="M5.4 16 A2.6 2.6 0 1 0 10.6 16 A2.6 2.6 0 1 0 5.4 16 Z"/>
    <path class="gap" d="M12.4 11.6 A2.6 2.6 0 1 0 17.6 11.6 A2.6 2.6 0 1 0 12.4 11.6 Z"/>
    <path d="M12.4 11.6 A2.6 2.6 0 1 0 17.6 11.6 A2.6 2.6 0 1 0 12.4 11.6 Z"/>
    </g>
    <g data-part="cap">
    <path class="gap" d="M23.4 6 H30.6 A2.4 2.4 0 0 1 33 8.4 V13.6 A2.4 2.4 0 0 1 30.6 16 H23.4 A2.4 2.4 0 0 1 21 13.6 V8.4 A2.4 2.4 0 0 1 23.4 6 Z"/>
    <path d="M23.4 6 H30.6 A2.4 2.4 0 0 1 33 8.4 V13.6 A2.4 2.4 0 0 1 30.6 16 H23.4 A2.4 2.4 0 0 1 21 13.6 V8.4 A2.4 2.4 0 0 1 23.4 6 Z"/>
    </g>
    <g data-part="bottle">
    <path class="gap" d="M17 17.6 H37 A6 6 0 0 1 43 23.6 V38.4 A6 6 0 0 1 37 44.4 H17 A6 6 0 0 1 11 38.4 V23.6 A6 6 0 0 1 17 17.6 Z"/>
    <path d="M17 17.6 H37 A6 6 0 0 1 43 23.6 V38.4 A6 6 0 0 1 37 44.4 H17 A6 6 0 0 1 11 38.4 V23.6 A6 6 0 0 1 17 17.6 Z"/>
    <path class="ko" d="M20.8 25 H33.2 A2.4 2.4 0 0 1 35.6 27.4 V33.6 A2.4 2.4 0 0 1 33.2 36 H20.8 A2.4 2.4 0 0 1 18.4 33.6 V27.4 A2.4 2.4 0 0 1 20.8 25 Z"/>
    </g>`,
  line: `
    <g data-part="mist">
    <path class="s ac" d="M5.4 8 A2.6 2.6 0 1 0 10.6 8 A2.6 2.6 0 1 0 5.4 8 Z"/>
    <path class="s ac" d="M5.4 16 A2.6 2.6 0 1 0 10.6 16 A2.6 2.6 0 1 0 5.4 16 Z"/>
    <path class="s ac" d="M12.4 11.6 A2.6 2.6 0 1 0 17.6 11.6 A2.6 2.6 0 1 0 12.4 11.6 Z"/>
    </g>
    <g data-part="cap">
    <path class="s ac" d="M23.4 6 H30.6 A2.4 2.4 0 0 1 33 8.4 V13.6 A2.4 2.4 0 0 1 30.6 16 H23.4 A2.4 2.4 0 0 1 21 13.6 V8.4 A2.4 2.4 0 0 1 23.4 6 Z"/>
    </g>
    <g data-part="bottle">
    <path class="s" d="M17 17.6 H37 A6 6 0 0 1 43 23.6 V38.4 A6 6 0 0 1 37 44.4 H17 A6 6 0 0 1 11 38.4 V23.6 A6 6 0 0 1 17 17.6 Z"/>
    <path class="s lt" d="M20.8 25 H33.2 A2.4 2.4 0 0 1 35.6 27.4 V33.6 A2.4 2.4 0 0 1 33.2 36 H20.8 A2.4 2.4 0 0 1 18.4 33.6 V27.4 A2.4 2.4 0 0 1 20.8 25 Z"/>
    </g>`,
  pen: { 4: [30.8, 7.4] },
  parts: { mist: null, cap: null, bottle: null },
  motion: [
    { verb: "press", part: "cap", depth: 2, sfx: "steam" },
    { verb: "slide", part: "mist", by: [-2, -1], hold: 50, sfx: "none", delay: 60 },
  ],
};
