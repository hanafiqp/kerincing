// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "plunger-toilet", label: "Plunger toilet", group: "Home & furniture", story: "Un-clogs", color: "#FF5263", accent: "#C98A3A",
  body: "rubber", size: 0.8,
  glass: { front: ["cup"], back: ["stick"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stick">
    <path class="sh" d="M21.5 4.6 A2.5 2.5 0 0 1 26.5 4.6 L26.5 28 A2.5 2.5 0 0 1 21.5 28 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M21.5 4.6 A2.5 2.5 0 0 1 26.5 4.6 L26.5 28 A2.5 2.5 0 0 1 21.5 28 Z" fill="#C98A3A"/>
    </g>
    <g data-part="cup">
    <path class="sh" d="M13 40 C13 31 17 26 24 26 C31 26 35 31 35 40 H38 A2 2 0 0 1 38 44.4 H10 A2 2 0 0 1 10 40 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M13 40 C13 31 17 26 24 26 C31 26 35 31 35 40 H38 A2 2 0 0 1 38 44.4 H10 A2 2 0 0 1 10 40 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stick">
    <path class="gap" d="M21.5 4.6 A2.5 2.5 0 0 1 26.5 4.6 L26.5 28 A2.5 2.5 0 0 1 21.5 28 Z"/>
    <path d="M21.5 4.6 A2.5 2.5 0 0 1 26.5 4.6 L26.5 28 A2.5 2.5 0 0 1 21.5 28 Z"/>
    </g>
    <g data-part="cup">
    <path class="gap" d="M13 40 C13 31 17 26 24 26 C31 26 35 31 35 40 H38 A2 2 0 0 1 38 44.4 H10 A2 2 0 0 1 10 40 Z"/>
    <path d="M13 40 C13 31 17 26 24 26 C31 26 35 31 35 40 H38 A2 2 0 0 1 38 44.4 H10 A2 2 0 0 1 10 40 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stick">
    <path class="s ac" d="M21.5 4.6 A2.5 2.5 0 0 1 26.5 4.6 L26.5 28 A2.5 2.5 0 0 1 21.5 28 Z"/>
    </g>
    <g data-part="cup">
    <path class="s" d="M13 40 C13 31 17 26 24 26 C31 26 35 31 35 40 H38 A2 2 0 0 1 38 44.4 H10 A2 2 0 0 1 10 40 Z"/>
    </g>
    </g>`,
  pen: { 0: "M24 3.6 L24 29", 1: [29, 6.4] },
  parts: { all: null, stick: "all", cup: "all" },
  motion: [
    { verb: "press", part: "all", depth: 3, sfx: "squish" },
  ],
};
