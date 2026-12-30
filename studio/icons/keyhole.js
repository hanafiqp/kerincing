// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keyhole", label: "Keyhole", group: "Home & furniture", story: "Peek through", color: "#8B5CF6",
  body: "metal", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="plate">
    <path class="sh" d="M15 3.6 H33 A8 8 0 0 1 41 11.6 V36.4 A8 8 0 0 1 33 44.4 H15 A8 8 0 0 1 7 36.4 V11.6 A8 8 0 0 1 15 3.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M15 3.6 H33 A8 8 0 0 1 41 11.6 V36.4 A8 8 0 0 1 33 44.4 H15 A8 8 0 0 1 7 36.4 V11.6 A8 8 0 0 1 15 3.6 Z" fill="#8B5CF6"/>
    <path d="M24 12 A6.6 6.6 0 0 1 28 23.8 L31 35 H17 L20 23.8 A6.6 6.6 0 0 1 24 12 Z" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="plate">
    <path class="gap" d="M15 3.6 H33 A8 8 0 0 1 41 11.6 V36.4 A8 8 0 0 1 33 44.4 H15 A8 8 0 0 1 7 36.4 V11.6 A8 8 0 0 1 15 3.6 Z"/>
    <path d="M15 3.6 H33 A8 8 0 0 1 41 11.6 V36.4 A8 8 0 0 1 33 44.4 H15 A8 8 0 0 1 7 36.4 V11.6 A8 8 0 0 1 15 3.6 Z"/>
    <path class="ko" d="M24 12 A6.6 6.6 0 0 1 28 23.8 L31 35 H17 L20 23.8 A6.6 6.6 0 0 1 24 12 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="plate">
    <path class="s" d="M15 3.6 H33 A8 8 0 0 1 41 11.6 V36.4 A8 8 0 0 1 33 44.4 H15 A8 8 0 0 1 7 36.4 V11.6 A8 8 0 0 1 15 3.6 Z"/>
    <path class="dot" d="M24 12 A6.6 6.6 0 0 1 28 23.8 L31 35 H17 L20 23.8 A6.6 6.6 0 0 1 24 12 Z"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { all: null, plate: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "click" },
  ],
};
