// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "couple", label: "Couple", group: "People", story: "Two people lean together", color: "#FF5C93", accent: "#4A90FF",
  body: "creature", size: 1.6,
  glass: { front: ["a"], back: ["b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M8.2 11 A6.4 6.4 0 1 0 21 11 A6.4 6.4 0 1 0 8.2 11 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M8.2 11 A6.4 6.4 0 1 0 21 11 A6.4 6.4 0 1 0 8.2 11 Z" fill="#FF5C93"/>
    <path class="sh" d="M4 43.6 V31 A10.6 10.6 0 0 1 22 23.4 V43.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M4 43.6 V31 A10.6 10.6 0 0 1 22 23.4 V43.6 Z" fill="#FF5C93"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M27 11 A6.4 6.4 0 1 0 39.8 11 A6.4 6.4 0 1 0 27 11 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M27 11 A6.4 6.4 0 1 0 39.8 11 A6.4 6.4 0 1 0 27 11 Z" fill="#4A90FF"/>
    <path class="sh" d="M44 43.6 V31 A10.6 10.6 0 0 0 26 23.4 V43.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M44 43.6 V31 A10.6 10.6 0 0 0 26 23.4 V43.6 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M8.2 11 A6.4 6.4 0 1 0 21 11 A6.4 6.4 0 1 0 8.2 11 Z"/>
    <path d="M8.2 11 A6.4 6.4 0 1 0 21 11 A6.4 6.4 0 1 0 8.2 11 Z"/>
    <path class="gap" d="M4 43.6 V31 A10.6 10.6 0 0 1 22 23.4 V43.6 Z"/>
    <path d="M4 43.6 V31 A10.6 10.6 0 0 1 22 23.4 V43.6 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M27 11 A6.4 6.4 0 1 0 39.8 11 A6.4 6.4 0 1 0 27 11 Z"/>
    <path d="M27 11 A6.4 6.4 0 1 0 39.8 11 A6.4 6.4 0 1 0 27 11 Z"/>
    <path class="gap" d="M44 43.6 V31 A10.6 10.6 0 0 0 26 23.4 V43.6 Z"/>
    <path d="M44 43.6 V31 A10.6 10.6 0 0 0 26 23.4 V43.6 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M8.2 11 A6.4 6.4 0 1 0 21 11 A6.4 6.4 0 1 0 8.2 11 Z"/>
    <path class="s" d="M4 43.6 V31 A10.6 10.6 0 0 1 22 23.4 V43.6 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M27 11 A6.4 6.4 0 1 0 39.8 11 A6.4 6.4 0 1 0 27 11 Z"/>
    <path class="s ac" d="M44 43.6 V31 A10.6 10.6 0 0 0 26 23.4 V43.6 Z"/>
    </g>`,
  pen: { 1: [39.2, 5.8], 3: [15.2, 5.8] },
  parts: { a: null, b: null },
  motion: [
    { verb: "ring", part: "a", pivot: [12, 44], amp: 4, cycles: 1, tone: "none", sfx: "heartbeat" },
    { verb: "ring", part: "b", pivot: [36, 44], amp: -4, cycles: 1, tone: "none", sfx: "none" },
  ],
};
