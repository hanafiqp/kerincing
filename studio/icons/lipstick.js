// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lipstick", label: "Lipstick", group: "Home & furniture", story: "Twists up", color: "#FF5263", accent: "#FFBE2E",
  body: "metal", size: 0.1,
  glass: { front: ["stick"], back: ["ring", "base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stick">
    <path class="sh" d="M17 22 V11 L28 4 A2 2 0 0 1 31 5.6 V22 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17 22 V11 L28 4 A2 2 0 0 1 31 5.6 V22 Z" fill="#FF5263"/>
    </g>
    <g data-part="ring">
    <path class="sh" d="M16.2 20 H31.8 A1.6 1.6 0 0 1 33.4 21.6 V26.4 A1.6 1.6 0 0 1 31.8 28 H16.2 A1.6 1.6 0 0 1 14.6 26.4 V21.6 A1.6 1.6 0 0 1 16.2 20 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M16.2 20 H31.8 A1.6 1.6 0 0 1 33.4 21.6 V26.4 A1.6 1.6 0 0 1 31.8 28 H16.2 A1.6 1.6 0 0 1 14.6 26.4 V21.6 A1.6 1.6 0 0 1 16.2 20 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="base">
    <path class="sh" d="M14.6 28 H33.4 A3 3 0 0 1 36.4 31 V41.4 A3 3 0 0 1 33.4 44.4 H14.6 A3 3 0 0 1 11.6 41.4 V31 A3 3 0 0 1 14.6 28 Z" fill="#485492" transform="translate(0 1.6)"/>
    <path d="M14.6 28 H33.4 A3 3 0 0 1 36.4 31 V41.4 A3 3 0 0 1 33.4 44.4 H14.6 A3 3 0 0 1 11.6 41.4 V31 A3 3 0 0 1 14.6 28 Z" fill="#5B6BB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stick">
    <path class="gap" d="M17 22 V11 L28 4 A2 2 0 0 1 31 5.6 V22 Z"/>
    <path d="M17 22 V11 L28 4 A2 2 0 0 1 31 5.6 V22 Z"/>
    </g>
    <g data-part="ring">
    <path class="gap" d="M16.2 20 H31.8 A1.6 1.6 0 0 1 33.4 21.6 V26.4 A1.6 1.6 0 0 1 31.8 28 H16.2 A1.6 1.6 0 0 1 14.6 26.4 V21.6 A1.6 1.6 0 0 1 16.2 20 Z"/>
    <path d="M16.2 20 H31.8 A1.6 1.6 0 0 1 33.4 21.6 V26.4 A1.6 1.6 0 0 1 31.8 28 H16.2 A1.6 1.6 0 0 1 14.6 26.4 V21.6 A1.6 1.6 0 0 1 16.2 20 Z"/>
    </g>
    <g data-part="base">
    <path class="gap" d="M14.6 28 H33.4 A3 3 0 0 1 36.4 31 V41.4 A3 3 0 0 1 33.4 44.4 H14.6 A3 3 0 0 1 11.6 41.4 V31 A3 3 0 0 1 14.6 28 Z"/>
    <path d="M14.6 28 H33.4 A3 3 0 0 1 36.4 31 V41.4 A3 3 0 0 1 33.4 44.4 H14.6 A3 3 0 0 1 11.6 41.4 V31 A3 3 0 0 1 14.6 28 Z"/>
    </g>`,
  line: `
    <g data-part="stick">
    <path class="s" d="M17 22 V11 L28 4 A2 2 0 0 1 31 5.6 V22 Z"/>
    </g>
    <g data-part="ring">
    <path class="s ac" d="M16.2 20 H31.8 A1.6 1.6 0 0 1 33.4 21.6 V26.4 A1.6 1.6 0 0 1 31.8 28 H16.2 A1.6 1.6 0 0 1 14.6 26.4 V21.6 A1.6 1.6 0 0 1 16.2 20 Z"/>
    </g>
    <g data-part="base">
    <path class="s ac" d="M14.6 28 H33.4 A3 3 0 0 1 36.4 31 V41.4 A3 3 0 0 1 33.4 44.4 H14.6 A3 3 0 0 1 11.6 41.4 V31 A3 3 0 0 1 14.6 28 Z"/>
    </g>`,
  pen: { 0: [29.6, 5.6], 2: [26, 5.9] },
  parts: { stick: null, ring: null, base: null },
  motion: [
    { verb: "slide", part: "stick", by: [0, -4], hold: 160, sfx: "click" },
  ],
};
