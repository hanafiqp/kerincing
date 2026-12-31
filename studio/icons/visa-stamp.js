// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "visa-stamp", label: "Visa stamp", group: "Trips", story: "Welcome in", color: "#4A90FF", accent: "#FF5263",
  body: "rubber", size: 0.4,
  glass: { front: ["stamp"], back: ["ink"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ink">
    <path class="sh" d="M7.6 38 H40.4 A2.6 2.6 0 0 1 43 40.6 V41.8 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41.8 V40.6 A2.6 2.6 0 0 1 7.6 38 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7.6 38 H40.4 A2.6 2.6 0 0 1 43 40.6 V41.8 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41.8 V40.6 A2.6 2.6 0 0 1 7.6 38 Z" fill="#FF5263"/>
    </g>
    <g data-part="stamp">
    <path class="sh" d="M24 3 A7.6 7.6 0 0 1 31.6 10.6 C31.6 15 28.4 17 28.4 23 H19.6 C19.6 17 16.4 15 16.4 10.6 A7.6 7.6 0 0 1 24 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 3 A7.6 7.6 0 0 1 31.6 10.6 C31.6 15 28.4 17 28.4 23 H19.6 C19.6 17 16.4 15 16.4 10.6 A7.6 7.6 0 0 1 24 3 Z" fill="#4A90FF"/>
    <path class="sh" d="M12.4 22 H35.6 A3.4 3.4 0 0 1 39 25.4 V30.6 A3.4 3.4 0 0 1 35.6 34 H12.4 A3.4 3.4 0 0 1 9 30.6 V25.4 A3.4 3.4 0 0 1 12.4 22 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12.4 22 H35.6 A3.4 3.4 0 0 1 39 25.4 V30.6 A3.4 3.4 0 0 1 35.6 34 H12.4 A3.4 3.4 0 0 1 9 30.6 V25.4 A3.4 3.4 0 0 1 12.4 22 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ink">
    <path class="gap" d="M7.6 38 H40.4 A2.6 2.6 0 0 1 43 40.6 V41.8 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41.8 V40.6 A2.6 2.6 0 0 1 7.6 38 Z"/>
    <path d="M7.6 38 H40.4 A2.6 2.6 0 0 1 43 40.6 V41.8 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41.8 V40.6 A2.6 2.6 0 0 1 7.6 38 Z"/>
    </g>
    <g data-part="stamp">
    <path class="gap" d="M24 3 A7.6 7.6 0 0 1 31.6 10.6 C31.6 15 28.4 17 28.4 23 H19.6 C19.6 17 16.4 15 16.4 10.6 A7.6 7.6 0 0 1 24 3 Z"/>
    <path d="M24 3 A7.6 7.6 0 0 1 31.6 10.6 C31.6 15 28.4 17 28.4 23 H19.6 C19.6 17 16.4 15 16.4 10.6 A7.6 7.6 0 0 1 24 3 Z"/>
    <path class="gap" d="M12.4 22 H35.6 A3.4 3.4 0 0 1 39 25.4 V30.6 A3.4 3.4 0 0 1 35.6 34 H12.4 A3.4 3.4 0 0 1 9 30.6 V25.4 A3.4 3.4 0 0 1 12.4 22 Z"/>
    <path d="M12.4 22 H35.6 A3.4 3.4 0 0 1 39 25.4 V30.6 A3.4 3.4 0 0 1 35.6 34 H12.4 A3.4 3.4 0 0 1 9 30.6 V25.4 A3.4 3.4 0 0 1 12.4 22 Z"/>
    </g>`,
  line: `
    <g data-part="ink">
    <path class="s ac" d="M7.6 38 H40.4 A2.6 2.6 0 0 1 43 40.6 V41.8 A2.6 2.6 0 0 1 40.4 44.4 H7.6 A2.6 2.6 0 0 1 5 41.8 V40.6 A2.6 2.6 0 0 1 7.6 38 Z"/>
    </g>
    <g data-part="stamp">
    <path class="s" d="M24 3 A7.6 7.6 0 0 1 31.6 10.6 C31.6 15 28.4 17 28.4 23 H19.6 C19.6 17 16.4 15 16.4 10.6 A7.6 7.6 0 0 1 24 3 Z"/>
    <path class="s" d="M12.4 22 H35.6 A3.4 3.4 0 0 1 39 25.4 V30.6 A3.4 3.4 0 0 1 35.6 34 H12.4 A3.4 3.4 0 0 1 9 30.6 V25.4 A3.4 3.4 0 0 1 12.4 22 Z"/>
    </g>`,
  pen: { 0: "M41.7 41.2 L6.3 41.2", 1: [5, 6.2], 2: [25.4, 6.2] },
  parts: { ink: null, stamp: null },
  motion: [
    { verb: "slide", part: "stamp", by: [0, 3.4], hold: 50, sfx: "stamp" },
  ],
};
